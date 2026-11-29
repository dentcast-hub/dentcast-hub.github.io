# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-63"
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
    "content_id": "sharehub/share-63",
    "context": {
      "approvals": [
        {
          "decision": "\u062f\u0646\u0686\u0631 \u06a9\u0627\u0645\u0644 \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644\u061b \u0645\u06cc\u0644\u06cc\u0646\u06af \u06cc\u0627 \u067e\u0631\u06cc\u0646\u062a \u0633\u0647\u200c\u0628\u0639\u062f\u06cc\u061f",
          "evidence": [
            "queue/32-sharehub-digital-complete-dentures/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/32-sharehub-digital-complete-dentures/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 e4bb3f10f7c9c8352d7c0671b102313b536e9b4040498a8c8b6c1600cb2e22e6)",
            "queue/32-sharehub-digital-complete-dentures/SHA256SUMS (frozen files, sha256 1952cb0169ddb0403e9096eda06276e0101bfa3c112f98ae6031d1de8623115e)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0648\u0642\u062a\u06cc \u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc \u0648 \u062b\u0628\u062a \u0631\u0648\u0627\u0628\u0637 \u0641\u06a9\u06cc \u0631\u0627 \u0627\u0646\u062c\u0627\u0645 \u062f\u0627\u062f\u0647\u200c\u0627\u06cc\u0645\u060c \u0627\u0646\u062a\u062e\u0627\u0628 \u0631\u0648\u0634 \u0633\u0627\u062e\u062a \u0686\u0647 \u0686\u06cc\u0632\u06cc \u0631\u0627 \u0628\u0631\u0627\u06cc \u0628\u06cc\u0645\u0627\u0631 \u062a\u063a\u06cc\u06cc\u0631 \u0645\u06cc\u200c\u062f\u0647\u062f\u061f \u062f\u0631 \u0642\u0633\u0645\u062a \u0686\u0647\u0627\u0631\u0645 \u0645\u062c\u0645\u0648\u0639\u0647\u0654 \u067e\u0631\u0648\u062a\u0632 \u0645\u062a\u062d\u0631\u06a9\u060c \u062f\u0648 \u0645\u0637\u0627\u0644\u0639\u0647 \u0631\u0627 \u0627\u0632 \u0632\u0627\u0648\u06cc\u0647\u0654 \u0631\u06cc\u062a\u0646\u0634\u0646\u060c \u062a\u062c\u0631\u0628\u0647\u0654 \u0628\u06cc\u0645\u0627\u0631 \u0648 \u062a\u0639\u062f\u0627\u062f \u062c\u0644\u0633\u0627\u062a \u0645\u0631\u0648\u0631 \u0645\u06cc\u200c\u06a9\u0646\u06cc\u0645.",
          "evidence": [
            "queue/32-sharehub-digital-complete-dentures/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/32-sharehub-digital-complete-dentures/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 e4bb3f10f7c9c8352d7c0671b102313b536e9b4040498a8c8b6c1600cb2e22e6)",
            "queue/32-sharehub-digital-complete-dentures/SHA256SUMS (frozen files, sha256 1952cb0169ddb0403e9096eda06276e0101bfa3c112f98ae6031d1de8623115e)"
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
            "queue/32-sharehub-digital-complete-dentures/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 e4bb3f10f7c9c8352d7c0671b102313b536e9b4040498a8c8b6c1600cb2e22e6)",
            "queue/32-sharehub-digital-complete-dentures/SHA256SUMS (frozen files, sha256 1952cb0169ddb0403e9096eda06276e0101bfa3c112f98ae6031d1de8623115e)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/32-sharehub-digital-complete-dentures",
          "receipt_sha256": "fa82e46694bdf3a0934ce2e6d34bbad6e385fe6985dcdaea232d92618332941c",
          "sha256sums": "1952cb0169ddb0403e9096eda06276e0101bfa3c112f98ae6031d1de8623115e",
          "status_sha256": "e4bb3f10f7c9c8352d7c0671b102313b536e9b4040498a8c8b6c1600cb2e22e6"
        },
        {
          "evidence": [
            "queue/32-sharehub-digital-complete-dentures/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 e4bb3f10f7c9c8352d7c0671b102313b536e9b4040498a8c8b6c1600cb2e22e6)",
            "queue/32-sharehub-digital-complete-dentures/SHA256SUMS (frozen files, sha256 1952cb0169ddb0403e9096eda06276e0101bfa3c112f98ae6031d1de8623115e)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/32-sharehub-digital-complete-dentures/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/32-sharehub-digital-complete-dentures/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md (frozen)"
            ],
            "path": "sharehub/en/share-63.html",
            "status": "ready"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt fa82e46694bdf3a0934ce2e6d34bbad6e385fe6985dcdaea232d92618332941c)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/32-sharehub-digital-complete-dentures/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 e4bb3f10f7c9c8352d7c0671b102313b536e9b4040498a8c8b6c1600cb2e22e6)",
                "queue/32-sharehub-digital-complete-dentures/SHA256SUMS (frozen files, sha256 1952cb0169ddb0403e9096eda06276e0101bfa3c112f98ae6031d1de8623115e)",
                "mechanical defaults: {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}; {\"field\": \"author\", \"rule\": \"the author/source of the latest sharehub brain entry\", \"value\": {\"name\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\", \"source\": \"https://dentcast.org\"}}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/32-sharehub-digital-complete-dentures/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry /sharehub/share-63.html"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/32-sharehub-digital-complete-dentures/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md verbatim -> sharehub/en/share-63.html"
              ],
              "scope": "english",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/32-sharehub-digital-complete-dentures/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/32-sharehub-digital-complete-dentures/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied []; 4.7 []; 4.9 [['/sharehub/share-54.html', '\u0622\u06cc\u0627 \u0645\u06cc\\u200c\u062a\u0648\u0627\u0646 \u062f\u0647\u0627\u0646 \u0628\u06cc\\u200c\u062f\u0646\u062f\u0627\u0646 \u0631\u0627 \u0648\u0627\u0642\u0639\u0627\u064b \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644 \u062b\u0628\u062a \u06a9\u0631\u062f\u061f'], ['/sharehub/share-57.html', '\u0641\u0631\u06cc\u0645\\u200c\u0648\u0631\u06a9 RPD\u061b \u0622\u06cc\u0627 \u067e\u0631\u06cc\u0646\u062a \u0633\u0647\\u200c\u0628\u0639\u062f\u06cc \u0641\u0644\u0632 \u0648\u0627\u0642\u0639\u0627\u064b \u0628\u0647\u062a\u0631 \u0627\u0632 \u0631\u06cc\u062e\u062a\u0647\\u200c\u06af\u0631\u06cc \u0627\u0633\u062a\u061f'], ['/sharehub/share-55.html', '\u0637\u0631\u0627\u062d\u06cc \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644 \u067e\u0631\u0648\u062a\u0632 \u067e\u0627\u0631\u0633\u06cc\u0644 \u0645\u062a\u062d\u0631\u06a9']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'fixed-pros', 'after': 'sharehub/share-54', 'why': 'top candidate (mechanical default)'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/32-sharehub-digital-complete-dentures/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '<a href=\"/sharehub/share-63.html\">\u062f\u0646\u0686\u0631 \u06a9\u0627\u0645\u0644 \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644\u061b \u0645\u06cc\u0644\u06cc\u0646\u06af \u06cc\u0627 \u067e\u0631\u06cc\u0646\u062a \u0633\u0647\\u200c\u0628\u0639\u062f\u06cc\u061f</a>', 'dropped': '<li><a href=\"/sharehub/share-61.html\">\u062b\u0628\u062a \u0645\u0648\u0642\u0639\u06cc\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062f\u0631 \u0641\u0648\u0644\\u200c\u0622\u0631\u0686 \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644\u061b \u06a9\u062f\u0627\u0645 \u0631\u0648\u0634 \u062f\u0642\u06cc\u0642\\u200c\u062a\u0631 \u0627\u0633\u062a\u061f</a></li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/32-sharehub-digital-complete-dentures/05-DES-Fidelity installed by queue_install_des.py (record 0862306bea7147eea71b98c6efa8d97b45c9853836481a90c67b567c30a1d29d)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/32-sharehub-digital-complete-dentures/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/32-sharehub-digital-complete-dentures/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (32-sharehub-digital-complete-dentures)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 7199315b9b1af0243b15fdf9b7d88d3736f177a454ed0a5ae14f078792488416"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 []; 4.7 []; 4.9 [['/sharehub/share-54.html', '\u0622\u06cc\u0627 \u0645\u06cc\\u200c\u062a\u0648\u0627\u0646 \u062f\u0647\u0627\u0646 \u0628\u06cc\\u200c\u062f\u0646\u062f\u0627\u0646 \u0631\u0627 \u0648\u0627\u0642\u0639\u0627\u064b \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644 \u062b\u0628\u062a \u06a9\u0631\u062f\u061f'], ['/sharehub/share-57.html', '\u0641\u0631\u06cc\u0645\\u200c\u0648\u0631\u06a9 RPD\u061b \u0622\u06cc\u0627 \u067e\u0631\u06cc\u0646\u062a \u0633\u0647\\u200c\u0628\u0639\u062f\u06cc \u0641\u0644\u0632 \u0648\u0627\u0642\u0639\u0627\u064b \u0628\u0647\u062a\u0631 \u0627\u0632 \u0631\u06cc\u062e\u062a\u0647\\u200c\u06af\u0631\u06cc \u0627\u0633\u062a\u061f'], ['/sharehub/share-55.html', '\u0637\u0631\u0627\u062d\u06cc \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644 \u067e\u0631\u0648\u062a\u0632 \u067e\u0627\u0631\u0633\u06cc\u0644 \u0645\u062a\u062d\u0631\u06a9']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'fixed-pros', 'after': 'sharehub/share-54', 'why': 'top candidate (mechanical default)'}]"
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
      ".dentcast/des-fidelity-plans/sharehub/share-63.json",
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
      "sharehub/en/share-63.html",
      "sharehub/index.html",
      "sharehub/share-63.html",
      "sharehub/share63-fig1.webp",
      "sharehub/share63-fig2.webp",
      "sharehub/share63-fig3.webp",
      "sharehub/share63-fig4.webp",
      "sharehub/share63-fig5.webp",
      "sharehub/share63-fig6.webp"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/cabinet-enrichment/results.jsonl, .dentcast/des-fidelity-plans/sharehub/share-63.json, .dentcast/des-source-markers.json, .dentcast/queue-frozen-des.json, dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_enrichment.json, dentcast_cabinet_full_catalog.json, index.html, plus/assistant-tags.json, plus/cabinet-papers.json, plus/cabinet-search.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json, sharehub/en/share-63.html, sharehub/index.html, sharehub/share-63.html, sharehub/share63-fig1.webp, sharehub/share63-fig2.webp, sharehub/share63-fig3.webp, sharehub/share63-fig4.webp, sharehub/share63-fig5.webp, sharehub/share63-fig6.webp"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
