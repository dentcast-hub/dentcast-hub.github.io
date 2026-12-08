# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "P2981"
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
    "content_id": "P2981",
    "context": {
      "approvals": [],
      "decisions": [],
      "delivery": [
        {
          "evidence": [
            "drive:1jmJf_9AJwivpBPvvC8bXgjDuYODFxMb-",
            "drive_folder:Bond & primer resin (1vizTxmBTlkmdNtkv6OsgYXMgikIuY_n0)",
            "drive_size:758784",
            "catalog:P2981",
            "paper_catalog_gate:c464c00022da741e61710d26742df01adfbc7972aa81a7e283e489c1b83a3376"
          ],
          "scope": "paper-only P2981: Drive filing (founder-filed, verified) + catalog entry + enrichment + cabinet bridge outputs"
        }
      ],
      "inputs": [],
      "pending_questions": [],
      "unrelated_changes": [],
      "validation": [
        {
          "catalog_id": "P2981",
          "exit_code": 0,
          "kind": "paper_catalog_gate",
          "output_sha256": "c464c00022da741e61710d26742df01adfbc7972aa81a7e283e489c1b83a3376",
          "recorded_at": "2026-12-08T20:49:28+00:00",
          "summary": "Catalog entry and Drive-link identities verified; operator verifies actual Drive filing."
        }
      ]
    },
    "external_actions": [
      {
        "evidence": [
          "drive:1jmJf_9AJwivpBPvvC8bXgjDuYODFxMb-"
        ],
        "id": "C.4.10.1:drive-upload",
        "status": "completed",
        "target": "drive:1jmJf_9AJwivpBPvvC8bXgjDuYODFxMb-"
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
          "drive:1jmJf_9AJwivpBPvvC8bXgjDuYODFxMb-",
          "verified: title=real title.pdf, parent=Bond & primer resin (1vizTxmBTlkmdNtkv6OsgYXMgikIuY_n0, child of cabinet root), size=758784, first-page DOI 10.1111/jerd.13283"
        ],
        "id": "C.4.10.1",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "catalog:P2981 doi=10.1111/jerd.13283 (PubMed cross-check; PDF first page)",
          "step7: 2146 papers <2200, no count change",
          "step8: reachable \u0633\u0627\u06cc\u0644\u0627\u0646 (7/12), \u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644 \u0628\u0627\u0646\u062f (7/12), \u06af\u0644\u0627\u0633 \u0633\u0631\u0627\u0645\u06cc\u06a9 (5/12) +3; no bridge edit; --check OK",
          "step9: proposer sonnet + judge opus, 3 ft_tags, coverage --check green",
          "step6: cabinet search page shows entry, topic, tags, View/Download"
        ],
        "id": "C.4.10.2",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "paper_catalog_gate:c464c00022da741e61710d26742df01adfbc7972aa81a7e283e489c1b83a3376"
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
