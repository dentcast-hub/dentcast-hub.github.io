# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-66"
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
    "content_id": "chairside/chairside-66",
    "context": {
      "approvals": [
        {
          "decision": "\u067e\u0627\u0631\u0633\u06cc\u0644 \u0631\u0648\u06cc \u062f\u0648 \u062f\u0646\u062f\u0627\u0646 \u0628\u0627\u0642\u06cc\u200c\u0645\u0627\u0646\u062f\u0647 \u062f\u0631 \u06cc\u06a9 \u0633\u0645\u062a: \u0646\u06af\u0647 \u062f\u0627\u0634\u062a\u0646 \u06cc\u0627 \u06a9\u0634\u06cc\u062f\u0646\u061f",
          "evidence": [
            "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 32d13e49d2148d82d046f4678ebb9469f8303d661ff35ca8a39048c48107cdee)",
            "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/SHA256SUMS (frozen files, sha256 37e9cdc4fefb0f3e15dc25ac2285967f2bb5e445b97a934bc972ca88b6500f7e)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u067e\u0627\u0631\u0633\u06cc\u0644 \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646 \u06cc\u06a9 \u0628\u06cc\u0645\u0627\u0631 \u0633\u0627\u0644\u0645\u0646\u062f \u062d\u0627\u0644\u0627 \u0641\u0642\u0637 \u0631\u0648\u06cc \u06a9\u0627\u0646\u06cc\u0646 \u0648 \u067e\u0631\u0645\u0648\u0644\u0631 \u06cc\u06a9 \u0633\u0645\u062a \u062a\u06a9\u06cc\u0647 \u062f\u0627\u0631\u062f \u0648 \u062d\u0648\u0644 \u0627\u06cc\u0646 \u062f\u0648 \u062f\u0646\u062f\u0627\u0646 \u0645\u06cc\u200c\u0686\u0631\u062e\u062f. \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627 \u0631\u0627 \u0646\u06af\u0647 \u062f\u0627\u0631\u06cc\u0645 \u06cc\u0627 \u0628\u06a9\u0634\u06cc\u0645\u060c \u0648 \u0633\u0646 \u0628\u06cc\u0645\u0627\u0631 \u062f\u0631 \u0627\u06cc\u0646 \u062a\u0635\u0645\u06cc\u0645 \u0686\u0647 \u0646\u0642\u0634\u06cc \u062f\u0627\u0631\u062f\u061f",
          "evidence": [
            "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 32d13e49d2148d82d046f4678ebb9469f8303d661ff35ca8a39048c48107cdee)",
            "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/SHA256SUMS (frozen files, sha256 37e9cdc4fefb0f3e15dc25ac2285967f2bb5e445b97a934bc972ca88b6500f7e)"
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
            "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 32d13e49d2148d82d046f4678ebb9469f8303d661ff35ca8a39048c48107cdee)",
            "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/SHA256SUMS (frozen files, sha256 37e9cdc4fefb0f3e15dc25ac2285967f2bb5e445b97a934bc972ca88b6500f7e)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract",
          "receipt_sha256": "cd7a3126a37bd0ef70ed34ce3349a553d3297fd0397fb81fa95abe7ff52feb95",
          "sha256sums": "37e9cdc4fefb0f3e15dc25ac2285967f2bb5e445b97a934bc972ca88b6500f7e",
          "status_sha256": "32d13e49d2148d82d046f4678ebb9469f8303d661ff35ca8a39048c48107cdee"
        },
        {
          "evidence": [
            "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 32d13e49d2148d82d046f4678ebb9469f8303d661ff35ca8a39048c48107cdee)",
            "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/SHA256SUMS (frozen files, sha256 37e9cdc4fefb0f3e15dc25ac2285967f2bb5e445b97a934bc972ca88b6500f7e)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md (frozen)"
            ],
            "path": "chairside/en/chairside-66.html",
            "status": "ready"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt cd7a3126a37bd0ef70ed34ce3349a553d3297fd0397fb81fa95abe7ff52feb95)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 32d13e49d2148d82d046f4678ebb9469f8303d661ff35ca8a39048c48107cdee)",
                "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/SHA256SUMS (frozen files, sha256 37e9cdc4fefb0f3e15dc25ac2285967f2bb5e445b97a934bc972ca88b6500f7e)",
                "mechanical defaults: {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry None"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md verbatim -> chairside/en/chairside-66.html"
              ],
              "scope": "english",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u0627\u0648\u0631\u062f\u0646\u0686\u0631']; 4.7 []; 4.9 [['/sharehub/share-50.html', '\u0627\u0648\u0631\u062f\u0646\u0686\u0631 \u062f\u0646\u062f\u0627\u0646\u06cc \u0648 \u062e\u0637\u0631 \u067e\u0648\u0633\u06cc\u062f\u06af\u06cc \u0631\u06cc\u0634\u0647'], ['/episodes/episode-147-6.html', '\u0635\u0641\u0631 \u062a\u0627 \u0635\u062f \u0627\u0648\u0631\u062f\u0646\u0686\u0631\u0647\u0627'], ['/episodes/episode-151.html', '\u06a9\u0634\u06cc\u062f\u0646 \u06cc\u0627 \u0646\u06af\u0647\u062f\u0627\u0631\u06cc \u062f\u0646\u062f\u0627\u0646']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'treatment-planning', 'after': 'insight/insight-58', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/chairside/chairside-66.html\">\u067e\u0627\u0631\u0633\u06cc\u0644 \u0631\u0648\u06cc \u062f\u0648 \u062f\u0646\u062f\u0627\u0646 \u0628\u0627\u0642\u06cc\\u200c\u0645\u0627\u0646\u062f\u0647 \u062f\u0631 \u06cc\u06a9 \u0633\u0645\u062a: \u0646\u06af\u0647 \u062f\u0627\u0634\u062a\u0646 \u06cc\u0627 \u06a9\u0634\u06cc\u062f\u0646\u061f</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f.', 'dropped': '<li><a href=\"/chairside/chairside-61.html\">\u0628\u06cc\u0645\u0627\u0631\u06cc \u06a9\u0647 \u0641\u0642\u0637 \u0645\u0648\u0642\u0639 \u0635\u062d\u0628\u062a \u06a9\u0631\u062f\u0646 \u0641\u06a9\u0634 \u0631\u0648\u06cc \u0647\u0645 \u0642\u0641\u0644 \u0645\u06cc\\u200c\u0634\u062f</a></li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/05-DES-Fidelity installed by queue_install_des.py (record 22ee33d3086eaf477eaebb5c36f94a783840c09155b6d22e3ee0285d15117c05)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/35-chairside-unilateral-partial-two-abutments-keep-or-extract/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (35-chairside-unilateral-partial-two-abutments-keep-or-extract)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 9c96f60fd156cc9bd4a4aa32cfd892f683ab3e42578fddfb99d95248bd0c7027"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u0627\u0648\u0631\u062f\u0646\u0686\u0631']; 4.7 []; 4.9 [['/sharehub/share-50.html', '\u0627\u0648\u0631\u062f\u0646\u0686\u0631 \u062f\u0646\u062f\u0627\u0646\u06cc \u0648 \u062e\u0637\u0631 \u067e\u0648\u0633\u06cc\u062f\u06af\u06cc \u0631\u06cc\u0634\u0647'], ['/episodes/episode-147-6.html', '\u0635\u0641\u0631 \u062a\u0627 \u0635\u062f \u0627\u0648\u0631\u062f\u0646\u0686\u0631\u0647\u0627'], ['/episodes/episode-151.html', '\u06a9\u0634\u06cc\u062f\u0646 \u06cc\u0627 \u0646\u06af\u0647\u062f\u0627\u0631\u06cc \u062f\u0646\u062f\u0627\u0646']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'treatment-planning', 'after': 'insight/insight-58', 'why': 'STRONG'}]"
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
      "chairside/chairside-66.html",
      "chairside/cs66-1.webp",
      "chairside/en/chairside-66.html",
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
    "note": "Index-only refresh after staging delivery paths: .dentcast/queue-frozen-des.json, chairside/chairside-66.html, chairside/cs66-1.webp, chairside/en/chairside-66.html, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/assistant-tags.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
