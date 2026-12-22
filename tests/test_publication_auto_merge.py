"""Regression cases for automatic publication merge after check recovery."""
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

SPEC = importlib.util.spec_from_file_location(
    "publication_check_gate",
    Path(__file__).resolve().parents[1] / ".github/scripts/publication_check_gate.py")
gate = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(gate)
SHA, BRANCH = "publication-sha", "queue-publish/example"


def run(rid, workflow=10, *, event="pull_request", sha=SHA, branch=BRANCH,
        status="completed", conclusion="success"):
    return {"id": rid, "workflow_id": workflow, "run_number": rid,
            "check_suite_id": rid + 100, "head_sha": sha, "head_branch": branch,
            "repository": {"id": 1}, "head_repository": {"id": 1}, "event": event,
            "status": status, "conclusion": conclusion}


def check(cid, rid, name="contracts", *, conclusion="success", status="completed",
          app="github-actions"):
    return {"id": cid, "app": {"slug": app}, "check_suite": {"id": rid + 100},
            "name": name, "status": status, "conclusion": conclusion}


def active(checks, runs):
    return gate.active_checks(checks, runs, SHA, BRANCH)


class RecoveryTests(unittest.TestCase):
    def test_latest_success_replaces_failures_on_same_workflow_and_sha(self):
        old = check(1, 1, conclusion="failure")
        latest = check(2, 2)
        self.assertEqual(active([latest, old], [run(1, conclusion="failure"), run(2)]), [latest])

    def test_newest_red_is_kept(self):
        old, red = check(1, 1), check(2, 2, conclusion="failure")
        result = active([old, red], [run(1), run(2, conclusion="failure")])
        self.assertIn(red, result)

    def test_same_job_name_different_workflows_do_not_collapse(self):
        red = check(1, 1, "check", conclusion="failure")
        green = check(2, 2, "check")
        self.assertIn(red, active([red, green], [run(1, 10), run(2, 20)]))

    def test_same_workflow_other_event_does_not_replace_failure(self):
        red, green = check(1, 1, conclusion="failure"), check(2, 2)
        self.assertIn(red, active([red, green], [run(1), run(2, event="push")]))

    def test_unknown_external_or_wrong_sha_cannot_be_superseded(self):
        external = check(1, 1, conclusion="failure", app="vercel")
        unknown = check(2, 7, conclusion="failure")
        unrelated = check(3, 3, conclusion="failure")
        green = check(4, 4)
        result = active([external, unknown, unrelated, green],
                        [run(1), run(3, sha="other"), run(4)])
        self.assertTrue(all(c in result for c in (external, unknown, unrelated, green)))

    def test_latest_pending_retains_blocking_check(self):
        old = check(1, 1, conclusion="failure")
        pending = check(2, 2, status="in_progress", conclusion=None)
        result = active([old, pending], [run(1), run(2, status="in_progress", conclusion=None)])
        self.assertNotIn(old, result)
        self.assertIn(pending, result)

    def test_workflow_pending_before_jobs_appear_blocks(self):
        old = check(1, 1)
        result = active([old], [run(1), run(2, status="queued", conclusion=None)])
        self.assertTrue(any(c["status"] != "completed" for c in result))

    def test_skipped_does_not_overwrite_old_red(self):
        old = check(1, 1, conclusion="failure")
        skipped = check(2, 2, conclusion="skipped")
        self.assertIn(old, active([old, skipped], [run(1), run(2)]))

    def test_missing_job_and_ambiguous_same_run_results_are_preserved(self):
        missing = check(1, 1, "omitted", conclusion="failure")
        old_red = check(2, 2, conclusion="failure")
        green = check(3, 2)
        self.assertEqual(active([missing, old_red, green], [run(1), run(2)]),
                         [missing, old_red, green])

    def test_empty_checks_fail_closed(self):
        with self.assertRaises(ValueError):
            active([], [])

    def test_api_pagination_incomplete_fails_closed(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "checks.json"
            p.write_text(json.dumps([{"total_count": 2, "check_runs": [check(1, 1)]}]))
            with self.assertRaises(ValueError):
                gate.pages(p, "check_runs")
