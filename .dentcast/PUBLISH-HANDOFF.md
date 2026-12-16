# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-76"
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
    "content_id": "sharehub/share-76",
    "context": {
      "approvals": [
        {
          "decision": "\u0627\u0633\u067e\u0644\u06cc\u0646\u062a \u06a9\u0631\u062f\u0646 \u0631\u0648\u06a9\u0634\u200c\u0647\u0627\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0645\u062c\u0627\u0648\u0631\u061b \u0686\u0647 \u0632\u0645\u0627\u0646\u06cc \u0628\u0647 \u0646\u0641\u0639 \u0645\u0627\u0633\u062a\u061f",
          "evidence": [
            "queue/47-sharehub-adjacent-implant-crown-splinting/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/47-sharehub-adjacent-implant-crown-splinting/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 15ea4296a3ad6a2cd8ef109c455897e8ca42c810a579c33056c9ff70baa2dcf5)",
            "queue/47-sharehub-adjacent-implant-crown-splinting/SHA256SUMS (frozen files, sha256 2b14de7c38b7be44327a98337bdde2415c775ce39807a09cb0206ed22e16afc0)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0631\u0648\u06a9\u0634\u200c\u0647\u0627\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0645\u062c\u0627\u0648\u0631 \u0631\u0627 \u0628\u0647 \u0647\u0645 \u0627\u0633\u067e\u0644\u06cc\u0646\u062a \u06a9\u0646\u06cc\u0645 \u06cc\u0627 \u062c\u062f\u0627 \u0628\u0633\u0627\u0632\u06cc\u0645\u061f \u0634\u0648\u0627\u0647\u062f \u062f\u0631\u0628\u0627\u0631\u0647\u200c\u06cc \u0634\u0644 \u0634\u062f\u0646 \u067e\u06cc\u0686\u060c \u0627\u0633\u062a\u062e\u0648\u0627\u0646 \u0645\u0627\u0631\u0698\u06cc\u0646\u0627\u0644 \u0648 \u0639\u0648\u0627\u0631\u0636 \u0628\u06cc\u0648\u0644\u0648\u0698\u06cc\u06a9\u060c \u0648 \u0646\u06a9\u062a\u0647\u200c\u0627\u06cc \u062f\u0631\u0628\u0627\u0631\u0647\u200c\u06cc \u062e\u0627\u0631\u062c \u06a9\u0631\u062f\u0646 \u067e\u0631\u0648\u062a\u0632 \u0633\u0645\u0627\u0646\u200c\u0634\u062f\u0647.",
          "evidence": [
            "queue/47-sharehub-adjacent-implant-crown-splinting/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/47-sharehub-adjacent-implant-crown-splinting/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 15ea4296a3ad6a2cd8ef109c455897e8ca42c810a579c33056c9ff70baa2dcf5)",
            "queue/47-sharehub-adjacent-implant-crown-splinting/SHA256SUMS (frozen files, sha256 2b14de7c38b7be44327a98337bdde2415c775ce39807a09cb0206ed22e16afc0)"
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
            "queue/47-sharehub-adjacent-implant-crown-splinting/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 15ea4296a3ad6a2cd8ef109c455897e8ca42c810a579c33056c9ff70baa2dcf5)",
            "queue/47-sharehub-adjacent-implant-crown-splinting/SHA256SUMS (frozen files, sha256 2b14de7c38b7be44327a98337bdde2415c775ce39807a09cb0206ed22e16afc0)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/47-sharehub-adjacent-implant-crown-splinting",
          "receipt_sha256": "6d886aa803ad9bef20a05370f30f8f8064c63f67dffa720ebad417f7c47929c9",
          "sha256sums": "2b14de7c38b7be44327a98337bdde2415c775ce39807a09cb0206ed22e16afc0",
          "status_sha256": "15ea4296a3ad6a2cd8ef109c455897e8ca42c810a579c33056c9ff70baa2dcf5"
        },
        {
          "evidence": [
            "queue/47-sharehub-adjacent-implant-crown-splinting/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 15ea4296a3ad6a2cd8ef109c455897e8ca42c810a579c33056c9ff70baa2dcf5)",
            "queue/47-sharehub-adjacent-implant-crown-splinting/SHA256SUMS (frozen files, sha256 2b14de7c38b7be44327a98337bdde2415c775ce39807a09cb0206ed22e16afc0)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/47-sharehub-adjacent-implant-crown-splinting/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/47-sharehub-adjacent-implant-crown-splinting/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md (frozen)"
            ],
            "path": "sharehub/en/share-76.html",
            "status": "ready"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt 6d886aa803ad9bef20a05370f30f8f8064c63f67dffa720ebad417f7c47929c9)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/47-sharehub-adjacent-implant-crown-splinting/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 15ea4296a3ad6a2cd8ef109c455897e8ca42c810a579c33056c9ff70baa2dcf5)",
                "queue/47-sharehub-adjacent-implant-crown-splinting/SHA256SUMS (frozen files, sha256 2b14de7c38b7be44327a98337bdde2415c775ce39807a09cb0206ed22e16afc0)",
                "mechanical defaults: {\"field\": \"catalog\", \"rule\": \"04-\u0645\u0646\u0628\u0639/\u0645\u0646\u0627\u0628\u0639.md holds no frozen catalog entry\", \"value\": [{\"skip\": \"catalog Part 2 fields are not frozen in the item; nothing is written to the catalog (a follow-up for the founder, never a publish-day guess)\"}]}; {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}; {\"field\": \"landing_credit\", \"rule\": \"no \u00ab\u0641\u0647\u0631\u0633\u062a \u0645\u0631\u0648\u0631 \u0645\u0646\u0627\u0628\u0639\u00bb line in 07: the landing row credits the founder\", \"value\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\"}; {\"field\": \"author\", \"rule\": \"the author/source of the latest sharehub brain entry\", \"value\": {\"name\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\", \"source\": \"https://dentcast.org\"}}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/47-sharehub-adjacent-implant-crown-splinting/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry /sharehub/share-76.html"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/47-sharehub-adjacent-implant-crown-splinting/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md verbatim -> sharehub/en/share-76.html"
              ],
              "scope": "english",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/47-sharehub-adjacent-implant-crown-splinting/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/47-sharehub-adjacent-implant-crown-splinting/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u067e\u0631\u06cc\\u200c\u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u06cc\u062a', '\u0628\u0631\u0627\u06a9\u0633\u06cc\u0633\u0645']; 4.7 []; 4.9 [['/sharehub/share-28.html', '\u0627\u0633\u067e\u0644\u06cc\u0646\u062a \u06cc\u0627 \u0631\u0648\u06a9\u0634 \u062c\u062f\u0627 \u0631\u0648\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\\u200c\u0647\u0627\u06cc \u0645\u062c\u0627\u0648\u0631'], ['/insight/insight-16.html', '\u0645\u0631\u0627\u0642\u0628\u062a \u0628\u06cc\u0648\u0644\u0648\u0698\u06cc\u06a9 \u062f\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\\u200c\u0647\u0627\u06cc \u0627\u0633\u067e\u0644\u06cc\u0646\u062a\\u200c\u0634\u062f\u0647'], ['/sharehub/share-45.html', '\u0627\u062e\u062a\u0644\u0627\u0641 \u0627\u0631\u062a\u0641\u0627\u0639 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\\u200c\u0647\u0627\u06cc \u0645\u062c\u0627\u0648\u0631 \u0648 \u0627\u0633\u067e\u0644\u06cc\u0646\u062a']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'fixed-pros', 'after': 'insight/insight-116', 'why': 'STRONG'}, {'pathway': 'implant-prosthetic', 'after': 'sharehub/share-28', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/47-sharehub-adjacent-implant-crown-splinting/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '<a href=\"/sharehub/share-76.html\">\u0627\u0633\u067e\u0644\u06cc\u0646\u062a \u06a9\u0631\u062f\u0646 \u0631\u0648\u06a9\u0634\\u200c\u0647\u0627\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0645\u062c\u0627\u0648\u0631\u061b \u0686\u0647 \u0632\u0645\u0627\u0646\u06cc \u0628\u0647 \u0646\u0641\u0639 \u0645\u0627\u0633\u062a\u061f</a>', 'dropped': '<li><a href=\"/sharehub/share-74.html\">\u0627\u0648\u0631\u062f\u0646\u0686\u0631 \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644: \u0622\u06cc\u0627 \u0648\u0627\u0642\u0639\u0627\u064b \u062a\u062c\u0631\u0628\u0647\\u200c\u06cc \u0628\u0647\u062a\u0631\u06cc \u0628\u0631\u0627\u06cc \u0628\u06cc\u0645\u0627\u0631 \u0645\u06cc\\u200c\u0633\u0627\u0632\u0647\u061f</a></li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/47-sharehub-adjacent-implant-crown-splinting/05-DES-Fidelity installed by queue_install_des.py (record ddfd57d0245882609b95cb268599422a26baa3f03fc05fbe7f5102bfc4220c89)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/47-sharehub-adjacent-implant-crown-splinting/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/47-sharehub-adjacent-implant-crown-splinting/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (47-sharehub-adjacent-implant-crown-splinting)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 b5384e98b9b7fb64c41b5d62a4c04449a06bf13413dddd6ef2d2d81f677f16f8"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u067e\u0631\u06cc\\u200c\u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u06cc\u062a', '\u0628\u0631\u0627\u06a9\u0633\u06cc\u0633\u0645']; 4.7 []; 4.9 [['/sharehub/share-28.html', '\u0627\u0633\u067e\u0644\u06cc\u0646\u062a \u06cc\u0627 \u0631\u0648\u06a9\u0634 \u062c\u062f\u0627 \u0631\u0648\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\\u200c\u0647\u0627\u06cc \u0645\u062c\u0627\u0648\u0631'], ['/insight/insight-16.html', '\u0645\u0631\u0627\u0642\u0628\u062a \u0628\u06cc\u0648\u0644\u0648\u0698\u06cc\u06a9 \u062f\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\\u200c\u0647\u0627\u06cc \u0627\u0633\u067e\u0644\u06cc\u0646\u062a\\u200c\u0634\u062f\u0647'], ['/sharehub/share-45.html', '\u0627\u062e\u062a\u0644\u0627\u0641 \u0627\u0631\u062a\u0641\u0627\u0639 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\\u200c\u0647\u0627\u06cc \u0645\u062c\u0627\u0648\u0631 \u0648 \u0627\u0633\u067e\u0644\u06cc\u0646\u062a']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'fixed-pros', 'after': 'insight/insight-116', 'why': 'STRONG'}, {'pathway': 'implant-prosthetic', 'after': 'sharehub/share-28', 'why': 'STRONG'}]"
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
      ".dentcast/des-fidelity-plans/sharehub/share-76.json",
      ".dentcast/queue-frozen-des.json",
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "dentcast_cabinet_full_catalog.json",
      "index.html",
      "plus/assistant-tags.json",
      "plus/content-index.json",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json",
      "sharehub/en/share-76.html",
      "sharehub/index.html",
      "sharehub/share-76.html"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/des-fidelity-plans/sharehub/share-76.json, .dentcast/queue-frozen-des.json, dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_full_catalog.json, index.html, plus/assistant-tags.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json, sharehub/en/share-76.html, sharehub/index.html, sharehub/share-76.html"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
