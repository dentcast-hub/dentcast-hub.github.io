# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-72"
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
    "content_id": "chairside/chairside-72",
    "context": {
      "approvals": [
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0627 \u0628\u0631\u06cc\u062c \u0642\u062f\u0627\u0645\u06cc \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646\u061b \u062a\u0635\u0645\u06cc\u0645 \u0628\u0631\u0627\u06cc \u0633\u0627\u062e\u062a \u0645\u062c\u062f\u062f",
          "evidence": [
            "queue/49-chairside-mandibular-anterior-bridge-remake/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/49-chairside-mandibular-anterior-bridge-remake/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 91bfb786835b13b7ceb1543e9379dc27ca1eb565715c021cc01a53d32397c927)",
            "queue/49-chairside-mandibular-anterior-bridge-remake/SHA256SUMS (frozen files, sha256 744446cb2360007077321b5f567eefca816f6df8fcd15a6030d3e9e1394bb3ba)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0631\u0627\u06cc \u0633\u0627\u062e\u062a \u0645\u062c\u062f\u062f \u0628\u0631\u06cc\u062c \u0642\u062f\u0627\u0645\u06cc \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646 \u0628\u0631\u06af\u0634\u062a\u0647 \u0648 \u0634\u06a9\u0627\u06cc\u062a \u0627\u0635\u0644\u06cc\u200c\u0627\u0634 \u0632\u06cc\u0628\u0627\u06cc\u06cc \u0627\u0633\u062a. \u062f\u0631 \u0645\u0639\u0627\u06cc\u0646\u0647\u060c \u0641\u0631\u0645 \u062d\u062c\u06cc\u0645 \u0644\u0628\u0647\u200c\u06cc \u0627\u0646\u0633\u06cc\u0632\u0627\u0644 \u0631\u0648\u06a9\u0634\u200c\u0647\u0627\u06cc \u067e\u0627\u06cc\u0647 \u0633\u0624\u0627\u0644\u06cc \u062f\u0631\u0628\u0627\u0631\u0647\u200c\u06cc \u0627\u0631\u062a\u0641\u0627\u0639 \u062e\u0648\u062f \u06a9\u0648\u0631\u0647\u0627 \u067e\u06cc\u0634 \u0645\u06cc\u200c\u06a9\u0634\u062f.",
          "evidence": [
            "queue/49-chairside-mandibular-anterior-bridge-remake/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/49-chairside-mandibular-anterior-bridge-remake/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 91bfb786835b13b7ceb1543e9379dc27ca1eb565715c021cc01a53d32397c927)",
            "queue/49-chairside-mandibular-anterior-bridge-remake/SHA256SUMS (frozen files, sha256 744446cb2360007077321b5f567eefca816f6df8fcd15a6030d3e9e1394bb3ba)"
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
            "queue/49-chairside-mandibular-anterior-bridge-remake/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 91bfb786835b13b7ceb1543e9379dc27ca1eb565715c021cc01a53d32397c927)",
            "queue/49-chairside-mandibular-anterior-bridge-remake/SHA256SUMS (frozen files, sha256 744446cb2360007077321b5f567eefca816f6df8fcd15a6030d3e9e1394bb3ba)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/49-chairside-mandibular-anterior-bridge-remake",
          "receipt_sha256": "d5fbaa99cec9815c992ef857d38c5ace17521eb61b5bd84a4ca278ea2f21d31c",
          "sha256sums": "744446cb2360007077321b5f567eefca816f6df8fcd15a6030d3e9e1394bb3ba",
          "status_sha256": "91bfb786835b13b7ceb1543e9379dc27ca1eb565715c021cc01a53d32397c927"
        },
        {
          "evidence": [
            "queue/49-chairside-mandibular-anterior-bridge-remake/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 91bfb786835b13b7ceb1543e9379dc27ca1eb565715c021cc01a53d32397c927)",
            "queue/49-chairside-mandibular-anterior-bridge-remake/SHA256SUMS (frozen files, sha256 744446cb2360007077321b5f567eefca816f6df8fcd15a6030d3e9e1394bb3ba)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/49-chairside-mandibular-anterior-bridge-remake/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/49-chairside-mandibular-anterior-bridge-remake/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md (frozen)"
            ],
            "path": "chairside/en/chairside-72.html",
            "status": "ready"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt d5fbaa99cec9815c992ef857d38c5ace17521eb61b5bd84a4ca278ea2f21d31c)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/49-chairside-mandibular-anterior-bridge-remake/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 91bfb786835b13b7ceb1543e9379dc27ca1eb565715c021cc01a53d32397c927)",
                "queue/49-chairside-mandibular-anterior-bridge-remake/SHA256SUMS (frozen files, sha256 744446cb2360007077321b5f567eefca816f6df8fcd15a6030d3e9e1394bb3ba)",
                "mechanical defaults: {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/49-chairside-mandibular-anterior-bridge-remake/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry None"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/49-chairside-mandibular-anterior-bridge-remake/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md verbatim -> chairside/en/chairside-72.html"
              ],
              "scope": "english",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/49-chairside-mandibular-anterior-bridge-remake/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/49-chairside-mandibular-anterior-bridge-remake/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u067e\u0633\u062a \u0648 \u06a9\u0648\u0631']; 4.7 []; 4.9 [['/chairside/chairside-34.html', '\u0634\u06a9\u0627\u06cc\u062a \u0627\u0635\u0644\u06cc \u0628\u06cc\u0645\u0627\u0631 \u0648 \u062a\u0639\u0648\u06cc\u0636 \u0628\u0631\u06cc\u062c'], ['/insight/insight-66.html', '\u06a9\u0644\u06cc\u0631\u0646\u0633 \u062f\u0631 \u0633\u0627\u062e\u062a \u06a9\u0648\u0631 \u0642\u062f\u0627\u0645\u06cc'], ['/insight/insight-81.html', '\u0631\u0648\u06a9\u0634 \u0642\u062f\u06cc\u0645\u06cc \u0628\u0647\\u200c\u062c\u0627\u06cc \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'fixed-pros', 'after': 'chairside/chairside-63', 'why': 'STRONG'}, {'pathway': 'treatment-planning', 'after': 'chairside/chairside-34', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/49-chairside-mandibular-anterior-bridge-remake/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/chairside/chairside-72.html\">\u0628\u06cc\u0645\u0627\u0631 \u0628\u0627 \u0628\u0631\u06cc\u062c \u0642\u062f\u0627\u0645\u06cc \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646\u061b \u062a\u0635\u0645\u06cc\u0645 \u0628\u0631\u0627\u06cc \u0633\u0627\u062e\u062a \u0645\u062c\u062f\u062f</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f.', 'dropped': '<li>\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/chairside/chairside-67.html\">\u062c\u0631\u0627\u062d\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c \u062f\u0631 \u0645\u062c\u0627\u0648\u0631\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f.</li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/49-chairside-mandibular-anterior-bridge-remake/05-DES-Fidelity installed by queue_install_des.py (record dfc8d7babfabdb91f9757a1241d1059243325e0de5316726b474f9438714f1f3)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/49-chairside-mandibular-anterior-bridge-remake/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/49-chairside-mandibular-anterior-bridge-remake/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (49-chairside-mandibular-anterior-bridge-remake)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 eca879f32a1234b1e784ea3a7aa41c5727d03b144a467d51021f87c22ad94fbd"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u067e\u0633\u062a \u0648 \u06a9\u0648\u0631']; 4.7 []; 4.9 [['/chairside/chairside-34.html', '\u0634\u06a9\u0627\u06cc\u062a \u0627\u0635\u0644\u06cc \u0628\u06cc\u0645\u0627\u0631 \u0648 \u062a\u0639\u0648\u06cc\u0636 \u0628\u0631\u06cc\u062c'], ['/insight/insight-66.html', '\u06a9\u0644\u06cc\u0631\u0646\u0633 \u062f\u0631 \u0633\u0627\u062e\u062a \u06a9\u0648\u0631 \u0642\u062f\u0627\u0645\u06cc'], ['/insight/insight-81.html', '\u0631\u0648\u06a9\u0634 \u0642\u062f\u06cc\u0645\u06cc \u0628\u0647\\u200c\u062c\u0627\u06cc \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'fixed-pros', 'after': 'chairside/chairside-63', 'why': 'STRONG'}, {'pathway': 'treatment-planning', 'after': 'chairside/chairside-34', 'why': 'STRONG'}]"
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
      "chairside/chairside-72.html",
      "chairside/cs72-1.webp",
      "chairside/cs72-2.webp",
      "chairside/cs72-3.webp",
      "chairside/en/chairside-72.html",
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
    "note": "Index-only refresh after staging delivery paths: .dentcast/queue-frozen-des.json, chairside/chairside-72.html, chairside/cs72-1.webp, chairside/cs72-2.webp, chairside/cs72-3.webp, chairside/en/chairside-72.html, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/assistant-tags.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
