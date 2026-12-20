# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-80"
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
    "content_id": "sharehub/share-80",
    "context": {
      "approvals": [
        {
          "decision": "\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06a9\u062c \u0648 \u0645\u0627\u0644\u062a\u06cc \u06cc\u0648\u0646\u06cc\u062a \u0632\u0627\u0648\u06cc\u0647\u200c\u062f\u0627\u0631: \u0646\u06cc\u0631\u0648 \u06a9\u062c\u0627 \u0645\u06cc\u200c\u0631\u0648\u062f\u061f",
          "evidence": [
            "queue/58-sharehub-tilted-implant-angled-multiunit/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/58-sharehub-tilted-implant-angled-multiunit/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2817fda87450b3274b0f540d7bb3d9c5cc55bce177f5b1335c6006677c8aebfd)",
            "queue/58-sharehub-tilted-implant-angled-multiunit/SHA256SUMS (frozen files, sha256 cba582080fc4fa1ef023915fdaa6373768a13f8f2605269798b6d5bb264f9617)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0648\u0642\u062a\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06a9\u062c \u06af\u0630\u0627\u0634\u062a\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f \u0648 \u0627\u0628\u0627\u062a\u0645\u0646\u062a \u0645\u0627\u0644\u062a\u06cc \u06cc\u0648\u0646\u06cc\u062a \u0632\u0627\u0648\u06cc\u0647\u200c\u062f\u0627\u0631 \u0645\u0633\u06cc\u0631 \u067e\u0631\u0648\u062a\u0632 \u0631\u0627 \u0627\u0635\u0644\u0627\u062d \u0645\u06cc\u200c\u06a9\u0646\u062f\u060c \u0628\u0627\u0631 \u062e\u0627\u0631\u062c \u0627\u0632 \u0645\u062d\u0648\u0631 \u0628\u0647 \u0627\u0633\u062a\u062e\u0648\u0627\u0646 \u0622\u0633\u06cc\u0628 \u0645\u06cc\u200c\u0632\u0646\u062f \u06cc\u0627 \u0628\u0647 \u067e\u06cc\u0686 \u0648 \u0627\u062c\u0632\u0627\u06cc \u067e\u0631\u0648\u062a\u0632\u061f \u0634\u0648\u0627\u0647\u062f \u062f\u0631\u0628\u0627\u0631\u0647\u200c\u06cc \u0632\u0627\u0648\u06cc\u0647\u060c \u0627\u0633\u067e\u0644\u06cc\u0646\u062a \u0648 \u0637\u0648\u0644 \u06a9\u0627\u0646\u062a\u06cc\u200c\u0644\u0648\u0631.",
          "evidence": [
            "queue/58-sharehub-tilted-implant-angled-multiunit/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/58-sharehub-tilted-implant-angled-multiunit/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2817fda87450b3274b0f540d7bb3d9c5cc55bce177f5b1335c6006677c8aebfd)",
            "queue/58-sharehub-tilted-implant-angled-multiunit/SHA256SUMS (frozen files, sha256 cba582080fc4fa1ef023915fdaa6373768a13f8f2605269798b6d5bb264f9617)"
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
            "queue/58-sharehub-tilted-implant-angled-multiunit/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2817fda87450b3274b0f540d7bb3d9c5cc55bce177f5b1335c6006677c8aebfd)",
            "queue/58-sharehub-tilted-implant-angled-multiunit/SHA256SUMS (frozen files, sha256 cba582080fc4fa1ef023915fdaa6373768a13f8f2605269798b6d5bb264f9617)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/58-sharehub-tilted-implant-angled-multiunit",
          "receipt_sha256": "591c6845f8656dc4334e8c8c4fc4ccf60384bb25675eb0304536dafd6e05b623",
          "sha256sums": "cba582080fc4fa1ef023915fdaa6373768a13f8f2605269798b6d5bb264f9617",
          "status_sha256": "2817fda87450b3274b0f540d7bb3d9c5cc55bce177f5b1335c6006677c8aebfd"
        },
        {
          "evidence": [
            "queue/58-sharehub-tilted-implant-angled-multiunit/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2817fda87450b3274b0f540d7bb3d9c5cc55bce177f5b1335c6006677c8aebfd)",
            "queue/58-sharehub-tilted-implant-angled-multiunit/SHA256SUMS (frozen files, sha256 cba582080fc4fa1ef023915fdaa6373768a13f8f2605269798b6d5bb264f9617)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/58-sharehub-tilted-implant-angled-multiunit/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/58-sharehub-tilted-implant-angled-multiunit: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
            ],
            "path": null,
            "status": "exempt"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt 591c6845f8656dc4334e8c8c4fc4ccf60384bb25675eb0304536dafd6e05b623)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/58-sharehub-tilted-implant-angled-multiunit/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2817fda87450b3274b0f540d7bb3d9c5cc55bce177f5b1335c6006677c8aebfd)",
                "queue/58-sharehub-tilted-implant-angled-multiunit/SHA256SUMS (frozen files, sha256 cba582080fc4fa1ef023915fdaa6373768a13f8f2605269798b6d5bb264f9617)",
                "mechanical defaults: {\"field\": \"catalog\", \"rule\": \"04-\u0645\u0646\u0628\u0639/\u0645\u0646\u0627\u0628\u0639.md holds no frozen catalog entry\", \"value\": [{\"skip\": \"catalog Part 2 fields are not frozen in the item; nothing is written to the catalog (a follow-up for the founder, never a publish-day guess)\"}]}; {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}; {\"field\": \"landing_credit\", \"rule\": \"no \u00ab\u0641\u0647\u0631\u0633\u062a \u0645\u0631\u0648\u0631 \u0645\u0646\u0627\u0628\u0639\u00bb line in 07: the landing row credits the founder\", \"value\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\"}; {\"field\": \"author\", \"rule\": \"the author/source of the latest sharehub brain entry\", \"value\": {\"name\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\", \"source\": \"https://dentcast.org\"}}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/58-sharehub-tilted-implant-angled-multiunit/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry /sharehub/share-80.html"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/58-sharehub-tilted-implant-angled-multiunit: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
              ],
              "scope": "english",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "queue/58-sharehub-tilted-implant-angled-multiunit/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/58-sharehub-tilted-implant-angled-multiunit/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u0627\u0628\u0627\u062a\u0645\u0646\u062a \u0645\u0627\u0644\u062a\u06cc \u06cc\u0648\u0646\u06cc\u062a \u0632\u0627\u0648\u06cc\u0647\\u200c\u062f\u0627\u0631', 'all-on-4', '\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0632\u0627\u06cc\u06af\u0648\u0645\u0627']; 4.7 []; 4.9 [['/episodes/episode-108.html', '\u0645\u0648\u0644\u062a\u06cc\\u200c\u06cc\u0648\u0646\u06cc\u062a \u0627\u0628\u0627\u062a\u0645\u0646\u062a\\u200c\u0647\u0627 (Multi-Unit Abutments)'], ['/episodes/episode-161.html', 'Cantilever in Implant Dentistry: part1'], ['/dentai/dentai-31.html', 'All-on-4: \u062e\u0644\u0627\u0635\u0647\\u200c\u06cc \u0628\u0627\u0644\u06cc\u0646\u06cc']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'implant-prosthetic', 'after': 'dentai/dentai-31', 'why': 'STRONG'}, {'pathway': 'implant-surgical', 'after': 'dentai/dentai-31', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/58-sharehub-tilted-implant-angled-multiunit/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '<a href=\"/sharehub/share-80.html\">\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06a9\u062c \u0648 \u0645\u0627\u0644\u062a\u06cc \u06cc\u0648\u0646\u06cc\u062a \u0632\u0627\u0648\u06cc\u0647\\u200c\u062f\u0627\u0631: \u0646\u06cc\u0631\u0648 \u06a9\u062c\u0627 \u0645\u06cc\\u200c\u0631\u0648\u062f\u061f</a>', 'dropped': '<li>\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/chairside/chairside-79.html\">\u0641\u0636\u0627\u06cc \u0646\u0627\u06a9\u0627\u0641\u06cc \u0628\u0631\u0627\u06cc \u062c\u0627\u06cc\u06af\u0632\u06cc\u0646\u06cc \u062f\u0646\u062f\u0627\u0646\\u200c\u0647\u0627\u06cc \u06f5 \u0648 \u06f6 \u0641\u06a9 \u0628\u0627\u0644\u0627</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f</li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/58-sharehub-tilted-implant-angled-multiunit/05-DES-Fidelity installed by queue_install_des.py (record e69592e416cac26f52fddba8b4fff85905539dbf0bfcc2d54099c8e5f64caf22)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/58-sharehub-tilted-implant-angled-multiunit/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/58-sharehub-tilted-implant-angled-multiunit/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (58-sharehub-tilted-implant-angled-multiunit)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 22106e7b798a4af37900b949da9d933f02d26eae06ff8544681ea405b0e6656b"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u0627\u0628\u0627\u062a\u0645\u0646\u062a \u0645\u0627\u0644\u062a\u06cc \u06cc\u0648\u0646\u06cc\u062a \u0632\u0627\u0648\u06cc\u0647\\u200c\u062f\u0627\u0631', 'all-on-4', '\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0632\u0627\u06cc\u06af\u0648\u0645\u0627']; 4.7 []; 4.9 [['/episodes/episode-108.html', '\u0645\u0648\u0644\u062a\u06cc\\u200c\u06cc\u0648\u0646\u06cc\u062a \u0627\u0628\u0627\u062a\u0645\u0646\u062a\\u200c\u0647\u0627 (Multi-Unit Abutments)'], ['/episodes/episode-161.html', 'Cantilever in Implant Dentistry: part1'], ['/dentai/dentai-31.html', 'All-on-4: \u062e\u0644\u0627\u0635\u0647\\u200c\u06cc \u0628\u0627\u0644\u06cc\u0646\u06cc']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'implant-prosthetic', 'after': 'dentai/dentai-31', 'why': 'STRONG'}, {'pathway': 'implant-surgical', 'after': 'dentai/dentai-31', 'why': 'STRONG'}]"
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
      "dentcast_cabinet_full_catalog.json",
      "index.html",
      "plus/assistant-tags.json",
      "plus/content-index.json",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json",
      "sharehub/index.html",
      "sharehub/share-80.html",
      "sharehub/share80-fig1.webp",
      "sharehub/share80-fig2.webp"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/queue-frozen-des.json, dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_full_catalog.json, index.html, plus/assistant-tags.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json, sharehub/index.html, sharehub/share-80.html, sharehub/share80-fig1.webp, sharehub/share80-fig2.webp"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
