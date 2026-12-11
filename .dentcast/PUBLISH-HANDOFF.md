# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "insight/insight-127"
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
    "category": "clinical",
    "content_id": "insight/insight-127",
    "context": {
      "approvals": [
        {
          "decision": "\u0633\u0627\u062e\u062a \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a \u0642\u062f\u0627\u0645\u06cc \u0648\u0642\u062a\u06cc \u0641\u0631\u0645 \u0642\u0628\u0644\u06cc \u062f\u0646\u062f\u0627\u0646 \u062f\u0631 \u062f\u0633\u062a \u0646\u06cc\u0633\u062a",
          "evidence": [
            "queue/41-insight-anterior-provisional-crown-without-prior-form/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/41-insight-anterior-provisional-crown-without-prior-form/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 252e0023c654e778cb34d7dbaa41daf3782d8c7bfd38cbf8061e7b2df6e9d01c)",
            "queue/41-insight-anterior-provisional-crown-without-prior-form/SHA256SUMS (frozen files, sha256 cb517ff0501daf457262af3894a287cf38d478e9ee8f0393bbfaf7e34240c9e5)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0648\u0642\u062a\u06cc \u0627\u0632 \u0641\u0631\u0645 \u0642\u0628\u0644\u06cc \u062f\u0646\u062f\u0627\u0646 \u0642\u062f\u0627\u0645\u06cc \u0686\u06cc\u0632\u06cc \u062f\u0631 \u062f\u0633\u062a \u0646\u06cc\u0633\u062a\u060c \u0645\u06cc\u200c\u062a\u0648\u0627\u0646 \u0628\u0627 \u06cc\u06a9 \u0634\u0644 \u067e\u06cc\u0634\u200c\u0633\u0627\u062e\u062a\u0647 \u0648 \u0642\u0627\u0644\u0628 \u067e\u0648\u062a\u06cc \u0641\u0631\u0645 \u0628\u06cc\u0631\u0648\u0646\u06cc \u0631\u0627 \u0633\u0627\u062e\u062a \u0648 \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a \u06a9\u0627\u0645\u067e\u0648\u0632\u06cc\u062a\u06cc \u0631\u0627 \u0647\u0645\u0627\u0646 \u062c\u0644\u0633\u0647 \u062a\u062d\u0648\u06cc\u0644 \u062f\u0627\u062f.",
          "evidence": [
            "queue/41-insight-anterior-provisional-crown-without-prior-form/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/41-insight-anterior-provisional-crown-without-prior-form/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 252e0023c654e778cb34d7dbaa41daf3782d8c7bfd38cbf8061e7b2df6e9d01c)",
            "queue/41-insight-anterior-provisional-crown-without-prior-form/SHA256SUMS (frozen files, sha256 cb517ff0501daf457262af3894a287cf38d478e9ee8f0393bbfaf7e34240c9e5)"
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
            "queue/41-insight-anterior-provisional-crown-without-prior-form/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 252e0023c654e778cb34d7dbaa41daf3782d8c7bfd38cbf8061e7b2df6e9d01c)",
            "queue/41-insight-anterior-provisional-crown-without-prior-form/SHA256SUMS (frozen files, sha256 cb517ff0501daf457262af3894a287cf38d478e9ee8f0393bbfaf7e34240c9e5)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/41-insight-anterior-provisional-crown-without-prior-form",
          "receipt_sha256": "eb9b9843bbadcd5945eac2b0d88e7b1b27ac0f6d416545c039d36066fb47012e",
          "sha256sums": "cb517ff0501daf457262af3894a287cf38d478e9ee8f0393bbfaf7e34240c9e5",
          "status_sha256": "252e0023c654e778cb34d7dbaa41daf3782d8c7bfd38cbf8061e7b2df6e9d01c"
        },
        {
          "evidence": [
            "queue/41-insight-anterior-provisional-crown-without-prior-form/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 252e0023c654e778cb34d7dbaa41daf3782d8c7bfd38cbf8061e7b2df6e9d01c)",
            "queue/41-insight-anterior-provisional-crown-without-prior-form/SHA256SUMS (frozen files, sha256 cb517ff0501daf457262af3894a287cf38d478e9ee8f0393bbfaf7e34240c9e5)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/41-insight-anterior-provisional-crown-without-prior-form/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/41-insight-anterior-provisional-crown-without-prior-form/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md (frozen)"
            ],
            "path": "insight/en/insight-127.html",
            "status": "ready"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt eb9b9843bbadcd5945eac2b0d88e7b1b27ac0f6d416545c039d36066fb47012e)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/41-insight-anterior-provisional-crown-without-prior-form/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 252e0023c654e778cb34d7dbaa41daf3782d8c7bfd38cbf8061e7b2df6e9d01c)",
                "queue/41-insight-anterior-provisional-crown-without-prior-form/SHA256SUMS (frozen files, sha256 cb517ff0501daf457262af3894a287cf38d478e9ee8f0393bbfaf7e34240c9e5)",
                "mechanical defaults: {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/41-insight-anterior-provisional-crown-without-prior-form/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry None"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/41-insight-anterior-provisional-crown-without-prior-form/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md verbatim -> insight/en/insight-127.html"
              ],
              "scope": "english",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/41-insight-anterior-provisional-crown-without-prior-form/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/41-insight-anterior-provisional-crown-without-prior-form/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u067e\u0633\u062a \u0648 \u06a9\u0648\u0631']; 4.7 []; 4.9 [['/dentcast-plus/video-8.html', '\u0646\u06a9\u062a\u0647\\u200c\u0647\u0627\u06cc \u0633\u0627\u062e\u062a \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a'], ['/insight/insight-81.html', '\u0631\u0648\u06a9\u0634 \u0642\u062f\u06cc\u0645\u06cc \u0628\u06cc\u0645\u0627\u0631 \u0628\u0647\\u200c\u0639\u0646\u0648\u0627\u0646 \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a'], ['/insight/insight-88.html', '\u0627\u0633\u06a9\u0646 \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a \u0631\u0648\u06cc \u067e\u0633\u062a\\u200c\u0647\u0627\u06cc \u0633\u0645\u0627\u0646\\u200c\u0646\u0634\u062f\u0647']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'fixed-pros', 'after': 'insight/insight-21', 'why': 'STRONG'}, {'pathway': 'treatment-planning', 'after': 'chairside/chairside-72', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/41-insight-anterior-provisional-crown-without-prior-form/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '\u06cc\u06a9 \u0646\u06a9\u062a\u0647\u0654 \u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/insight/insight-127.html\">\u0633\u0627\u062e\u062a \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a \u0642\u062f\u0627\u0645\u06cc \u0648\u0642\u062a\u06cc \u0641\u0631\u0645 \u0642\u0628\u0644\u06cc \u062f\u0646\u062f\u0627\u0646 \u062f\u0631 \u062f\u0633\u062a \u0646\u06cc\u0633\u062a</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f', 'dropped': '<li><a href=\"/sharehub/share-69.html\">\u0641\u0627\u06cc\u0628\u0631 \u067e\u0644\u06cc\\u200c\u0627\u062a\u06cc\u0644\u0646 \u0631\u06cc\u0628\u0627\u0646\u062f (Ribbond) \u0632\u06cc\u0631 \u062a\u0631\u0645\u06cc\u0645 \u06a9\u0627\u0645\u067e\u0648\u0632\u06cc\u062a\u061b \u0634\u0648\u0627\u0647\u062f \u0639\u0644\u0645\u06cc \u0686\u0647 \u0645\u06cc\\u200c\u06af\u0648\u06cc\u0646\u062f\u061f</a></li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/41-insight-anterior-provisional-crown-without-prior-form/05-DES-Fidelity installed by queue_install_des.py (record 62bf583f1b0c5de9d62a2cfdab20c49cb49c0f36e69a89b9e56e729a5731cdc2)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/41-insight-anterior-provisional-crown-without-prior-form/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/41-insight-anterior-provisional-crown-without-prior-form/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (41-insight-anterior-provisional-crown-without-prior-form)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 68812165076aa50899235427a13369c90416a210680f40fcad9224a91c588194"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u067e\u0633\u062a \u0648 \u06a9\u0648\u0631']; 4.7 []; 4.9 [['/dentcast-plus/video-8.html', '\u0646\u06a9\u062a\u0647\\u200c\u0647\u0627\u06cc \u0633\u0627\u062e\u062a \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a'], ['/insight/insight-81.html', '\u0631\u0648\u06a9\u0634 \u0642\u062f\u06cc\u0645\u06cc \u0628\u06cc\u0645\u0627\u0631 \u0628\u0647\\u200c\u0639\u0646\u0648\u0627\u0646 \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a'], ['/insight/insight-88.html', '\u0627\u0633\u06a9\u0646 \u0631\u0648\u06a9\u0634 \u0645\u0648\u0642\u062a \u0631\u0648\u06cc \u067e\u0633\u062a\\u200c\u0647\u0627\u06cc \u0633\u0645\u0627\u0646\\u200c\u0646\u0634\u062f\u0647']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'fixed-pros', 'after': 'insight/insight-21', 'why': 'STRONG'}, {'pathway': 'treatment-planning', 'after': 'chairside/chairside-72', 'why': 'STRONG'}]"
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
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "index.html",
      "insight/en/insight-127.html",
      "insight/index.html",
      "insight/insight-127.html",
      "insight/insight127-1.webp",
      "insight/insight127-2.webp",
      "plus/assistant-tags.json",
      "plus/cabinet-bridge.json",
      "plus/cabinet-papers.json",
      "plus/cabinet-search.json",
      "plus/content-index.json",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/queue-frozen-des.json, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, insight/en/insight-127.html, insight/index.html, insight/insight-127.html, insight/insight127-1.webp, insight/insight127-2.webp, plus/assistant-tags.json, plus/cabinet-bridge.json, plus/cabinet-papers.json, plus/cabinet-search.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
