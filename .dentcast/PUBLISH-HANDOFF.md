# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "P2983"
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
    "content_id": "P2983",
    "context": {
      "approvals": [],
      "decisions": [],
      "delivery": [
        {
          "evidence": [
            "drive:1E7GPd385WM18orFhYSra4RxU4Mh1XmOK",
            "drive_folder:Inlay & Onlay (18v5i6-dfX0RLQZu_GuJIEKsR28URaDTX)",
            "drive_size:872624",
            "catalog:P2983",
            "paper_catalog_gate:9342963963ea9e0a39d0342647811a323b830b56de2cf17c6740e7e3b01893dc"
          ],
          "scope": "paper-only P2983: Drive filing (founder-filed, verified) + catalog entry + enrichment + cabinet bridge outputs"
        }
      ],
      "inputs": [],
      "pending_questions": [],
      "unrelated_changes": [],
      "validation": [
        {
          "catalog_id": "P2983",
          "exit_code": 0,
          "kind": "paper_catalog_gate",
          "output_sha256": "9342963963ea9e0a39d0342647811a323b830b56de2cf17c6740e7e3b01893dc",
          "recorded_at": "2026-12-08T20:51:38+00:00",
          "summary": "Catalog entry and Drive-link identities verified; operator verifies actual Drive filing."
        }
      ]
    },
    "external_actions": [
      {
        "evidence": [
          "drive:1E7GPd385WM18orFhYSra4RxU4Mh1XmOK"
        ],
        "id": "C.4.10.1:drive-upload",
        "status": "completed",
        "target": "drive:1E7GPd385WM18orFhYSra4RxU4Mh1XmOK"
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
          "drive:1E7GPd385WM18orFhYSra4RxU4Mh1XmOK",
          "verified: title=real title.pdf, parent=Inlay & Onlay (18v5i6-dfX0RLQZu_GuJIEKsR28URaDTX, child of cabinet root), size=872624, first-page DOI 10.1111/jerd.13286"
        ],
        "id": "C.4.10.1",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "catalog:P2983 doi=10.1111/jerd.13286 (PubMed cross-check; PDF first page)",
          "step7: 2148 papers <2200, no count change",
          "step8: reachable \u067e\u0627\u0631\u0634\u06cc\u0627\u0644 \u06a9\u0627\u0648\u0631\u06cc\u062c (8/10), \u0645\u0642\u0627\u0648\u0645\u062a \u0628\u0647 \u0634\u06a9\u0633\u062a (5/12), \u067e\u0648\u0634\u0634 \u06a9\u0627\u0633\u067e (5/8), \u0633\u0631\u0627\u0645\u06cc\u06a9 \u0647\u06cc\u0628\u0631\u06cc\u062f (1/7) +2; no bridge edit; --check OK",
          "step9: proposer sonnet + judge opus, 6 ft_tags, coverage --check green",
          "step6: cabinet search page shows entry, topic, tags, View/Download"
        ],
        "id": "C.4.10.2",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "paper_catalog_gate:9342963963ea9e0a39d0342647811a323b830b56de2cf17c6740e7e3b01893dc"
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
