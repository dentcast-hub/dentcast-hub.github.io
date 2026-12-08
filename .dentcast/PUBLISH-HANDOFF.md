# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "P2984"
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
    "content_id": "P2984",
    "context": {
      "approvals": [],
      "decisions": [],
      "delivery": [
        {
          "evidence": [
            "drive:1GJ9aHgwgXO8ZgaoijdwJSIzmmlRJSRKG",
            "drive_folder:Scanning (1aqJaTfOnrlkmyBjjVYGZlJ9eVjWUMoBX)",
            "drive_size:2621034",
            "catalog:P2984",
            "paper_catalog_gate:67fddf3bc0265795598eb78fc2110ff46d1e921ee41b14ae82981e51a0b2cf6f"
          ],
          "scope": "paper-only P2984: Drive filing (founder-filed, verified) + catalog entry + enrichment + cabinet bridge outputs"
        }
      ],
      "inputs": [],
      "pending_questions": [],
      "unrelated_changes": [],
      "validation": [
        {
          "catalog_id": "P2984",
          "exit_code": 0,
          "kind": "paper_catalog_gate",
          "output_sha256": "67fddf3bc0265795598eb78fc2110ff46d1e921ee41b14ae82981e51a0b2cf6f",
          "recorded_at": "2026-12-08T20:52:49+00:00",
          "summary": "Catalog entry and Drive-link identities verified; operator verifies actual Drive filing."
        }
      ]
    },
    "external_actions": [
      {
        "evidence": [
          "drive:1GJ9aHgwgXO8ZgaoijdwJSIzmmlRJSRKG"
        ],
        "id": "C.4.10.1:drive-upload",
        "status": "completed",
        "target": "drive:1GJ9aHgwgXO8ZgaoijdwJSIzmmlRJSRKG"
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
          "drive:1GJ9aHgwgXO8ZgaoijdwJSIzmmlRJSRKG",
          "verified: title=real title.pdf, parent=Scanning (1aqJaTfOnrlkmyBjjVYGZlJ9eVjWUMoBX, child of cabinet root), size=2621034, first-page DOI 10.1111/jerd.13276"
        ],
        "id": "C.4.10.1",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "catalog:P2984 doi=10.1111/jerd.13276 (PubMed cross-check; PDF first page)",
          "step7: 2149 papers <2200, no count change",
          "step8: reachable \u0627\u0633\u06a9\u0646\u0631 \u062f\u0627\u062e\u0644 \u062f\u0647\u0627\u0646\u06cc (11/12), \u062a\u0631\u0627\u0634 \u0644\u0645\u06cc\u0646\u06cc\u062a (11/12), \u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644 (7/12) +2; no bridge edit; --check OK",
          "step9: proposer sonnet + judge opus, 0 ft_tags (2 rejected as trivial), coverage --check green",
          "step6: cabinet search page shows entry, topic, tags, View/Download"
        ],
        "id": "C.4.10.2",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "paper_catalog_gate:67fddf3bc0265795598eb78fc2110ff46d1e921ee41b14ae82981e51a0b2cf6f"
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
