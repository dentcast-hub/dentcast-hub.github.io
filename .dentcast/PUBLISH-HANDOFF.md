# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "P2982"
- Status: in_progress
- Next canonical step: null
- Blocker: null

The structured record preserves semantic decisions, approvals, scientific results, step outcomes and external actions.
Git facts are reconstructed from Git and are not duplicated in this handoff.

<!-- dentcast-publish-state-v1 -->
```json
{
  "publication": {
    "blocker": null,
    "category": "paper-only",
    "content_id": "P2982",
    "context": {
      "approvals": [],
      "decisions": [],
      "delivery": [
        {
          "evidence": [
            "drive:1LKlPQfpGDHZlfvJUvD8A6mf1U9p9SFMf",
            "drive_folder:Lightcure instrument (16ys8sBSCZUQfcxjY6py__lmA6sCO3jqc)",
            "drive_size:1231086",
            "catalog:P2982",
            "paper_catalog_gate:8cf6533bea85b344437edb21de98d64b6712416657a827046f5ed5b5815cebee"
          ],
          "scope": "paper-only P2982: Drive filing (founder-filed, verified) + catalog entry + enrichment + cabinet bridge outputs"
        }
      ],
      "inputs": [],
      "pending_questions": [],
      "unrelated_changes": [],
      "validation": [
        {
          "catalog_id": "P2982",
          "exit_code": 0,
          "kind": "paper_catalog_gate",
          "output_sha256": "8cf6533bea85b344437edb21de98d64b6712416657a827046f5ed5b5815cebee",
          "recorded_at": "2026-12-08T20:50:38+00:00",
          "summary": "Catalog entry and Drive-link identities verified; operator verifies actual Drive filing."
        }
      ]
    },
    "external_actions": [
      {
        "evidence": [
          "drive:1LKlPQfpGDHZlfvJUvD8A6mf1U9p9SFMf"
        ],
        "id": "C.4.10.1:drive-upload",
        "status": "completed",
        "target": "drive:1LKlPQfpGDHZlfvJUvD8A6mf1U9p9SFMf"
      }
    ],
    "status": "in_progress",
    "steps": [
      {
        "evidence": [
          "readpack:paper-only/pack.json"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "phase0:no-text+paper-file=>paper-only fast path (founder request); Part 3 skipped (no page)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "receipt:C.4.10.1:drive-upload",
          "drive:1LKlPQfpGDHZlfvJUvD8A6mf1U9p9SFMf",
          "verified: title=real title.pdf, parent=Lightcure instrument (16ys8sBSCZUQfcxjY6py__lmA6sCO3jqc, child of cabinet root), size=1231086, first-page DOI 10.1111/jerd.13280"
        ],
        "id": "C.4.10.1",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "catalog:P2982 doi=10.1111/jerd.13280 (PubMed cross-check; PDF first page)",
          "step7: 2147 papers <2200, no count change",
          "step8: reachable \u06a9\u06cc\u0648\u0631 (2/11); no bridge edit; --check OK",
          "step9: proposer sonnet + judge opus, 0 ft_tags (no vocabulary tag beyond existing), coverage --check green",
          "step6: cabinet search page shows entry, topic, tags, View/Download"
        ],
        "id": "C.4.10.2",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "paper_catalog_gate:8cf6533bea85b344437edb21de98d64b6712416657a827046f5ed5b5815cebee"
        ],
        "id": "G",
        "module": "12-english-notify-verify.md",
        "reason": null,
        "status": "completed"
      }
    ],
    "target_paths": [
      ".dentcast/cabinet-enrichment/results.jsonl",
      "dentcast_cabinet_enrichment.json",
      "dentcast_cabinet_full_catalog.json",
      "plus/cabinet-bridge.json",
      "plus/cabinet-papers.json",
      "plus/cabinet-search.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/cabinet-enrichment/results.jsonl, dentcast_cabinet_enrichment.json, dentcast_cabinet_full_catalog.json, plus/cabinet-bridge.json, plus/cabinet-papers.json, plus/cabinet-search.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
