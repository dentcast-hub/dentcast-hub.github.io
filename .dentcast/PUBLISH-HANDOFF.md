# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-85"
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
    "content_id": "sharehub/share-85",
    "context": {
      "approvals": [
        {
          "decision": "\u0622\u0645\u0627\u062f\u0647\u200c\u0633\u0627\u0632\u06cc \u062f\u0646\u062f\u0627\u0646 \u0628\u0631\u0627\u06cc \u0644\u0645\u06cc\u0646\u06cc\u062a \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc | \u0642\u0633\u0645\u062a \u0627\u0648\u0644",
          "evidence": [
            "queue/61-sharehub-veneer-prep-depth-enamel/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/61-sharehub-veneer-prep-depth-enamel/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 9616364d54375ebf23e86b04b6e73dc76c4b74f9fdd0279fec8a0a44c8f273ed)",
            "queue/61-sharehub-veneer-prep-depth-enamel/SHA256SUMS (frozen files, sha256 e1cf3beb80d6b4b1e596ac83b5e14e90d176f241246b9462775d28454dfe3027)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0645\u0642\u062f\u0627\u0631 \u062a\u0631\u0627\u0634 \u0644\u0645\u06cc\u0646\u06cc\u062a \u0631\u0627 \u0646\u062a\u06cc\u062c\u0647\u0654 \u0646\u0647\u0627\u06cc\u06cc \u0645\u0648\u0631\u062f \u0627\u0646\u062a\u0638\u0627\u0631 \u062a\u0639\u06cc\u06cc\u0646 \u0645\u06cc\u200c\u06a9\u0646\u062f\u060c \u0646\u0647 \u06cc\u06a9 \u0639\u062f\u062f \u062b\u0627\u0628\u062a. \u062a\u06a9\u0646\u06cc\u06a9 APT\u060c \u0639\u0645\u0642 \u062a\u0631\u0627\u0634 \u0644\u0628\u06cc\u0627\u0644 \u062f\u0631 \u06cc\u06a9\u200c\u0633\u0648\u0645 \u062c\u06cc\u0646\u062c\u06cc\u0648\u0627\u0644\u060c \u0627\u062b\u0631 \u0639\u0627\u062c \u0627\u06a9\u0633\u067e\u0648\u0632\u0634\u062f\u0647 \u0628\u0631 \u0628\u0642\u0627\u06cc \u0644\u0645\u06cc\u0646\u06cc\u062a\u060c IDS \u0648 \u0622\u0645\u0627\u062f\u0647\u200c\u0633\u0627\u0632\u06cc \u0646\u0648\u0627\u062d\u06cc \u0633\u0631\u0648\u06cc\u06a9\u0627\u0644 \u0648 \u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644.",
          "evidence": [
            "queue/61-sharehub-veneer-prep-depth-enamel/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/61-sharehub-veneer-prep-depth-enamel/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 9616364d54375ebf23e86b04b6e73dc76c4b74f9fdd0279fec8a0a44c8f273ed)",
            "queue/61-sharehub-veneer-prep-depth-enamel/SHA256SUMS (frozen files, sha256 e1cf3beb80d6b4b1e596ac83b5e14e90d176f241246b9462775d28454dfe3027)"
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
            "queue/61-sharehub-veneer-prep-depth-enamel/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 9616364d54375ebf23e86b04b6e73dc76c4b74f9fdd0279fec8a0a44c8f273ed)",
            "queue/61-sharehub-veneer-prep-depth-enamel/SHA256SUMS (frozen files, sha256 e1cf3beb80d6b4b1e596ac83b5e14e90d176f241246b9462775d28454dfe3027)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/61-sharehub-veneer-prep-depth-enamel",
          "receipt_sha256": "4e1982b73bb55f6e1c252d57fd6aa01619eb71ecf1bcd38be294e04ebf65f020",
          "sha256sums": "e1cf3beb80d6b4b1e596ac83b5e14e90d176f241246b9462775d28454dfe3027",
          "status_sha256": "9616364d54375ebf23e86b04b6e73dc76c4b74f9fdd0279fec8a0a44c8f273ed"
        },
        {
          "evidence": [
            "queue/61-sharehub-veneer-prep-depth-enamel/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 9616364d54375ebf23e86b04b6e73dc76c4b74f9fdd0279fec8a0a44c8f273ed)",
            "queue/61-sharehub-veneer-prep-depth-enamel/SHA256SUMS (frozen files, sha256 e1cf3beb80d6b4b1e596ac83b5e14e90d176f241246b9462775d28454dfe3027)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/61-sharehub-veneer-prep-depth-enamel/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/61-sharehub-veneer-prep-depth-enamel: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
            ],
            "path": null,
            "status": "exempt"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt 4e1982b73bb55f6e1c252d57fd6aa01619eb71ecf1bcd38be294e04ebf65f020)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/61-sharehub-veneer-prep-depth-enamel/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 9616364d54375ebf23e86b04b6e73dc76c4b74f9fdd0279fec8a0a44c8f273ed)",
                "queue/61-sharehub-veneer-prep-depth-enamel/SHA256SUMS (frozen files, sha256 e1cf3beb80d6b4b1e596ac83b5e14e90d176f241246b9462775d28454dfe3027)",
                "mechanical defaults: {\"field\": \"landing_credit\", \"rule\": \"the founder\", \"value\": null}; {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"explore_49\", \"rule\": \"no frozen 4.9 selection \u2014 nothing is added (queue-route: 4.9 only a frozen choice)\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}; {\"field\": \"landing_credit\", \"rule\": \"no \u00ab\u0641\u0647\u0631\u0633\u062a \u0645\u0631\u0648\u0631 \u0645\u0646\u0627\u0628\u0639\u00bb line in 07: the landing row credits the founder\", \"value\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\"}; {\"field\": \"author\", \"rule\": \"the author/source of the latest sharehub brain entry\", \"value\": {\"name\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\", \"source\": \"https://dentcast.org\"}}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/61-sharehub-veneer-prep-depth-enamel/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry /sharehub/share-85.html"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/61-sharehub-veneer-prep-depth-enamel: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
              ],
              "scope": "english",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "queue/61-sharehub-veneer-prep-depth-enamel/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/61-sharehub-veneer-prep-depth-enamel/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u0644\u0645\u06cc\u0646\u06cc\u062a \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc', '\u0627\u0645\u0631\u062c\u0646\u0633 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644', 'IDS']; 4.7 []; 4.9 []"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'fixed-pros', 'after': 'episodes/episode-55', 'why': 'STRONG'}, {'pathway': 'ceramics', 'after': 'notecast/episode-9', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/61-sharehub-veneer-prep-depth-enamel/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '<a href=\"/sharehub/share-85.html\">\u0622\u0645\u0627\u062f\u0647\\u200c\u0633\u0627\u0632\u06cc \u062f\u0646\u062f\u0627\u0646 \u0628\u0631\u0627\u06cc \u0644\u0645\u06cc\u0646\u06cc\u062a \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc | \u0642\u0633\u0645\u062a \u0627\u0648\u0644</a>', 'dropped': '<li><a href=\"/sharehub/share-81.html\">\u0647\u0645\\u200c\u0631\u0646\u06af \u06a9\u0631\u062f\u0646 \u0631\u0648\u06a9\u0634 \u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627 \u0628\u0627 \u0644\u0645\u06cc\u0646\u06cc\u062a: \u0686\u0631\u0627 \u067e\u0631\u0633\u0644\u0646 PFM \u0627\u0646\u062a\u062e\u0627\u0628 \u062f\u0631\u0633\u062a\u06cc \u0646\u06cc\u0633\u062a\u061f</a></li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/61-sharehub-veneer-prep-depth-enamel/05-DES-Fidelity installed by queue_install_des.py (record 331dc714989f782498ab7eb06dbc982d96a3a58215e381d913b3651fe9da07df)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/61-sharehub-veneer-prep-depth-enamel/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/61-sharehub-veneer-prep-depth-enamel/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (61-sharehub-veneer-prep-depth-enamel)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 20d1a0247e7df3e15f43c2036440e8604402d3b3d255505d3879cbeaa9641745"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u0644\u0645\u06cc\u0646\u06cc\u062a \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc', '\u0627\u0645\u0631\u062c\u0646\u0633 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644', 'IDS']; 4.7 []; 4.9 []"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'fixed-pros', 'after': 'episodes/episode-55', 'why': 'STRONG'}, {'pathway': 'ceramics', 'after': 'notecast/episode-9', 'why': 'STRONG'}]"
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
      "sharehub/index.html",
      "sharehub/share-85.html",
      "sharehub/share85-fig1.webp",
      "sharehub/share85-fig2.webp",
      "sharehub/share85-fig3.webp",
      "sharehub/share85-fig4.webp"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/cabinet-enrichment/results.jsonl, .dentcast/des-source-markers.json, .dentcast/queue-frozen-des.json, dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_enrichment.json, dentcast_cabinet_full_catalog.json, index.html, plus/assistant-tags.json, plus/cabinet-papers.json, plus/cabinet-search.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json, sharehub/index.html, sharehub/share-85.html, sharehub/share85-fig1.webp, sharehub/share85-fig2.webp, sharehub/share85-fig3.webp, sharehub/share85-fig4.webp"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
