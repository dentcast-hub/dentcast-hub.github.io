# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-84"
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
    "content_id": "chairside/chairside-84",
    "context": {
      "approvals": [
        {
          "decision": "\u062a\u062e\u0631\u06cc\u0628 \u0634\u062f\u06cc\u062f \u062f\u0646\u062f\u0627\u0646 \u06f6 \u062f\u0631 \u0633\u0646 \u06a9\u0645: \u0646\u06af\u0647 \u062f\u0627\u0631\u06cc\u0645 \u06cc\u0627 \u0628\u06a9\u0634\u06cc\u0645\u061f",
          "evidence": [
            "queue/66-chairside-severe-first-molar-destruction-young-patient/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/66-chairside-severe-first-molar-destruction-young-patient/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 cc6e2af6cc699bddb38167711e990ebbbb549fb3b875d06545f80815cb8ac0b1)",
            "queue/66-chairside-severe-first-molar-destruction-young-patient/SHA256SUMS (frozen files, sha256 4eb9823b06a2425c34439432e315e78410b97f9eae83e9c09bdac4a907c6c0a1)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u062f\u062e\u062a\u0631\u06cc \u06f1\u06f1 \u0633\u0627\u0644\u0647 \u0628\u0627 \u062a\u062e\u0631\u06cc\u0628 \u0648\u0633\u06cc\u0639 \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627\u06cc \u06f6 \u067e\u0627\u06cc\u06cc\u0646 \u0645\u0631\u0627\u062c\u0639\u0647 \u06a9\u0631\u062f\u0647 \u0627\u0633\u062a. \u067e\u06cc\u0634 \u0627\u0632 \u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u06f6 \u062f\u0631 \u0627\u06cc\u0646 \u0633\u0646\u060c \u0645\u0634\u0627\u0648\u0631\u0647\u200c\u06cc \u0627\u0631\u062a\u0648\u062f\u0646\u0633\u06cc\u060c \u0627\u0637\u0641\u0627\u0644 \u0648 \u0627\u0646\u062f\u0648 \u0645\u0633\u06cc\u0631 \u062f\u0631\u0645\u0627\u0646 \u0631\u0627 \u0645\u0634\u062e\u0635 \u0645\u06cc\u200c\u06a9\u0646\u062f.",
          "evidence": [
            "queue/66-chairside-severe-first-molar-destruction-young-patient/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/66-chairside-severe-first-molar-destruction-young-patient/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 cc6e2af6cc699bddb38167711e990ebbbb549fb3b875d06545f80815cb8ac0b1)",
            "queue/66-chairside-severe-first-molar-destruction-young-patient/SHA256SUMS (frozen files, sha256 4eb9823b06a2425c34439432e315e78410b97f9eae83e9c09bdac4a907c6c0a1)"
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
            "queue/66-chairside-severe-first-molar-destruction-young-patient/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 cc6e2af6cc699bddb38167711e990ebbbb549fb3b875d06545f80815cb8ac0b1)",
            "queue/66-chairside-severe-first-molar-destruction-young-patient/SHA256SUMS (frozen files, sha256 4eb9823b06a2425c34439432e315e78410b97f9eae83e9c09bdac4a907c6c0a1)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/66-chairside-severe-first-molar-destruction-young-patient",
          "receipt_sha256": "b27963a98a9aeb78c7e35695fe5204094c3c445860dadc572354015e38410279",
          "sha256sums": "4eb9823b06a2425c34439432e315e78410b97f9eae83e9c09bdac4a907c6c0a1",
          "status_sha256": "cc6e2af6cc699bddb38167711e990ebbbb549fb3b875d06545f80815cb8ac0b1"
        },
        {
          "evidence": [
            "queue/66-chairside-severe-first-molar-destruction-young-patient/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 cc6e2af6cc699bddb38167711e990ebbbb549fb3b875d06545f80815cb8ac0b1)",
            "queue/66-chairside-severe-first-molar-destruction-young-patient/SHA256SUMS (frozen files, sha256 4eb9823b06a2425c34439432e315e78410b97f9eae83e9c09bdac4a907c6c0a1)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/66-chairside-severe-first-molar-destruction-young-patient/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/66-chairside-severe-first-molar-destruction-young-patient: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
            ],
            "path": null,
            "status": "exempt"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt b27963a98a9aeb78c7e35695fe5204094c3c445860dadc572354015e38410279)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/66-chairside-severe-first-molar-destruction-young-patient/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 cc6e2af6cc699bddb38167711e990ebbbb549fb3b875d06545f80815cb8ac0b1)",
                "queue/66-chairside-severe-first-molar-destruction-young-patient/SHA256SUMS (frozen files, sha256 4eb9823b06a2425c34439432e315e78410b97f9eae83e9c09bdac4a907c6c0a1)",
                "mechanical defaults: {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/66-chairside-severe-first-molar-destruction-young-patient/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry None"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/66-chairside-severe-first-molar-destruction-young-patient: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
              ],
              "scope": "english",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "queue/66-chairside-severe-first-molar-destruction-young-patient/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/66-chairside-severe-first-molar-destruction-young-patient/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied []; 4.7 []; 4.9 [['/photocast/episode-3.html', '\u062f\u0646\u062f\u0627\u0646 \u06f6 \u067e\u0627\u06cc\u06cc\u0646 \u0632\u06cc\u0631 \u06f1\u06f8 \u0633\u0627\u0644'], ['/sharehub/share-43.html', '\u062d\u0641\u0638 \u0631\u06cc\u0634\u0647 \u06cc\u0627 \u06a9\u0634\u06cc\u062f\u0646'], ['/episodes/episode-62.html', '\u0627\u062b\u0631 \u0631\u0634\u062f \u0641\u06a9\u06cc\u0646 \u0628\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'treatment-planning', 'after': 'photocast/episode-3', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/66-chairside-severe-first-molar-destruction-young-patient/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/chairside/chairside-84.html\">\u062a\u062e\u0631\u06cc\u0628 \u0634\u062f\u06cc\u062f \u062f\u0646\u062f\u0627\u0646 \u06f6 \u062f\u0631 \u0633\u0646 \u06a9\u0645: \u0646\u06af\u0647 \u062f\u0627\u0631\u06cc\u0645 \u06cc\u0627 \u0628\u06a9\u0634\u06cc\u0645\u061f</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f', 'dropped': '<li><a href=\"/litecast/lite-CAST55.html\">\u0641\u0644\u0648\u0634\u06cc\u067e \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc \u0686\u06cc\u0633\u062a \u0648 \u0686\u0647 \u062a\u0641\u0627\u0648\u062a\u06cc \u0628\u0627 \u062a\u062e\u0635\u0635 \u062f\u0627\u0631\u062f\u061f</a></li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/66-chairside-severe-first-molar-destruction-young-patient/05-DES-Fidelity installed by queue_install_des.py (record ef65865a5755dcb0c46634439e46eedfdbeea8385e2a4068bbab6789b346536c)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/66-chairside-severe-first-molar-destruction-young-patient/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/66-chairside-severe-first-molar-destruction-young-patient/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (66-chairside-severe-first-molar-destruction-young-patient)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 d70d3b357e35316639823adf58fe3f36d536ec770bb5f54f557069585f37148d"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 []; 4.7 []; 4.9 [['/photocast/episode-3.html', '\u062f\u0646\u062f\u0627\u0646 \u06f6 \u067e\u0627\u06cc\u06cc\u0646 \u0632\u06cc\u0631 \u06f1\u06f8 \u0633\u0627\u0644'], ['/sharehub/share-43.html', '\u062d\u0641\u0638 \u0631\u06cc\u0634\u0647 \u06cc\u0627 \u06a9\u0634\u06cc\u062f\u0646'], ['/episodes/episode-62.html', '\u0627\u062b\u0631 \u0631\u0634\u062f \u0641\u06a9\u06cc\u0646 \u0628\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'treatment-planning', 'after': 'photocast/episode-3', 'why': 'STRONG'}]"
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
      "chairside/chairside-84.html",
      "chairside/cs84-1.webp",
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
    "note": "Index-only refresh after staging delivery paths: .dentcast/queue-frozen-des.json, chairside/chairside-84.html, chairside/cs84-1.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/assistant-tags.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
