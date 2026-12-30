# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-88"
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
    "content_id": "sharehub/share-88",
    "context": {
      "approvals": [
        {
          "decision": "\u0628\u0627\u0632\u0633\u0627\u0632\u06cc \u062f\u0646\u062f\u0627\u0646 \u062f\u0631\u0645\u0627\u0646\u200c\u0631\u06cc\u0634\u0647\u200c\u0634\u062f\u0647\u061b \u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u0627\u0646\u062a\u062e\u0627\u0628 \u0631\u0633\u062a\u0648\u0631\u06cc\u0634\u0646\u060c \u0631\u0648\u06a9\u0634 \u0648 \u067e\u0633\u062a",
          "evidence": [
            "queue/84-sharehub-endodontically-treated-teeth-guideline/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/84-sharehub-endodontically-treated-teeth-guideline/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2a209b6d8b6ca0603a19d770b6987f656e4e1d1718fc428d16da2c372326040b)",
            "queue/84-sharehub-endodontically-treated-teeth-guideline/SHA256SUMS (frozen files, sha256 2164ce3dd6bdb605778399154daaa76696a456af93275d855e0d943bdcf76967)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u062a\u0635\u0645\u06cc\u0645\u200c\u06af\u06cc\u0631\u06cc \u0628\u0627\u0644\u06cc\u0646\u06cc \u0628\u0631 \u0627\u0633\u0627\u0633 \u0646\u0633\u062c \u0628\u0627\u0642\u06cc\u200c\u0645\u0627\u0646\u062f\u0647\u060c \u0636\u062e\u0627\u0645\u062a \u062f\u06cc\u0648\u0627\u0631\u0647\u200c\u0647\u0627\u060c \u067e\u0648\u0634\u0634 \u06a9\u0627\u0633\u067e\u060c \u0627\u0646\u062a\u062e\u0627\u0628 \u0631\u0633\u062a\u0648\u0631\u06cc\u0634\u0646 \u0627\u062f\u0647\u0632\u06cc\u0648 \u06cc\u0627 \u0631\u0648\u06a9\u0634 \u06a9\u0627\u0646\u0648\u0646\u0634\u0646\u0627\u0644\u060c \u0627\u0646\u062f\u06cc\u06a9\u0627\u0633\u06cc\u0648\u0646 \u067e\u0633\u062a \u0648 \u0641\u0631\u0648\u0644.",
          "evidence": [
            "queue/84-sharehub-endodontically-treated-teeth-guideline/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/84-sharehub-endodontically-treated-teeth-guideline/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2a209b6d8b6ca0603a19d770b6987f656e4e1d1718fc428d16da2c372326040b)",
            "queue/84-sharehub-endodontically-treated-teeth-guideline/SHA256SUMS (frozen files, sha256 2164ce3dd6bdb605778399154daaa76696a456af93275d855e0d943bdcf76967)"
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
            "queue/84-sharehub-endodontically-treated-teeth-guideline/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2a209b6d8b6ca0603a19d770b6987f656e4e1d1718fc428d16da2c372326040b)",
            "queue/84-sharehub-endodontically-treated-teeth-guideline/SHA256SUMS (frozen files, sha256 2164ce3dd6bdb605778399154daaa76696a456af93275d855e0d943bdcf76967)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/84-sharehub-endodontically-treated-teeth-guideline",
          "receipt_sha256": "ac11574fdbcdb54147f927685ea85158517eed26ecbf514f875c469a1a587bb2",
          "sha256sums": "2164ce3dd6bdb605778399154daaa76696a456af93275d855e0d943bdcf76967",
          "status_sha256": "2a209b6d8b6ca0603a19d770b6987f656e4e1d1718fc428d16da2c372326040b"
        },
        {
          "evidence": [
            "queue/84-sharehub-endodontically-treated-teeth-guideline/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2a209b6d8b6ca0603a19d770b6987f656e4e1d1718fc428d16da2c372326040b)",
            "queue/84-sharehub-endodontically-treated-teeth-guideline/SHA256SUMS (frozen files, sha256 2164ce3dd6bdb605778399154daaa76696a456af93275d855e0d943bdcf76967)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/84-sharehub-endodontically-treated-teeth-guideline/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/84-sharehub-endodontically-treated-teeth-guideline: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
            ],
            "path": null,
            "status": "exempt"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt ac11574fdbcdb54147f927685ea85158517eed26ecbf514f875c469a1a587bb2)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/84-sharehub-endodontically-treated-teeth-guideline/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 2a209b6d8b6ca0603a19d770b6987f656e4e1d1718fc428d16da2c372326040b)",
                "queue/84-sharehub-endodontically-treated-teeth-guideline/SHA256SUMS (frozen files, sha256 2164ce3dd6bdb605778399154daaa76696a456af93275d855e0d943bdcf76967)",
                "mechanical defaults: {\"field\": \"landing_credit\", \"rule\": \"the founder\", \"value\": null}; {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}; {\"field\": \"landing_credit\", \"rule\": \"no \u00ab\u0641\u0647\u0631\u0633\u062a \u0645\u0631\u0648\u0631 \u0645\u0646\u0627\u0628\u0639\u00bb line in 07: the landing row credits the founder\", \"value\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\"}; {\"field\": \"author\", \"rule\": \"the author/source of the latest sharehub brain entry\", \"value\": {\"name\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\", \"source\": \"https://dentcast.org\"}}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/84-sharehub-endodontically-treated-teeth-guideline/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry /sharehub/share-88.html"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/84-sharehub-endodontically-treated-teeth-guideline: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
              ],
              "scope": "english",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "queue/84-sharehub-endodontically-treated-teeth-guideline/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/84-sharehub-endodontically-treated-teeth-guideline/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u067e\u0648\u0634\u0634 \u06a9\u0627\u0633\u067e', '\u067e\u0633\u062a \u0648 \u06a9\u0648\u0631', '\u0641\u0631\u0648\u0644', '\u0627\u0648\u0631\u0644\u06cc', '\u0627\u0646\u062f\u0648\u06a9\u0631\u0627\u0648\u0646', '\u0641\u0627\u06cc\u0628\u0631\u067e\u0633\u062a']; 4.7 []; 4.9 [['/episodes/episode-121.html', '\u06af\u0627\u06cc\u062f\u0644\u0627\u06cc\u0646 \u0631\u0633\u062a\u0648\u0631\u06cc\u0634\u0646\\u200c\u0647\u0627\u06cc \u062e\u0644\u0641\u06cc'], ['/insight/insight-76.html', '\u0627\u0646\u062f\u06cc\u06a9\u0627\u0633\u06cc\u0648\u0646 \u067e\u0633\u062a \u062f\u0631 \u062f\u0646\u062f\u0627\u0646 \u0627\u0646\u062f\u0648\u0634\u062f\u0647'], ['/notecast/episode-47.html', '\u0627\u062b\u0631 \u0641\u0631\u0648\u0644']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'post-and-core', 'after': 'episodes/episode-129', 'why': 'STRONG'}, {'pathway': 'biomimetic', 'after': 'dentai/dentai-27', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/84-sharehub-endodontically-treated-teeth-guideline/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '\u0645\u0637\u0627\u0644\u0628 \u0634\u06cc\u0631\u0647\u0627\u0628: \u00ab<a href=\"/sharehub/share-88.html\">\u0628\u0627\u0632\u0633\u0627\u0632\u06cc \u062f\u0646\u062f\u0627\u0646 \u062f\u0631\u0645\u0627\u0646\\u200c\u0631\u06cc\u0634\u0647\\u200c\u0634\u062f\u0647\u061b \u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u0627\u0646\u062a\u062e\u0627\u0628 \u0631\u0633\u062a\u0648\u0631\u06cc\u0634\u0646\u060c \u0631\u0648\u06a9\u0634 \u0648 \u067e\u0633\u062a</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f', 'dropped': '<li><a href=\"/plak-sefr/plak1-16.html\">\u0627\u0633\u06a9\u06cc\u0645\u0627\u061b \u0686\u0637\u0648\u0631 \u0628\u0647 \u06af\u0648\u06af\u0644 \u0628\u06af\u0648\u06cc\u06cc\u0645 \u0627\u06cc\u0646\u062c\u0627 \u06cc\u06a9 \u0645\u0637\u0628 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc \u0627\u0633\u062a\u061f</a></li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/84-sharehub-endodontically-treated-teeth-guideline/05-DES-Fidelity installed by queue_install_des.py (record beba1e736b3a0f55d74d83c4affda05e830351b24ac6528414be2278e5472132)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/84-sharehub-endodontically-treated-teeth-guideline/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/84-sharehub-endodontically-treated-teeth-guideline/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (84-sharehub-endodontically-treated-teeth-guideline)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 396cbf05f2932b3a838462938ab9a5a8d7ea53e673a6e6f4cb2bf2c29b483e55"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u067e\u0648\u0634\u0634 \u06a9\u0627\u0633\u067e', '\u067e\u0633\u062a \u0648 \u06a9\u0648\u0631', '\u0641\u0631\u0648\u0644', '\u0627\u0648\u0631\u0644\u06cc', '\u0627\u0646\u062f\u0648\u06a9\u0631\u0627\u0648\u0646', '\u0641\u0627\u06cc\u0628\u0631\u067e\u0633\u062a']; 4.7 []; 4.9 [['/episodes/episode-121.html', '\u06af\u0627\u06cc\u062f\u0644\u0627\u06cc\u0646 \u0631\u0633\u062a\u0648\u0631\u06cc\u0634\u0646\\u200c\u0647\u0627\u06cc \u062e\u0644\u0641\u06cc'], ['/insight/insight-76.html', '\u0627\u0646\u062f\u06cc\u06a9\u0627\u0633\u06cc\u0648\u0646 \u067e\u0633\u062a \u062f\u0631 \u062f\u0646\u062f\u0627\u0646 \u0627\u0646\u062f\u0648\u0634\u062f\u0647'], ['/notecast/episode-47.html', '\u0627\u062b\u0631 \u0641\u0631\u0648\u0644']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'post-and-core', 'after': 'episodes/episode-129', 'why': 'STRONG'}, {'pathway': 'biomimetic', 'after': 'dentai/dentai-27', 'why': 'STRONG'}]"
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
      "sharehub/share-88.html",
      "sharehub/share88-fig1.webp",
      "sharehub/share88-fig2.webp",
      "sharehub/share88-fig3.webp"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/cabinet-enrichment/results.jsonl, .dentcast/des-source-markers.json, .dentcast/queue-frozen-des.json, dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_enrichment.json, dentcast_cabinet_full_catalog.json, index.html, plus/assistant-tags.json, plus/cabinet-papers.json, plus/cabinet-search.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json, sharehub/index.html, sharehub/share-88.html, sharehub/share88-fig1.webp, sharehub/share88-fig2.webp, sharehub/share88-fig3.webp"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
