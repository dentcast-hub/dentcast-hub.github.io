# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-75"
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
    "content_id": "sharehub/share-75",
    "context": {
      "approvals": [
        {
          "decision": "\u0627\u0646\u062a\u0642\u0627\u0644 \u0627\u0645\u0631\u062c\u0646\u0633 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u0628\u0627 \u0627\u0633\u06a9\u0646 \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a",
          "evidence": [
            "queue/46-sharehub-emergence-profile-provisional-scan/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/46-sharehub-emergence-profile-provisional-scan/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 3bf44d95cad1f12ce363cbfb9a995c4576225f62df980a29d764ef2bbaca5907)",
            "queue/46-sharehub-emergence-profile-provisional-scan/SHA256SUMS (frozen files, sha256 8b208786f4b6c8609968bd91eb4dcf7bc8a080a01a73f11c52155121ac33a8b9)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0648\u0642\u062a\u06cc \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a \u0644\u062b\u0647 \u0631\u0627 \u0634\u06a9\u0644 \u062f\u0627\u062f\u0647\u060c \u0627\u06cc\u0646 \u0634\u06a9\u0644 \u0631\u0627 \u062f\u0631 \u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644 \u0686\u0637\u0648\u0631 \u0628\u0647 \u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631 \u0628\u0631\u0633\u0627\u0646\u06cc\u0645\u061f \u0633\u0647 \u0627\u0633\u06a9\u0646\u060c \u062f\u0648 \u0631\u0627\u0647 \u0628\u0631\u0627\u06cc \u062b\u0628\u062a \u062f\u0627\u062e\u0644 \u0644\u062b\u0647\u060c \u0648 \u067e\u0631\u0648\u062a\u06a9\u0644 E-merge \u06a9\u0647 \u0627\u0633\u06a9\u0646 \u0628\u0627\u062f\u06cc \u0631\u0627 \u06a9\u0646\u0627\u0631 \u0645\u06cc\u200c\u06af\u0630\u0627\u0631\u062f.",
          "evidence": [
            "queue/46-sharehub-emergence-profile-provisional-scan/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/46-sharehub-emergence-profile-provisional-scan/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 3bf44d95cad1f12ce363cbfb9a995c4576225f62df980a29d764ef2bbaca5907)",
            "queue/46-sharehub-emergence-profile-provisional-scan/SHA256SUMS (frozen files, sha256 8b208786f4b6c8609968bd91eb4dcf7bc8a080a01a73f11c52155121ac33a8b9)"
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
            "queue/46-sharehub-emergence-profile-provisional-scan/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 3bf44d95cad1f12ce363cbfb9a995c4576225f62df980a29d764ef2bbaca5907)",
            "queue/46-sharehub-emergence-profile-provisional-scan/SHA256SUMS (frozen files, sha256 8b208786f4b6c8609968bd91eb4dcf7bc8a080a01a73f11c52155121ac33a8b9)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/46-sharehub-emergence-profile-provisional-scan",
          "receipt_sha256": "f7a0069aeba18b6c0761c2f6ea90927927bb00af91ef64a02903e47ac6e6ad7c",
          "sha256sums": "8b208786f4b6c8609968bd91eb4dcf7bc8a080a01a73f11c52155121ac33a8b9",
          "status_sha256": "3bf44d95cad1f12ce363cbfb9a995c4576225f62df980a29d764ef2bbaca5907"
        },
        {
          "evidence": [
            "queue/46-sharehub-emergence-profile-provisional-scan/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 3bf44d95cad1f12ce363cbfb9a995c4576225f62df980a29d764ef2bbaca5907)",
            "queue/46-sharehub-emergence-profile-provisional-scan/SHA256SUMS (frozen files, sha256 8b208786f4b6c8609968bd91eb4dcf7bc8a080a01a73f11c52155121ac33a8b9)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/46-sharehub-emergence-profile-provisional-scan/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/46-sharehub-emergence-profile-provisional-scan/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md (frozen)"
            ],
            "path": "sharehub/en/share-75.html",
            "status": "ready"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt f7a0069aeba18b6c0761c2f6ea90927927bb00af91ef64a02903e47ac6e6ad7c)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/46-sharehub-emergence-profile-provisional-scan/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 3bf44d95cad1f12ce363cbfb9a995c4576225f62df980a29d764ef2bbaca5907)",
                "queue/46-sharehub-emergence-profile-provisional-scan/SHA256SUMS (frozen files, sha256 8b208786f4b6c8609968bd91eb4dcf7bc8a080a01a73f11c52155121ac33a8b9)",
                "mechanical defaults: {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}; {\"field\": \"landing_credit\", \"rule\": \"no \u00ab\u0641\u0647\u0631\u0633\u062a \u0645\u0631\u0648\u0631 \u0645\u0646\u0627\u0628\u0639\u00bb line in 07: the landing row credits the founder\", \"value\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\"}; {\"field\": \"author\", \"rule\": \"the author/source of the latest sharehub brain entry\", \"value\": {\"name\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\", \"source\": \"https://dentcast.org\"}}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/46-sharehub-emergence-profile-provisional-scan/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry /sharehub/share-75.html"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/46-sharehub-emergence-profile-provisional-scan/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md verbatim -> sharehub/en/share-75.html"
              ],
              "scope": "english",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/46-sharehub-emergence-profile-provisional-scan/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/46-sharehub-emergence-profile-provisional-scan/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u0627\u0633\u06a9\u0646 \u0628\u0627\u062f\u06cc', '\u0642\u0633\u0645\u062a \u067e\u0646\u062c\u0645 \u0633\u0631\u06cc \u0642\u0627\u0644\u0628\\u200c\u06af\u06cc\u0631\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a', '\u0627\u0645\u0631\u062c\u0646\u0633 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644', '\u0631\u06cc\u0648\u0631\u0633 \u0627\u0633\u06a9\u0646 \u0628\u0627\u062f\u06cc']; 4.7 []; 4.9 [['/insight/insight-112.html', '\u0642\u0627\u0644\u0628\\u200c\u06af\u06cc\u0631\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a: \u0627\u0633\u06a9\u0646 \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644'], ['/sharehub/share-48.html', '\u0628\u0639\u062f \u0627\u0632 \u06a9\u0627\u0634\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0642\u062f\u0627\u0645\u06cc\u060c \u062c\u0627\u06cc \u062e\u0627\u0644\u06cc \u062f\u0646\u062f\u0627\u0646 \u0631\u0627 \u0686\u0637\u0648\u0631 \u067e\u0631 \u06a9\u0646\u06cc\u0645\u061f'], ['/episodes/episode-125-2.html', '\u0627\u06cc\u0646\u0633\u0627\u06cc\u062a \u2014 \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a \u0641\u0648\u0631\u06cc \u0648 \u0628\u0627\u0641\u062a \u0646\u0631\u0645 (Esthetic Zone)']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'implant-prosthetic', 'after': 'insight/insight-112', 'why': 'STRONG'}, {'pathway': 'fixed-pros', 'after': 'insight/insight-88', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/46-sharehub-emergence-profile-provisional-scan/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '<a href=\"/sharehub/share-75.html\">\u0627\u0646\u062a\u0642\u0627\u0644 \u0627\u0645\u0631\u062c\u0646\u0633 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u0628\u0627 \u0627\u0633\u06a9\u0646 \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a</a>', 'dropped': '<li><a href=\"/sharehub/share-72.html\">\u062c\u0627\u06af\u0630\u0627\u0631\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0628\u0627 \u06a9\u0645\u06a9 \u0631\u0628\u0627\u062a\u061b \u0686\u0642\u062f\u0631 \u0627\u0632 \u0631\u0648\u0634\\u200c\u0647\u0627\u06cc \u0631\u0627\u06cc\u062c \u062f\u0642\u06cc\u0642\\u200c\u062a\u0631 \u0627\u0633\u062a\u061f</a></li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/46-sharehub-emergence-profile-provisional-scan/05-DES-Fidelity installed by queue_install_des.py (record 22c1740fef72c385b342a4eb854856de9c5bfbb0f8a5ee33eef27300c10ca4ce)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/46-sharehub-emergence-profile-provisional-scan/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/46-sharehub-emergence-profile-provisional-scan/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (46-sharehub-emergence-profile-provisional-scan)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 af076cc52317ca56224ca9c3d24150219b7aa6432f1ea7656bb5ff8b648ba0c3"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u0627\u0633\u06a9\u0646 \u0628\u0627\u062f\u06cc', '\u0642\u0633\u0645\u062a \u067e\u0646\u062c\u0645 \u0633\u0631\u06cc \u0642\u0627\u0644\u0628\\u200c\u06af\u06cc\u0631\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a', '\u0627\u0645\u0631\u062c\u0646\u0633 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644', '\u0631\u06cc\u0648\u0631\u0633 \u0627\u0633\u06a9\u0646 \u0628\u0627\u062f\u06cc']; 4.7 []; 4.9 [['/insight/insight-112.html', '\u0642\u0627\u0644\u0628\\u200c\u06af\u06cc\u0631\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a: \u0627\u0633\u06a9\u0646 \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644'], ['/sharehub/share-48.html', '\u0628\u0639\u062f \u0627\u0632 \u06a9\u0627\u0634\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0642\u062f\u0627\u0645\u06cc\u060c \u062c\u0627\u06cc \u062e\u0627\u0644\u06cc \u062f\u0646\u062f\u0627\u0646 \u0631\u0627 \u0686\u0637\u0648\u0631 \u067e\u0631 \u06a9\u0646\u06cc\u0645\u061f'], ['/episodes/episode-125-2.html', '\u0627\u06cc\u0646\u0633\u0627\u06cc\u062a \u2014 \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a \u0641\u0648\u0631\u06cc \u0648 \u0628\u0627\u0641\u062a \u0646\u0631\u0645 (Esthetic Zone)']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'implant-prosthetic', 'after': 'insight/insight-112', 'why': 'STRONG'}, {'pathway': 'fixed-pros', 'after': 'insight/insight-88', 'why': 'STRONG'}]"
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
      ".dentcast/des-fidelity-plans/sharehub/share-75.json",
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
      "sharehub/en/share-75.html",
      "sharehub/index.html",
      "sharehub/share-75.html",
      "sharehub/share75-fig1.webp",
      "sharehub/share75-fig2.webp",
      "sharehub/share75-fig3.webp"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/cabinet-enrichment/results.jsonl, .dentcast/des-fidelity-plans/sharehub/share-75.json, .dentcast/queue-frozen-des.json, dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_enrichment.json, dentcast_cabinet_full_catalog.json, index.html, plus/assistant-tags.json, plus/cabinet-papers.json, plus/cabinet-search.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json, sharehub/en/share-75.html, sharehub/index.html, sharehub/share-75.html, sharehub/share75-fig1.webp, sharehub/share75-fig2.webp, sharehub/share75-fig3.webp"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
