# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-82"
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
    "content_id": "sharehub/share-82",
    "context": {
      "approvals": [
        {
          "decision": "\u0627\u062a\u0635\u0627\u0644 \u062a\u0645\u067e\u0648\u0631\u0631\u06cc \u0633\u06cc\u0644\u0646\u062f\u0631\u0647\u0627 \u0628\u0647 \u067e\u0631\u0648\u062a\u0632 \u0645\u0648\u0642\u062a \u0641\u0648\u0644\u200c\u0622\u0631\u0686\u061b \u0646\u0648\u0639 \u0631\u0632\u06cc\u0646 \u0645\u0647\u0645 \u0627\u0633\u062a \u06cc\u0627 \u0632\u0645\u0627\u0646 \u062e\u0627\u0631\u062c \u06a9\u0631\u062f\u0646 \u067e\u0631\u0648\u062a\u0632\u061f",
          "evidence": [
            "queue/78-sharehub-full-arch-pickup-material-removal-time/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/78-sharehub-full-arch-pickup-material-removal-time/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 aafc347a88439926bbcea58ae69e0af53d590116c7c8713433ff83ec5808fec3)",
            "queue/78-sharehub-full-arch-pickup-material-removal-time/SHA256SUMS (frozen files, sha256 363f28d8a6d38caf9c73dc59071c39c34a26734ce32daae4a314295d0970f99b)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0645\u0642\u0627\u0644\u0647\u0654 \u062a\u0627\u0632\u0647\u200c\u0627\u06cc \u0627\u0632 JOP: \u0646\u0648\u0639 \u0631\u0632\u06cc\u0646 \u0648 \u0632\u0645\u0627\u0646 \u062e\u0627\u0631\u062c \u06a9\u0631\u062f\u0646 \u067e\u0631\u0648\u062a\u0632 \u0686\u0647 \u062a\u0623\u062b\u06cc\u0631\u06cc \u0628\u0631 \u062f\u0642\u062a \u0627\u062a\u0635\u0627\u0644 \u062a\u0645\u067e\u0648\u0631\u0631\u06cc \u0633\u06cc\u0644\u0646\u062f\u0631\u0647\u0627\u06cc \u0641\u0648\u0644\u200c\u0622\u0631\u0686 \u062f\u0627\u0631\u0646\u062f\u061f",
          "evidence": [
            "queue/78-sharehub-full-arch-pickup-material-removal-time/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/78-sharehub-full-arch-pickup-material-removal-time/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 aafc347a88439926bbcea58ae69e0af53d590116c7c8713433ff83ec5808fec3)",
            "queue/78-sharehub-full-arch-pickup-material-removal-time/SHA256SUMS (frozen files, sha256 363f28d8a6d38caf9c73dc59071c39c34a26734ce32daae4a314295d0970f99b)"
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
            "queue/78-sharehub-full-arch-pickup-material-removal-time/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 aafc347a88439926bbcea58ae69e0af53d590116c7c8713433ff83ec5808fec3)",
            "queue/78-sharehub-full-arch-pickup-material-removal-time/SHA256SUMS (frozen files, sha256 363f28d8a6d38caf9c73dc59071c39c34a26734ce32daae4a314295d0970f99b)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/78-sharehub-full-arch-pickup-material-removal-time",
          "receipt_sha256": "c6f824fed2eb6be8c47126dc2c88eff5c5e5be148ce86ddbe02afa45a31ae362",
          "sha256sums": "363f28d8a6d38caf9c73dc59071c39c34a26734ce32daae4a314295d0970f99b",
          "status_sha256": "aafc347a88439926bbcea58ae69e0af53d590116c7c8713433ff83ec5808fec3"
        },
        {
          "evidence": [
            "queue/78-sharehub-full-arch-pickup-material-removal-time/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 aafc347a88439926bbcea58ae69e0af53d590116c7c8713433ff83ec5808fec3)",
            "queue/78-sharehub-full-arch-pickup-material-removal-time/SHA256SUMS (frozen files, sha256 363f28d8a6d38caf9c73dc59071c39c34a26734ce32daae4a314295d0970f99b)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/78-sharehub-full-arch-pickup-material-removal-time/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/78-sharehub-full-arch-pickup-material-removal-time: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
            ],
            "path": null,
            "status": "exempt"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt c6f824fed2eb6be8c47126dc2c88eff5c5e5be148ce86ddbe02afa45a31ae362)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/78-sharehub-full-arch-pickup-material-removal-time/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 aafc347a88439926bbcea58ae69e0af53d590116c7c8713433ff83ec5808fec3)",
                "queue/78-sharehub-full-arch-pickup-material-removal-time/SHA256SUMS (frozen files, sha256 363f28d8a6d38caf9c73dc59071c39c34a26734ce32daae4a314295d0970f99b)",
                "mechanical defaults: {\"field\": \"landing_credit\", \"rule\": \"the founder\", \"value\": null}; {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}; {\"field\": \"author\", \"rule\": \"the author/source of the latest sharehub brain entry\", \"value\": {\"name\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\", \"source\": \"https://dentcast.org\"}}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/78-sharehub-full-arch-pickup-material-removal-time/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry /sharehub/share-82.html"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/78-sharehub-full-arch-pickup-material-removal-time: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
              ],
              "scope": "english",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "queue/78-sharehub-full-arch-pickup-material-removal-time/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/78-sharehub-full-arch-pickup-material-removal-time/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u0644\u0648\u062f\u06cc\u0646\u06af \u0641\u0648\u0631\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\\u200c\u0647\u0627\u06cc \u0641\u0648\u0644\\u200c\u0622\u0631\u0686', '\u0645\u0648\u0644\u062a\u06cc\\u200c\u06cc\u0648\u0646\u06cc\u062a\\u200c\u0647\u0627']; 4.7 []; 4.9 [['/sharehub/share-38.html', '\u0631\u06cc\u0648\u0631\u0633 \u0627\u0633\u06a9\u0646 \u0628\u0627\u062f\u06cc \u0648 \u067e\u0631\u0648\u062a\u0632 \u0645\u0648\u0642\u062a \u0628\u0627 \u0641\u06cc\u062a \u062a\u0623\u06cc\u06cc\u062f\u0634\u062f\u0647'], ['/sharehub/share-46.html', '\u0645\u062a\u0631\u06cc\u0627\u0644 \u0641\u0631\u06cc\u0645\\u200c\u0648\u0631\u06a9 \u067e\u0631\u0648\u062a\u0632 \u0641\u0648\u0644\\u200c\u0622\u0631\u0686'], ['/episodes/episode-108.html', '\u0645\u0648\u0644\u062a\u06cc\\u200c\u06cc\u0648\u0646\u06cc\u062a \u0627\u0628\u0627\u062a\u0645\u0646\u062a\\u200c\u0647\u0627']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'fixed-pros', 'after': 'insight/insight-81', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/78-sharehub-full-arch-pickup-material-removal-time/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '\u0645\u0642\u0627\u0644\u0647\u0654 \u062a\u0627\u0632\u0647\\u200c\u0627\u06cc \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/sharehub/share-82.html\">\u0627\u062a\u0635\u0627\u0644 \u062a\u0645\u067e\u0648\u0631\u0631\u06cc \u0633\u06cc\u0644\u0646\u062f\u0631\u0647\u0627 \u0628\u0647 \u067e\u0631\u0648\u062a\u0632 \u0645\u0648\u0642\u062a \u0641\u0648\u0644\\u200c\u0622\u0631\u0686\u061b \u0646\u0648\u0639 \u0631\u0632\u06cc\u0646 \u0645\u0647\u0645 \u0627\u0633\u062a \u06cc\u0627 \u0632\u0645\u0627\u0646 \u062e\u0627\u0631\u062c \u06a9\u0631\u062f\u0646 \u067e\u0631\u0648\u062a\u0632\u061f</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f', 'dropped': '<li>\u06cc\u06a9 \u0648\u06cc\u062f\u06cc\u0648 \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/dentcast-plus/video-18.html\">\u067e\u0633\u062a \u062f\u0645 (Post Dam) \u062f\u0631 \u062f\u0646\u0686\u0631 \u06a9\u0627\u0645\u0644\u061b \u0686\u0631\u0627 \u0631\u0648\u06cc \u06a9\u0627\u0645 \u0646\u0631\u0645\u061f</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f</li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/78-sharehub-full-arch-pickup-material-removal-time/05-DES-Fidelity installed by queue_install_des.py (record ff4f3774c22cf92f64b1a58d05785b53aff3653b1e7c0a400f67a31237f830fb)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/78-sharehub-full-arch-pickup-material-removal-time/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/78-sharehub-full-arch-pickup-material-removal-time/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (78-sharehub-full-arch-pickup-material-removal-time)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 0b7dfb7ce4cac328c74b3cce654ca34bdb74baf08fc40a9ca4c2c1cc4c3d02ba"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u0644\u0648\u062f\u06cc\u0646\u06af \u0641\u0648\u0631\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\\u200c\u0647\u0627\u06cc \u0641\u0648\u0644\\u200c\u0622\u0631\u0686', '\u0645\u0648\u0644\u062a\u06cc\\u200c\u06cc\u0648\u0646\u06cc\u062a\\u200c\u0647\u0627']; 4.7 []; 4.9 [['/sharehub/share-38.html', '\u0631\u06cc\u0648\u0631\u0633 \u0627\u0633\u06a9\u0646 \u0628\u0627\u062f\u06cc \u0648 \u067e\u0631\u0648\u062a\u0632 \u0645\u0648\u0642\u062a \u0628\u0627 \u0641\u06cc\u062a \u062a\u0623\u06cc\u06cc\u062f\u0634\u062f\u0647'], ['/sharehub/share-46.html', '\u0645\u062a\u0631\u06cc\u0627\u0644 \u0641\u0631\u06cc\u0645\\u200c\u0648\u0631\u06a9 \u067e\u0631\u0648\u062a\u0632 \u0641\u0648\u0644\\u200c\u0622\u0631\u0686'], ['/episodes/episode-108.html', '\u0645\u0648\u0644\u062a\u06cc\\u200c\u06cc\u0648\u0646\u06cc\u062a \u0627\u0628\u0627\u062a\u0645\u0646\u062a\\u200c\u0647\u0627']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'fixed-pros', 'after': 'insight/insight-81', 'why': 'STRONG'}]"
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
      "plus/faq-corpus.json",
      "plus/pathways.json",
      "sharehub/index.html",
      "sharehub/share-82.html",
      "sharehub/share82-fig1.webp",
      "sharehub/share82-fig2.webp"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/cabinet-enrichment/results.jsonl, .dentcast/queue-frozen-des.json, dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_enrichment.json, dentcast_cabinet_full_catalog.json, index.html, plus/assistant-tags.json, plus/cabinet-papers.json, plus/cabinet-search.json, plus/content-index.json, plus/des-scores.json, plus/faq-corpus.json, plus/pathways.json, sharehub/index.html, sharehub/share-82.html, sharehub/share82-fig1.webp, sharehub/share82-fig2.webp"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
