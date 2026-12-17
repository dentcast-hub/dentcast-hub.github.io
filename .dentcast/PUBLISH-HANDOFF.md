# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-77"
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
    "category": "sharehub",
    "content_id": "sharehub/share-77",
    "context": {
      "approvals": [
        {
          "decision": "\u0644\u0645\u06cc\u0646\u062a \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646\u061b \u0622\u06cc\u0627 \u0648\u0627\u0642\u0639\u0627\u064b \u0628\u0647 \u0627\u0646\u062f\u0627\u0632\u0647 \u0641\u06a9 \u0628\u0627\u0644\u0627 \u0642\u0627\u0628\u0644 \u0627\u0639\u062a\u0645\u0627\u062f \u0627\u0633\u062a\u061f",
          "evidence": [
            "queue/54-sharehub-mandibular-veneers-reliability/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/54-sharehub-mandibular-veneers-reliability/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 3c78a072e1a0b34bd59116bec9241659d4a18ca9e0c0df181a3f6623be69c7b5)",
            "queue/54-sharehub-mandibular-veneers-reliability/SHA256SUMS (frozen files, sha256 0ec8233f7aa3bf6edf6dbb0f9f24afc397a465f9fa57e6709e2e8ff6c3dca984)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0645\u06cc\u0646\u0627\u06cc \u062b\u0646\u0627\u06cc\u0627\u06cc \u067e\u0627\u06cc\u06cc\u0646 \u0646\u0627\u0632\u06a9\u200c\u062a\u0631 \u0627\u0633\u062a\u061b \u067e\u0633 \u0622\u06cc\u0627 \u0644\u0645\u06cc\u0646\u062a\u200c\u0647\u0627\u06cc \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646 \u0639\u0645\u0644\u06a9\u0631\u062f \u0636\u0639\u06cc\u0641\u200c\u062a\u0631\u06cc \u062f\u0627\u0631\u0646\u062f\u061f \u0645\u0631\u0648\u0631 \u06af\u0632\u0627\u0631\u0634\u200c\u0647\u0627\u06cc \u0633\u0647\u060c \u0647\u0641\u062a \u0648 \u062f\u0647\u200c\u0633\u0627\u0644\u0647\u200c\u06cc \u06cc\u06a9 \u0645\u0637\u0627\u0644\u0639\u0647 \u0631\u0648\u06cc \u0644\u0645\u06cc\u0646\u062a\u200c\u0647\u0627\u06cc Extended \u0648 \u0646\u0642\u0634 \u0639\u0627\u062c \u0627\u06a9\u0633\u067e\u0648\u0632\u0634\u062f\u0647.",
          "evidence": [
            "queue/54-sharehub-mandibular-veneers-reliability/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/54-sharehub-mandibular-veneers-reliability/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 3c78a072e1a0b34bd59116bec9241659d4a18ca9e0c0df181a3f6623be69c7b5)",
            "queue/54-sharehub-mandibular-veneers-reliability/SHA256SUMS (frozen files, sha256 0ec8233f7aa3bf6edf6dbb0f9f24afc397a465f9fa57e6709e2e8ff6c3dca984)"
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
            "queue/54-sharehub-mandibular-veneers-reliability/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 3c78a072e1a0b34bd59116bec9241659d4a18ca9e0c0df181a3f6623be69c7b5)",
            "queue/54-sharehub-mandibular-veneers-reliability/SHA256SUMS (frozen files, sha256 0ec8233f7aa3bf6edf6dbb0f9f24afc397a465f9fa57e6709e2e8ff6c3dca984)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/54-sharehub-mandibular-veneers-reliability",
          "receipt_sha256": "9fbd334a741454c40159962ec840ac7f9084dd852c18eff6a2512cdaf43a59dc",
          "sha256sums": "0ec8233f7aa3bf6edf6dbb0f9f24afc397a465f9fa57e6709e2e8ff6c3dca984",
          "status_sha256": "3c78a072e1a0b34bd59116bec9241659d4a18ca9e0c0df181a3f6623be69c7b5"
        },
        {
          "evidence": [
            "queue/54-sharehub-mandibular-veneers-reliability/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 3c78a072e1a0b34bd59116bec9241659d4a18ca9e0c0df181a3f6623be69c7b5)",
            "queue/54-sharehub-mandibular-veneers-reliability/SHA256SUMS (frozen files, sha256 0ec8233f7aa3bf6edf6dbb0f9f24afc397a465f9fa57e6709e2e8ff6c3dca984)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/54-sharehub-mandibular-veneers-reliability/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/54-sharehub-mandibular-veneers-reliability/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md (frozen)"
            ],
            "path": "sharehub/en/share-77.html",
            "status": "ready"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt 9fbd334a741454c40159962ec840ac7f9084dd852c18eff6a2512cdaf43a59dc)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/54-sharehub-mandibular-veneers-reliability/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 3c78a072e1a0b34bd59116bec9241659d4a18ca9e0c0df181a3f6623be69c7b5)",
                "queue/54-sharehub-mandibular-veneers-reliability/SHA256SUMS (frozen files, sha256 0ec8233f7aa3bf6edf6dbb0f9f24afc397a465f9fa57e6709e2e8ff6c3dca984)",
                "mechanical defaults: {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}; {\"field\": \"landing_credit\", \"rule\": \"no \u00ab\u0641\u0647\u0631\u0633\u062a \u0645\u0631\u0648\u0631 \u0645\u0646\u0627\u0628\u0639\u00bb line in 07: the landing row credits the founder\", \"value\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\"}; {\"field\": \"author\", \"rule\": \"the author/source of the latest sharehub brain entry\", \"value\": {\"name\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\", \"source\": \"https://dentcast.org\"}}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/54-sharehub-mandibular-veneers-reliability/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry /sharehub/share-77.html"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/54-sharehub-mandibular-veneers-reliability/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md verbatim -> sharehub/en/share-77.html"
              ],
              "scope": "english",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/54-sharehub-mandibular-veneers-reliability/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/54-sharehub-mandibular-veneers-reliability/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u0628\u0631\u0627\u06a9\u0633\u06cc\u0633\u0645']; 4.7 []; 4.9 [['/dentai/dentai-30.html', '\u0633\u0631\u0646\u0648\u0634\u062a \u0644\u0645\u06cc\u0646\u062a \u0631\u0648\u06cc \u0645\u06cc\u0646\u0627\u060c \u0639\u0627\u062c \u06cc\u0627 \u06a9\u0627\u0645\u067e\u0648\u0632\u06cc\u062a'], ['/sharehub/share-60.html', '\u0644\u0645\u06cc\u0646\u062a \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc\u061b \u0645\u062a\u0631\u06cc\u0627\u0644 \u0648 \u0645\u0627\u0646\u062f\u06af\u0627\u0631\u06cc'], ['/sharehub/share-27.html', '\u062d\u062f \u062a\u0631\u0627\u0634 \u0644\u0645\u06cc\u0646\u06cc\u062a']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'esthetic', 'after': 'insight/insight-121', 'why': 'STRONG'}, {'pathway': 'fixed-pros', 'after': 'chairside/chairside-35', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/54-sharehub-mandibular-veneers-reliability/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '<a href=\"/sharehub/share-77.html\">\u0644\u0645\u06cc\u0646\u062a \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646\u061b \u0622\u06cc\u0627 \u0648\u0627\u0642\u0639\u0627\u064b \u0628\u0647 \u0627\u0646\u062f\u0627\u0632\u0647 \u0641\u06a9 \u0628\u0627\u0644\u0627 \u0642\u0627\u0628\u0644 \u0627\u0639\u062a\u0645\u0627\u062f \u0627\u0633\u062a\u061f</a>', 'dropped': '<li><a href=\"/notecast/episode-47.html\">\u0627\u062b\u0631 \u0641\u0631\u0648\u0644\u061b \u0646\u06af\u0627\u0647\u06cc \u062a\u0627\u0632\u0647 \u0628\u0647 \u06cc\u06a9 \u0686\u0627\u0644\u0634 \u0642\u062f\u06cc\u0645\u06cc</a></li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/54-sharehub-mandibular-veneers-reliability/05-DES-Fidelity installed by queue_install_des.py (record 71c1fc03fa3c5cc03ae710206362e7b4245b0fafc082d2975a59cb2622ff46ff)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/54-sharehub-mandibular-veneers-reliability/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/54-sharehub-mandibular-veneers-reliability/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (54-sharehub-mandibular-veneers-reliability)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 efb88804afaf51214ca3a57ce451c14709a834a415eb7cac97f6760192307cff"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u0628\u0631\u0627\u06a9\u0633\u06cc\u0633\u0645']; 4.7 []; 4.9 [['/dentai/dentai-30.html', '\u0633\u0631\u0646\u0648\u0634\u062a \u0644\u0645\u06cc\u0646\u062a \u0631\u0648\u06cc \u0645\u06cc\u0646\u0627\u060c \u0639\u0627\u062c \u06cc\u0627 \u06a9\u0627\u0645\u067e\u0648\u0632\u06cc\u062a'], ['/sharehub/share-60.html', '\u0644\u0645\u06cc\u0646\u062a \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc\u061b \u0645\u062a\u0631\u06cc\u0627\u0644 \u0648 \u0645\u0627\u0646\u062f\u06af\u0627\u0631\u06cc'], ['/sharehub/share-27.html', '\u062d\u062f \u062a\u0631\u0627\u0634 \u0644\u0645\u06cc\u0646\u06cc\u062a']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'esthetic', 'after': 'insight/insight-121', 'why': 'STRONG'}, {'pathway': 'fixed-pros', 'after': 'chairside/chairside-35', 'why': 'STRONG'}]"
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
      ".dentcast/cabinet-enrichment/results.jsonl",
      ".dentcast/des-fidelity-plans/sharehub/share-77.json",
      ".dentcast/des-source-markers.json",
      ".dentcast/queue-frozen-des.json",
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "dentcast_cabinet_enrichment.json",
      "dentcast_cabinet_full_catalog.json",
      "index.html",
      "plus/assistant-tags.json",
      "plus/cabinet-papers.json",
      "plus/cabinet-search.json",
      "plus/content-index.json",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json",
      "sharehub/en/share-77.html",
      "sharehub/index.html",
      "sharehub/share-77.html",
      "sharehub/share77-fig1.webp",
      "sharehub/share77-fig2.webp",
      "sharehub/share77-fig3.webp",
      "sharehub/share77-fig4.webp",
      "sharehub/share77-fig5.webp",
      "sharehub/share77-fig6.webp",
      "sharehub/share77-fig7.webp"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/cabinet-enrichment/results.jsonl, .dentcast/des-fidelity-plans/sharehub/share-77.json, .dentcast/des-source-markers.json, .dentcast/queue-frozen-des.json, dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_enrichment.json, dentcast_cabinet_full_catalog.json, index.html, plus/assistant-tags.json, plus/cabinet-papers.json, plus/cabinet-search.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json, sharehub/en/share-77.html, sharehub/index.html, sharehub/share-77.html, sharehub/share77-fig1.webp, sharehub/share77-fig2.webp, sharehub/share77-fig3.webp, sharehub/share77-fig4.webp, sharehub/share77-fig5.webp, sharehub/share77-fig6.webp, sharehub/share77-fig7.webp"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
