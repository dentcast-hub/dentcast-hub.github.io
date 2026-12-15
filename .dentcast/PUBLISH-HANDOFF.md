# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-78"
- Status: in_progress
- Next canonical step: "C.4.7"
- Blocker: null

The structured record preserves semantic decisions, approvals, scientific results, step outcomes and external actions.
Git facts are reconstructed from Git and are not duplicated in this handoff.

<!-- dentcast-publish-state-v1 -->
```json
{
  "publication": {
    "blocker": null,
    "category": "chairside",
    "content_id": "chairside/chairside-78",
    "context": {
      "approvals": [],
      "decisions": [
        {
          "attached_paper": "no",
          "challenge": "no",
          "kind": "intake_facts_v1"
        },
        {
          "kind": "ledger_order_v2"
        },
        {
          "kind": "fixed_three_deliveries_v1"
        },
        {
          "kind": "fixed_three_deliveries_v2"
        },
        {
          "kind": "q35_rewrite_v1",
          "original": "\u0628\u0627 \u0627\u06cc\u0646 \u0645\u06cc\u0632\u0627\u0646 \u06a9\u0648\u062a\u0627\u0647 \u0634\u062f\u0646\u060c \u0639\u0645\u0644\u0627\u064b \u0628\u062e\u0634 \u0632\u06cc\u0627\u062f\u06cc \u0627\u0632 \u062a\u0627\u062c \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627 \u0627\u0632 \u0628\u06cc\u0646 \u0645\u06cc\u200c\u0631\u0648\u062f",
          "reason": "repeats the opening of the paragraph right before it",
          "rewrite": "\u0628\u0647 \u0627\u06cc\u0646 \u062a\u0631\u062a\u06cc\u0628\u060c \u0639\u0645\u0644\u0627\u064b \u0628\u062e\u0634 \u0632\u06cc\u0627\u062f\u06cc \u0627\u0632 \u062a\u0627\u062c \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627 \u0627\u0632 \u0628\u06cc\u0646 \u0645\u06cc\u200c\u0631\u0648\u062f"
        },
        {
          "decision": "founder heading \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f6 \u0648 \u06f7 \u067e\u0627\u06cc\u06cc\u0646\u061b \u0648\u0642\u062a\u06cc \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627\u06cc \u0641\u06a9 \u0645\u0642\u0627\u0628\u0644 \u0645\u0627\u0646\u0639 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0645\u06cc\u200c\u0634\u0648\u200c\u0646\u062f\u00bb used as title without the leading series word \u00ab\u0648\u06cc\u0632\u06cc\u062a\u00bb (label \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f7\u06f8\u00bb stands above the h1, as on chairside-77); rest copied codepoint for codepoint",
          "evidence": [
            "standing acceptance",
            "founder told in chat before publish"
          ],
          "kind": "title_from_heading_v1"
        },
        {
          "decision": "\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644",
          "evidence": [
            "founder in chat: \u00ab\u0633\u0648\u0627\u0644\u0645 \u0646\u06cc\u0627\u0632 \u0646\u062f\u0627\u0631\u0647\u00bb"
          ],
          "kind": "exam_questions_m2_v1"
        }
      ],
      "delivery": [],
      "inputs": [],
      "pending_questions": [],
      "unrelated_changes": [],
      "validation": []
    },
    "external_actions": [],
    "status": "in_progress",
    "steps": [
      {
        "evidence": [
          "readpack pack.txt sha256:fbb23ee9c1554210 read whole (1803 lines)"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder Docs artifact 0bc59af4), paper no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed once: 77 chairside entries, latest chairside-77 key set type/id/title/caption/hashtags/keywords/page_url/pillar; template chairside/chairside-77.html; PILLARS read from origin/main state"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type chairside (\u0648\u06cc\u0632\u06cc\u062a), obvious from founder request"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number 78 = max(chairside-77)+1; founder confirmed in chat: \u00ab\u0622\u062e\u0631\u06cc\u0646 \u0648\u06cc\u0632\u06cc\u062a \u0645\u0646\u062a\u0634\u0631 \u0634\u062f\u0647 ... \u0627\u06cc\u0646 \u0645\u06cc\u0634\u0647 \u0628\u0639\u062f \u0627\u0632 \u0627\u0648\u0646\u00bb"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text: founder Claude Docs artifact 0bc59af4-449f-4935-b375-c6b75dbc776e rev 118 (private input, not in repo)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: one rewrite (repeated opener \u00ab\u0628\u0627 \u0627\u06cc\u0646 \u0645\u06cc\u0632\u0627\u0646 \u06a9\u0648\u062a\u0627\u0647 \u0634\u062f\u0646\u00bb in consecutive paragraphs); rest natural, unchanged"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: 4 founder images in uploaded zip (01-overview, 02-bone-level-frontal, 03-occlusal-plane-frontal, 04-occlusal-plane-lateral), checked: no names/identifiers"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no paper attached -> 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 1 COMMENTARY: founder's own visit, no DOI/PubMed/references"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (visit write-up, not a question post)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Pulse: agent draft in type pattern \u00ab\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<title>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f\u00bb (title only, no spoiler); Q6/M2: founder answered \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb"
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.0",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast (module 03 step 0 applies only to LiteCast)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.1",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast (module 03 step 0 applies only to LiteCast)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.2",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast (module 03 step 0 applies only to LiteCast)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast (module 03 step 0 applies only to LiteCast)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast (module 03 step 0 applies only to LiteCast)",
        "status": "skipped"
      },
      {
        "evidence": [
          "template chairside/chairside-77.html; git diff --quiet clean"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cloned chairside-77 -> chairside-78 by patch script with count asserts (title x6, caption x4, slug x7, image x3, dates x7); body = text of record with Q3.5 rewrite; 4 figures cs78-1..4 (1080x700 webp); one dc-box-tip (no label, heading \u00ab\u0646\u06a9\u062a\u0647 \u0627\u06cc\u0646 \u0648\u06cc\u0632\u06cc\u062a\u00bb labels it); toggle marker kept; presentation_lint clean; template unchanged"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.0.5",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast-only step",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.6",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast-only step",
        "status": "skipped"
      },
      {
        "evidence": [
          "pillar treatment-planning / subtopic extraction-vs-preservation (page's decision: extract supraerupted 6,7 vs crown reduction + crown lengthening); competing comprehensive-diagnosis (the closing tip: examine opposing arch) and implantology/restoration-design; closest = extraction-vs-preservation"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u00ab\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631\u00bb capsules \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/treatment-planning/ present (cloned, matches 2.4); cloned 77-specific links removed"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f7\u06f8 \u2014 <title>\u00bb added on top (CRLF via read_raw/write_raw; numstat 1/0)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates: datePublished/dateModified/lastReviewed + visible trustline = 2026-12-15 (7 occurrences, no stale date)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-77.html: clean"
        ],
        "id": "C.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.4.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": "NoteCast-only step",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.5-b",
        "module": "04-taxonomy-and-navigation.md",
        "reason": "NoteCast-only credit step",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": "Promptologist-only step",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.10.1",
        "module": "06-paper-ingestion.md",
        "reason": "no attached paper (Question 4.7)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.10.2",
        "module": "06-paper-ingestion.md",
        "reason": "no attached paper (Question 4.7)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.10.3",
        "module": "06-paper-ingestion.md",
        "reason": "no attached paper (Question 4.7)",
        "status": "skipped"
      },
      {
        "evidence": [
          "DES COMMENTARY: block via des_commentary_block.py; claude -p isolated empty dir, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964\u202694e2e9, --tools '', model reported claude-opus-5-5; des_repair: usable, 0 repairs, 0 unverified; score 15 band E; checks 1-5 via des_repair, Part 3(6): interpretation_fa 2 English terms replaced by page terms (extrusion->\u0631\u0648\u06cc\u0634 \u0628\u06cc\u0634 \u0627\u0632 \u062d\u062f, restorative->\u0631\u0633\u062a\u0648\u0631\u06cc\u062a\u06cc\u0648), Part 3(7) ok; no Fidelity owed (basket 1); stored plus/des-scores.json via json_append (+56)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      }
    ],
    "target_paths": [
      "chairside/chairside-78.html",
      "chairside/cs78-1.webp",
      "chairside/cs78-2.webp",
      "chairside/cs78-3.webp",
      "chairside/cs78-4.webp",
      "chairside/index.html",
      "dentcast-brain.json",
      "index.html",
      "plus/des-scores.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-78.html, chairside/cs78-1.webp, chairside/cs78-2.webp, chairside/cs78-3.webp, chairside/cs78-4.webp, chairside/index.html, dentcast-brain.json, index.html, plus/des-scores.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
