# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "P2980"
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
    "content_id": "P2980",
    "context": {
      "approvals": [],
      "decisions": [],
      "delivery": [
        {
          "evidence": [
            "drive:1ip7jodJEeuYhZ0JDtc_k1uJYmRS4TRis",
            "drive_folder:Maryland bridge (14ez2Wd98xDyVs1hN2NZnR5tjkKv22zh2)",
            "drive_size:3194726",
            "catalog:P2980",
            "paper_catalog_gate:42258b3519158a3c69fba8435494d69aff2edb1e09e09cc2f3087d610210479f"
          ],
          "scope": "paper-only P2980: Drive filing (founder-filed, verified) + catalog entry + enrichment + cabinet bridge outputs"
        }
      ],
      "inputs": [],
      "pending_questions": [],
      "unrelated_changes": [],
      "validation": [
        {
          "catalog_id": "P2980",
          "exit_code": 0,
          "kind": "paper_catalog_gate",
          "output_sha256": "42258b3519158a3c69fba8435494d69aff2edb1e09e09cc2f3087d610210479f",
          "recorded_at": "2026-12-08T20:46:41+00:00",
          "summary": "Catalog entry and Drive-link identities verified; operator verifies actual Drive filing."
        }
      ]
    },
    "external_actions": [
      {
        "evidence": [
          "drive:1ip7jodJEeuYhZ0JDtc_k1uJYmRS4TRis"
        ],
        "id": "C.4.10.1:drive-upload",
        "status": "completed",
        "target": "drive:1ip7jodJEeuYhZ0JDtc_k1uJYmRS4TRis"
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
          "drive:1ip7jodJEeuYhZ0JDtc_k1uJYmRS4TRis",
          "verified: title=real title.pdf, parent=Maryland bridge (14ez2Wd98xDyVs1hN2NZnR5tjkKv22zh2, child of cabinet root), size=3194726, first-page DOI 10.1111/jerd.13238"
        ],
        "id": "C.4.10.1",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "catalog:P2980 doi=10.1111/jerd.13238 (PubMed PMID 38623053 cross-check; PDF first page)",
          "step7: 2145 papers <2200, no count change",
          "step8: reachable rbfdp (byTag pos 5/11) +11 keys; no bridge edit; build_cabinet_papers --check OK",
          "step9: enrichment proposer sonnet + judge opus, 5 ft_tags, coverage --check green",
          "step6: cabinet search page shows entry, topic, tags, View/Download"
        ],
        "id": "C.4.10.2",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "paper_catalog_gate:42258b3519158a3c69fba8435494d69aff2edb1e09e09cc2f3087d610210479f"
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
