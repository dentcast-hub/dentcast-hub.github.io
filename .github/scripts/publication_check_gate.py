#!/usr/bin/env python3
"""Select current checks for one publication SHA, without name-only deduplication.

GitHub's filter=latest still returns checks from separate workflow runs on the
same SHA. Supersede an old check only when its job has a replacement in a newer
run of the *same* workflow, event, repository and head branch. Unmapped checks
(every external app included) and ambiguous same-run checks remain blocking.
"""
import argparse
import json
from pathlib import Path


GREEN = {"success", "skipped", "neutral"}


def pages(path, key):
    """Read gh api --paginate --slurp output; incomplete responses fail closed."""
    raw = json.loads(Path(path).read_text(encoding="utf-8"))
    if not isinstance(raw, list) or not raw:
        raise ValueError(f"{key}: expected one or more API pages")
    rows = [row for page in raw for row in page[key]]
    if any(page["total_count"] != len(rows) for page in raw):
        raise ValueError(f"{key}: incomplete or changing API result; not merging")
    if len({row["id"] for row in rows}) != len(rows):
        raise ValueError(f"{key}: duplicate API rows; not merging")
    return rows


def identity(run, sha, branch):
    """Only same-repository runs on the exact publication head may supersede."""
    repo = (run.get("repository") or {}).get("id")
    head_repo = (run.get("head_repository") or {}).get("id")
    if (run.get("head_sha") != sha or run.get("head_branch") != branch
            or not repo or repo != head_repo or not run.get("workflow_id")
            or not run.get("event") or not isinstance(run.get("run_number"), int)):
        return None
    return (repo, run["workflow_id"], run["event"], branch, sha)


def active_checks(checks, runs, sha, branch):
    """Return all non-superseded checks, plus any latest pending/failed workflow.

    A newer skipped/neutral result cannot erase an earlier failure. If a newer
    workflow no longer contains a named job, retain that job's previous result.
    Never collapse checks just because different workflows use the same job name.
    """
    lookup = {}
    latest = {}
    for run in runs:
        group = identity(run, sha, branch)
        if group is None:
            continue
        suite = run.get("check_suite_id")
        if suite:
            if suite in lookup:
                raise ValueError("ambiguous check suite; not merging")
            lookup[suite] = (group, run)
        rank = run["run_number"]
        if group in latest and latest[group]["run_number"] == rank:
            raise ValueError("ambiguous workflow run number; not merging")
        if group not in latest or rank > latest[group]["run_number"]:
            latest[group] = run

    def owner(check):
        if (check.get("app") or {}).get("slug") != "github-actions":
            return None
        return lookup.get((check.get("check_suite") or {}).get("id"))

    # Collect replacements only from the latest workflow run, not from an
    # intermediate successful run followed by an even newer pending/failed run.
    replacements = {}
    for check in checks:
        info = owner(check)
        if info and info[1]["id"] == latest[info[0]]["id"] and check.get("name"):
            replacements.setdefault((info[0], check["name"]), []).append(check)

    current = []
    for check in checks:
        if check.get("name") == "merge":
            continue  # preserve the existing auto-merge self-check exclusion
        info = owner(check)
        if info:
            group, run = info
            newer = replacements.get((group, check.get("name")), [])
            # Do not suppress a failure using only a skipped/neutral replacement.
            # Keep same-run duplicates, missing jobs and unknown identities.
            if (run["id"] != latest[group]["id"] and newer
                    and any(c.get("status") != "completed"
                            or c.get("conclusion") == "success"
                            for c in newer)):
                continue
        current.append(check)

    # A latest workflow can exist before its check jobs appear in the API.
    # This also fails closed if a failed workflow has no individual failed job.
    for run in latest.values():
        if run.get("status") != "completed" or run.get("conclusion") not in GREEN:
            current.append({"name": f"workflow {run['workflow_id']} / {run['event']}",
                            "status": run.get("status"),
                            "conclusion": run.get("conclusion")})
    if not current:
        raise ValueError("no current checks found; not merging")
    return current


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checks")
    parser.add_argument("runs")
    parser.add_argument("sha")
    parser.add_argument("branch")
    args = parser.parse_args()
    checks = pages(args.checks, "check_runs")
    runs = pages(args.runs, "workflow_runs")
    print(json.dumps(active_checks(checks, runs, args.sha, args.branch)))


if __name__ == "__main__":
    main()
