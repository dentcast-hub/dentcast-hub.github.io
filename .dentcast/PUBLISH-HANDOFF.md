# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-75"
- Status: in_progress
- Next canonical step: "C.8"
- Blocker: null

The structured record preserves semantic decisions, approvals, scientific results, step outcomes and external actions.
Git facts are reconstructed from Git and are not duplicated in this handoff.

<!-- dentcast-publish-state-v1 -->
```json
{
  "publication": {
    "blocker": null,
    "category": "chairside",
    "content_id": "chairside/chairside-75",
    "context": {
      "approvals": [
        {
          "decision": "\u0627\u062e\u062a\u0644\u0627\u0641 \u0633\u0637\u062d \u067e\u0631\u0645\u0648\u0644\u0631\u0647\u0627 \u0648 \u0645\u0648\u0644\u0631\u0647\u0627\u061b \u067e\u0644\u0646 \u0627\u06a9\u0644\u0648\u0632\u0627\u0644 \u0631\u0627 \u0627\u0632 \u06a9\u062f\u0627\u0645 \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627 \u0628\u06af\u06cc\u0631\u06cc\u0645\u061f",
          "evidence": [
            "queue/56-chairside-premolar-molar-occlusal-plane-level/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/56-chairside-premolar-molar-occlusal-plane-level/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 07dc97af4a1244a04050cffb4c601d50f2b61603696c3dda179f8625c9de1ffd)",
            "queue/56-chairside-premolar-molar-occlusal-plane-level/SHA256SUMS (frozen files, sha256 962ade2df01ad749eb37810bee5127423c7c9913626d3a8743c8ac4f95455258)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u067e\u0631\u0645\u0648\u0644\u0631\u0647\u0627 \u0648 \u0645\u0648\u0644\u0631\u0647\u0627\u06cc \u0641\u06a9 \u0628\u0627\u0644\u0627 \u062f\u0631 \u06cc\u06a9 \u0633\u0637\u062d \u0646\u06cc\u0633\u062a\u0646\u062f \u0648 \u067e\u0644\u0646 \u0627\u06a9\u0644\u0648\u0632\u0627\u0644 \u0628\u0633\u062a\u0647 \u0628\u0647 \u062f\u0646\u062f\u0627\u0646 \u0645\u0631\u062c\u0639 \u0628\u0627\u0644\u0627\u062a\u0631 \u06cc\u0627 \u067e\u0627\u06cc\u06cc\u0646\u200c\u062a\u0631 \u0645\u06cc\u200c\u0627\u0641\u062a\u062f. \u0637\u0631\u062d \u062f\u0631\u0645\u0627\u0646 \u0627\u0632 \u0645\u0648\u0642\u062a\u06cc\u200c\u0647\u0627\u06cc \u0642\u062f\u0627\u0645\u06cc \u0634\u0631\u0648\u0639 \u0645\u06cc\u200c\u0634\u0648\u062f \u0648 \u067e\u0644\u0646 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0645\u0648\u0642\u0639\u06cc\u062a \u0646\u0647\u0627\u06cc\u06cc \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627\u06cc \u0642\u062f\u0627\u0645\u06cc \u062a\u0639\u06cc\u06cc\u0646 \u0645\u06cc\u200c\u0634\u0648\u062f.",
          "evidence": [
            "queue/56-chairside-premolar-molar-occlusal-plane-level/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/56-chairside-premolar-molar-occlusal-plane-level/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 07dc97af4a1244a04050cffb4c601d50f2b61603696c3dda179f8625c9de1ffd)",
            "queue/56-chairside-premolar-molar-occlusal-plane-level/SHA256SUMS (frozen files, sha256 962ade2df01ad749eb37810bee5127423c7c9913626d3a8743c8ac4f95455258)"
          ],
          "scope": "caption",
          "status": "confirmed"
        }
      ],
      "decisions": [
        {
          "kind": "queue_lane_v1"
        },
        {
          "kind": "fixed_three_deliveries_v1"
        },
        {
          "kind": "fixed_three_deliveries_v2"
        },
        {
          "evidence": [
            "queue/56-chairside-premolar-molar-occlusal-plane-level/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 07dc97af4a1244a04050cffb4c601d50f2b61603696c3dda179f8625c9de1ffd)",
            "queue/56-chairside-premolar-molar-occlusal-plane-level/SHA256SUMS (frozen files, sha256 962ade2df01ad749eb37810bee5127423c7c9913626d3a8743c8ac4f95455258)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/56-chairside-premolar-molar-occlusal-plane-level",
          "receipt_sha256": "69ac9df266c53cbb7225195959f571f771743255af5894a56b004816fe142254",
          "sha256sums": "962ade2df01ad749eb37810bee5127423c7c9913626d3a8743c8ac4f95455258",
          "status_sha256": "07dc97af4a1244a04050cffb4c601d50f2b61603696c3dda179f8625c9de1ffd"
        },
        {
          "evidence": [
            "queue/56-chairside-premolar-molar-occlusal-plane-level/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 07dc97af4a1244a04050cffb4c601d50f2b61603696c3dda179f8625c9de1ffd)",
            "queue/56-chairside-premolar-molar-occlusal-plane-level/SHA256SUMS (frozen files, sha256 962ade2df01ad749eb37810bee5127423c7c9913626d3a8743c8ac4f95455258)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/56-chairside-premolar-molar-occlusal-plane-level/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/56-chairside-premolar-molar-occlusal-plane-level: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
            ],
            "path": null,
            "status": "exempt"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt 69ac9df266c53cbb7225195959f571f771743255af5894a56b004816fe142254)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/56-chairside-premolar-molar-occlusal-plane-level/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 07dc97af4a1244a04050cffb4c601d50f2b61603696c3dda179f8625c9de1ffd)",
                "queue/56-chairside-premolar-molar-occlusal-plane-level/SHA256SUMS (frozen files, sha256 962ade2df01ad749eb37810bee5127423c7c9913626d3a8743c8ac4f95455258)",
                "mechanical defaults: {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/56-chairside-premolar-molar-occlusal-plane-level/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry None"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/56-chairside-premolar-molar-occlusal-plane-level: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
              ],
              "scope": "english",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "queue/56-chairside-premolar-molar-occlusal-plane-level/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/56-chairside-premolar-molar-occlusal-plane-level/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied []; 4.7 []; 4.9 [['/dentcast-plus/video-17.html', '\u067e\u0644\u0646 \u0627\u06a9\u0644\u0648\u0698\u0646 \u067e\u0631\u0648\u062a\u0632'], ['/chairside/chairside-19.html', '\u0631\u0633\u06cc\u062f\u0646 \u0628\u0647 \u067e\u0644\u0646 \u0646\u0647\u0627\u06cc\u06cc \u062f\u0631 \u0633\u0648\u067e\u0631\u0627\u0627\u0631\u0627\u067e\u0634\u0646']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'treatment-planning', 'after': 'chairside/chairside-73', 'why': 'top candidate (mechanical default)'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/56-chairside-premolar-molar-occlusal-plane-level/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/chairside/chairside-75.html\">\u0627\u062e\u062a\u0644\u0627\u0641 \u0633\u0637\u062d \u067e\u0631\u0645\u0648\u0644\u0631\u0647\u0627 \u0648 \u0645\u0648\u0644\u0631\u0647\u0627\u061b \u067e\u0644\u0646 \u0627\u06a9\u0644\u0648\u0632\u0627\u0644 \u0631\u0627 \u0627\u0632 \u06a9\u062f\u0627\u0645 \u062f\u0646\u062f\u0627\u0646\\u200c\u0647\u0627 \u0628\u06af\u06cc\u0631\u06cc\u0645\u061f</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f', 'dropped': '<li>\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/chairside/chairside-73.html\">\u00ab\u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646\u0645 \u062e\u0648\u0628 \u0627\u0633\u062a\u00bb\u061b \u0648\u0642\u062a\u06cc \u06a9\u0644\u0645\u0627\u062a \u0628\u06cc\u0645\u0627\u0631 \u0627\u0646\u062a\u0638\u0627\u0631\u0634 \u0631\u0627 \u0646\u0634\u0627\u0646 \u0645\u06cc\\u200c\u062f\u0647\u0646\u062f</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f.</li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/56-chairside-premolar-molar-occlusal-plane-level/05-DES-Fidelity installed by queue_install_des.py (record 10f73cd3df51312f59cba166f3c10292bb373ced113f3d093b60a3493f8f95d1)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/56-chairside-premolar-molar-occlusal-plane-level/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/56-chairside-premolar-molar-occlusal-plane-level/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
              ],
              "scope": "challenge",
              "status": "not_applicable"
            }
          ]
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
          "queue-route.md read; tools/queue_publish.py run"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_manifest check complete; dry run clean (56-chairside-premolar-molar-occlusal-plane-level)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 0d5228e6a5eb733800fe9d4653f532c3b4549524293a195346974bb36d04f994"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 []; 4.7 []; 4.9 [['/dentcast-plus/video-17.html', '\u067e\u0644\u0646 \u0627\u06a9\u0644\u0648\u0698\u0646 \u067e\u0631\u0648\u062a\u0632'], ['/chairside/chairside-19.html', '\u0631\u0633\u06cc\u062f\u0646 \u0628\u0647 \u067e\u0644\u0646 \u0646\u0647\u0627\u06cc\u06cc \u062f\u0631 \u0633\u0648\u067e\u0631\u0627\u0627\u0631\u0627\u067e\u0634\u0646']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'treatment-planning', 'after': 'chairside/chairside-73', 'why': 'top candidate (mechanical default)'}]"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "single delivery before the Action"
        ],
        "id": "C.6",
        "module": "11-build-and-version.md",
        "reason": null,
        "status": "completed"
      }
    ],
    "target_paths": [
      ".dentcast/queue-frozen-des.json",
      "chairside/chairside-75.html",
      "chairside/cs75-1.webp",
      "chairside/index.html",
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "index.html",
      "plus/assistant-tags.json",
      "plus/content-index.json",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/queue-frozen-des.json, chairside/chairside-75.html, chairside/cs75-1.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/assistant-tags.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
