# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-79"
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
    "content_id": "sharehub/share-79",
    "context": {
      "approvals": [
        {
          "decision": "\u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644 \u0627\u062f\u0647\u0632\u06cc\u0648 \u062f\u0631 \u0636\u0627\u06cc\u0639\u0627\u062a \u0633\u0631\u0648\u06cc\u06a9\u0627\u0644\u061b \u0686\u0631\u0627 \u0646\u0628\u0627\u06cc\u062f \u0627\u0633\u06cc\u062f \u0631\u0627 \u06a9\u0646\u0627\u0631 \u0628\u06af\u0630\u0627\u0631\u06cc\u0645\u061f",
          "evidence": [
            "queue/57-sharehub-universal-adhesive-nccl-etching/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/57-sharehub-universal-adhesive-nccl-etching/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2885eefba3482f76dc973c9adfc2215a24cb42a22aa944f011344192f03e49fc)",
            "queue/57-sharehub-universal-adhesive-nccl-etching/SHA256SUMS (frozen files, sha256 671d89f48a330ffdc1f49ee5f443d640536d39cb08d5ff432127236429fd420f)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644 \u0627\u062f\u0647\u0632\u06cc\u0648 \u062f\u0631 \u062a\u0631\u0645\u06cc\u0645 \u0636\u0627\u06cc\u0639\u0627\u062a \u0633\u0631\u0648\u06cc\u06a9\u0627\u0644 \u063a\u06cc\u0631\u067e\u0648\u0633\u06cc\u062f\u06af\u06cc \u0631\u0627 \u0628\u0647 \u0631\u0648\u0634 self-etch \u0628\u0647 \u06a9\u0627\u0631 \u0628\u0628\u0631\u06cc\u0645 \u06cc\u0627 \u0627\u0633\u06cc\u062f \u0641\u0633\u0641\u0631\u06cc\u06a9 \u0631\u0627 \u0646\u06af\u0647 \u062f\u0627\u0631\u06cc\u0645\u061f \u0645\u0631\u0648\u0631 \u06cc\u06a9 \u0645\u062a\u0627\u0622\u0646\u0627\u0644\u06cc\u0632 \u0634\u0628\u06a9\u0647\u200c\u0627\u06cc \u06f2\u06f0\u06f2\u06f6 \u0648 \u06cc\u06a9 \u0645\u062a\u0627\u0622\u0646\u0627\u0644\u06cc\u0632 \u06f2\u06f0\u06f2\u06f1 \u062f\u0631\u0628\u0627\u0631\u0647\u200c\u06cc \u06af\u06cc\u0631 \u062a\u0631\u0645\u06cc\u0645\u060c \u062a\u0637\u0627\u0628\u0642 \u0644\u0628\u0647\u200c\u0627\u06cc \u0648 \u062d\u0633\u0627\u0633\u06cc\u062a \u0628\u0639\u062f \u0627\u0632 \u062f\u0631\u0645\u0627\u0646\u060c \u0648 \u062c\u0627\u06cc\u06af\u0627\u0647 \u0627\u0686 \u0627\u0646\u062a\u062e\u0627\u0628\u06cc \u0645\u06cc\u0646\u0627.",
          "evidence": [
            "queue/57-sharehub-universal-adhesive-nccl-etching/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/57-sharehub-universal-adhesive-nccl-etching/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2885eefba3482f76dc973c9adfc2215a24cb42a22aa944f011344192f03e49fc)",
            "queue/57-sharehub-universal-adhesive-nccl-etching/SHA256SUMS (frozen files, sha256 671d89f48a330ffdc1f49ee5f443d640536d39cb08d5ff432127236429fd420f)"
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
            "queue/57-sharehub-universal-adhesive-nccl-etching/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2885eefba3482f76dc973c9adfc2215a24cb42a22aa944f011344192f03e49fc)",
            "queue/57-sharehub-universal-adhesive-nccl-etching/SHA256SUMS (frozen files, sha256 671d89f48a330ffdc1f49ee5f443d640536d39cb08d5ff432127236429fd420f)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/57-sharehub-universal-adhesive-nccl-etching",
          "receipt_sha256": "208d2d7975212f5a139bcb5ce66a3090ce91e104380d978932ebbaec9d8ec3e4",
          "sha256sums": "671d89f48a330ffdc1f49ee5f443d640536d39cb08d5ff432127236429fd420f",
          "status_sha256": "2885eefba3482f76dc973c9adfc2215a24cb42a22aa944f011344192f03e49fc"
        },
        {
          "evidence": [
            "queue/57-sharehub-universal-adhesive-nccl-etching/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2885eefba3482f76dc973c9adfc2215a24cb42a22aa944f011344192f03e49fc)",
            "queue/57-sharehub-universal-adhesive-nccl-etching/SHA256SUMS (frozen files, sha256 671d89f48a330ffdc1f49ee5f443d640536d39cb08d5ff432127236429fd420f)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/57-sharehub-universal-adhesive-nccl-etching/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/57-sharehub-universal-adhesive-nccl-etching: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
            ],
            "path": null,
            "status": "exempt"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt 208d2d7975212f5a139bcb5ce66a3090ce91e104380d978932ebbaec9d8ec3e4)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/57-sharehub-universal-adhesive-nccl-etching/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2885eefba3482f76dc973c9adfc2215a24cb42a22aa944f011344192f03e49fc)",
                "queue/57-sharehub-universal-adhesive-nccl-etching/SHA256SUMS (frozen files, sha256 671d89f48a330ffdc1f49ee5f443d640536d39cb08d5ff432127236429fd420f)",
                "mechanical defaults: {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}; {\"field\": \"landing_credit\", \"rule\": \"no \u00ab\u0641\u0647\u0631\u0633\u062a \u0645\u0631\u0648\u0631 \u0645\u0646\u0627\u0628\u0639\u00bb line in 07: the landing row credits the founder\", \"value\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\"}; {\"field\": \"author\", \"rule\": \"the author/source of the latest sharehub brain entry\", \"value\": {\"name\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\", \"source\": \"https://dentcast.org\"}}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/57-sharehub-universal-adhesive-nccl-etching/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry /sharehub/share-79.html"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/57-sharehub-universal-adhesive-nccl-etching: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
              ],
              "scope": "english",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "queue/57-sharehub-universal-adhesive-nccl-etching/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/57-sharehub-universal-adhesive-nccl-etching/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u0636\u0627\u06cc\u0639\u0627\u062a \u0633\u0631\u0648\u06cc\u06a9\u0627\u0644 \u063a\u06cc\u0631\u067e\u0648\u0633\u06cc\u062f\u06af\u06cc', '\u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644 \u0627\u062f\u0647\u0632\u06cc\u0648', 'self-etch', 'etch-and-rinse', 'selective enamel etch']; 4.7 []; 4.9 [['/episodes/episode-127.html', '\u06af\u0627\u06cc\u062f\u0644\u0627\u06cc\u0646 \u062f\u0631\u0645\u0627\u0646\u06cc \u0636\u0627\u06cc\u0639\u0627\u062a \u0633\u0631\u0648\u06cc\u06a9\u0627\u0644'], ['/notecast/episode-5.html', '\u0646\u06a9\u0627\u062a \u06a9\u0627\u0631\u0628\u0631\u062f\u06cc \u0628\u0627\u0646\u062f\u06cc\u0646\u06af \u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644'], ['/dentai/dentai-5.html', 'Self-etch \u062f\u0631 \u0628\u0631\u0627\u0628\u0631 Etch & Rinse \u062f\u0631 \u06f1\u06f4 \u0633\u0627\u0644']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'biomimetic', 'after': 'dentai/dentai-5', 'why': 'STRONG'}, {'pathway': 'ceramics', 'after': 'dentai/dentai-5', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/57-sharehub-universal-adhesive-nccl-etching/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '<a href=\"/sharehub/share-79.html\">\u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644 \u0627\u062f\u0647\u0632\u06cc\u0648 \u062f\u0631 \u0636\u0627\u06cc\u0639\u0627\u062a \u0633\u0631\u0648\u06cc\u06a9\u0627\u0644\u061b \u0686\u0631\u0627 \u0646\u0628\u0627\u06cc\u062f \u0627\u0633\u06cc\u062f \u0631\u0627 \u06a9\u0646\u0627\u0631 \u0628\u06af\u0630\u0627\u0631\u06cc\u0645\u061f</a>', 'dropped': '<li>\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/chairside/chairside-78.html\">\u0633\u0648\u067e\u0631\u0627\u0627\u0631\u0627\u067e\u0634\u0646 \u0645\u0648\u0644\u0631\u0647\u0627\u06cc \u067e\u0627\u06cc\u06cc\u0646 \u0648 \u06a9\u0645\u0628\u0648\u062f \u0641\u0636\u0627\u06cc \u0631\u0633\u062a\u0648\u0631\u06cc\u062a\u06cc\u0648 \u0628\u0631\u0627\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0641\u06a9 \u0628\u0627\u0644\u0627</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f</li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/57-sharehub-universal-adhesive-nccl-etching/05-DES-Fidelity installed by queue_install_des.py (record 4094f21540b3d0d7efc16a6f769f907df0146cfbe3dd98c54674ebaa95912c84)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/57-sharehub-universal-adhesive-nccl-etching/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/57-sharehub-universal-adhesive-nccl-etching/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (57-sharehub-universal-adhesive-nccl-etching)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 e3a23aa635f52165a70f88d25df32f3dba91b7fb786e8195f99ef334283caef7"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u0636\u0627\u06cc\u0639\u0627\u062a \u0633\u0631\u0648\u06cc\u06a9\u0627\u0644 \u063a\u06cc\u0631\u067e\u0648\u0633\u06cc\u062f\u06af\u06cc', '\u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644 \u0627\u062f\u0647\u0632\u06cc\u0648', 'self-etch', 'etch-and-rinse', 'selective enamel etch']; 4.7 []; 4.9 [['/episodes/episode-127.html', '\u06af\u0627\u06cc\u062f\u0644\u0627\u06cc\u0646 \u062f\u0631\u0645\u0627\u0646\u06cc \u0636\u0627\u06cc\u0639\u0627\u062a \u0633\u0631\u0648\u06cc\u06a9\u0627\u0644'], ['/notecast/episode-5.html', '\u0646\u06a9\u0627\u062a \u06a9\u0627\u0631\u0628\u0631\u062f\u06cc \u0628\u0627\u0646\u062f\u06cc\u0646\u06af \u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644'], ['/dentai/dentai-5.html', 'Self-etch \u062f\u0631 \u0628\u0631\u0627\u0628\u0631 Etch & Rinse \u062f\u0631 \u06f1\u06f4 \u0633\u0627\u0644']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'biomimetic', 'after': 'dentai/dentai-5', 'why': 'STRONG'}, {'pathway': 'ceramics', 'after': 'dentai/dentai-5', 'why': 'STRONG'}]"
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
      ".dentcast/des-fidelity-plans/sharehub/share-79.json",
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
      "sharehub/share-79.html"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/cabinet-enrichment/results.jsonl, .dentcast/des-fidelity-plans/sharehub/share-79.json, .dentcast/des-source-markers.json, .dentcast/queue-frozen-des.json, dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_enrichment.json, dentcast_cabinet_full_catalog.json, index.html, plus/assistant-tags.json, plus/cabinet-papers.json, plus/cabinet-search.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json, sharehub/index.html, sharehub/share-79.html"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
