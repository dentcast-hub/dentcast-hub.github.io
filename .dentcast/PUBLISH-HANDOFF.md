# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-81"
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
    "content_id": "sharehub/share-81",
    "context": {
      "approvals": [
        {
          "decision": "\u0647\u0645\u200c\u0631\u0646\u06af \u06a9\u0631\u062f\u0646 \u0631\u0648\u06a9\u0634 \u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627 \u0628\u0627 \u0644\u0645\u06cc\u0646\u06cc\u062a: \u0686\u0631\u0627 \u067e\u0631\u0633\u0644\u0646 PFM \u0627\u0646\u062a\u062e\u0627\u0628 \u062f\u0631\u0633\u062a\u06cc \u0646\u06cc\u0633\u062a\u061f",
          "evidence": [
            "queue/59-sharehub-zirconia-laminate-shared-porcelain/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/59-sharehub-zirconia-laminate-shared-porcelain/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 951b3a70be385f32123e044a88acef1eba0687c24df895f63bdcb2261eeba202)",
            "queue/59-sharehub-zirconia-laminate-shared-porcelain/SHA256SUMS (frozen files, sha256 c9cb2480263de2fec476ba0998eb972120c77dc3850fcf9b96a36a029da71240)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0648\u0642\u062a\u06cc \u0631\u0648\u06a9\u0634 \u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627 \u0648 \u0644\u0645\u06cc\u0646\u06cc\u062a \u06a9\u0646\u0627\u0631 \u0647\u0645 \u0628\u0627 \u06cc\u06a9 \u067e\u0631\u0633\u0644\u0646 \u0645\u0634\u062a\u0631\u06a9 \u0633\u0627\u062e\u062a\u0647 \u0645\u06cc\u200c\u0634\u0648\u0646\u062f\u060c \u0686\u0631\u0627 \u067e\u0631\u0633\u0644\u0646 PFM \u0631\u0648\u06cc \u06a9\u0648\u0631 \u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627 \u0645\u0645\u06a9\u0646 \u0627\u0633\u062a \u062a\u0631\u06a9 \u0628\u062e\u0648\u0631\u062f \u0648 \u0686\u0647 \u067e\u0631\u0633\u0644\u0646\u06cc \u0628\u0627\u06cc\u062f \u0627\u0646\u062a\u062e\u0627\u0628 \u0634\u0648\u062f\u061f \u0646\u0642\u0634 \u0636\u0631\u06cc\u0628 \u0627\u0646\u0628\u0633\u0627\u0637 \u062d\u0631\u0627\u0631\u062a\u06cc (CTE).",
          "evidence": [
            "queue/59-sharehub-zirconia-laminate-shared-porcelain/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/59-sharehub-zirconia-laminate-shared-porcelain/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 951b3a70be385f32123e044a88acef1eba0687c24df895f63bdcb2261eeba202)",
            "queue/59-sharehub-zirconia-laminate-shared-porcelain/SHA256SUMS (frozen files, sha256 c9cb2480263de2fec476ba0998eb972120c77dc3850fcf9b96a36a029da71240)"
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
            "queue/59-sharehub-zirconia-laminate-shared-porcelain/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 951b3a70be385f32123e044a88acef1eba0687c24df895f63bdcb2261eeba202)",
            "queue/59-sharehub-zirconia-laminate-shared-porcelain/SHA256SUMS (frozen files, sha256 c9cb2480263de2fec476ba0998eb972120c77dc3850fcf9b96a36a029da71240)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/59-sharehub-zirconia-laminate-shared-porcelain",
          "receipt_sha256": "b77961e10f553d7b77f229deff17c8a3195d637ce67777b7146d655ec8de2092",
          "sha256sums": "c9cb2480263de2fec476ba0998eb972120c77dc3850fcf9b96a36a029da71240",
          "status_sha256": "951b3a70be385f32123e044a88acef1eba0687c24df895f63bdcb2261eeba202"
        },
        {
          "evidence": [
            "queue/59-sharehub-zirconia-laminate-shared-porcelain/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 951b3a70be385f32123e044a88acef1eba0687c24df895f63bdcb2261eeba202)",
            "queue/59-sharehub-zirconia-laminate-shared-porcelain/SHA256SUMS (frozen files, sha256 c9cb2480263de2fec476ba0998eb972120c77dc3850fcf9b96a36a029da71240)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/59-sharehub-zirconia-laminate-shared-porcelain/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/59-sharehub-zirconia-laminate-shared-porcelain: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
            ],
            "path": null,
            "status": "exempt"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt b77961e10f553d7b77f229deff17c8a3195d637ce67777b7146d655ec8de2092)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/59-sharehub-zirconia-laminate-shared-porcelain/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 951b3a70be385f32123e044a88acef1eba0687c24df895f63bdcb2261eeba202)",
                "queue/59-sharehub-zirconia-laminate-shared-porcelain/SHA256SUMS (frozen files, sha256 c9cb2480263de2fec476ba0998eb972120c77dc3850fcf9b96a36a029da71240)",
                "mechanical defaults: {\"field\": \"catalog\", \"rule\": \"04-\u0645\u0646\u0628\u0639/\u0645\u0646\u0627\u0628\u0639.md holds no frozen catalog entry\", \"value\": [{\"skip\": \"catalog Part 2 fields are not frozen in the item; nothing is written to the catalog (a follow-up for the founder, never a publish-day guess)\"}]}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}; {\"field\": \"landing_credit\", \"rule\": \"no \u00ab\u0641\u0647\u0631\u0633\u062a \u0645\u0631\u0648\u0631 \u0645\u0646\u0627\u0628\u0639\u00bb line in 07: the landing row credits the founder\", \"value\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\"}; {\"field\": \"author\", \"rule\": \"the author/source of the latest sharehub brain entry\", \"value\": {\"name\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\", \"source\": \"https://dentcast.org\"}}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/59-sharehub-zirconia-laminate-shared-porcelain/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry /sharehub/share-81.html"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/59-sharehub-zirconia-laminate-shared-porcelain: no 06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md, Persian-only publication (Hard Rule 12)"
              ],
              "scope": "english",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "queue/59-sharehub-zirconia-laminate-shared-porcelain/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/59-sharehub-zirconia-laminate-shared-porcelain/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627', '\u0644\u0645\u06cc\u0646\u06cc\u062a', '\u0644\u06cc\u062a\u06cc\u0648\u0645 \u062f\u06cc\\u200c\u0633\u06cc\u0644\u06cc\u06a9\u0627\u062a']; 4.7 [{'term': 'dental-ceramics', 'added': '\u0647\u0645\\u200c\u0631\u0646\u06af \u06a9\u0631\u062f\u0646 \u0631\u0648\u06a9\u0634 \u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627 \u0628\u0627 \u0644\u0645\u06cc\u0646\u06cc\u062a: \u0627\u0646\u062a\u062e\u0627\u0628 \u067e\u0631\u0633\u0644\u0646'}]; 4.9 [['/insight/insight-107.html', '\u062a\u063a\u06cc\u06cc\u0631 \u0631\u0646\u06af \u0631\u0648\u06a9\u0634 \u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627 \u0628\u0627 \u0633\u0645\u0627\u0646 \u0645\u0648\u0642\u062a\u061b \u0686\u0631\u0627 \u0631\u0646\u06af \u0631\u0648\u06a9\u0634 \u0628\u0627 \u0644\u0645\u06cc\u0646\u06cc\u062a \u0647\u0645\u0627\u0647\u0646\u06af \u0646\u06cc\u0633\u062a\u061f'], ['/insight/insight-92.html', '\u062a\u0637\u0627\u0628\u0642 \u0631\u0646\u06af \u0644\u0645\u06cc\u0646\u06cc\u062a \u0648 \u0631\u0648\u06a9\u0634 \u062f\u0631 \u06cc\u06a9 \u06a9\u06cc\u0633: \u062d\u0644 \u0645\u0631\u062d\u0644\u0647\\u200c\u0627\u06cc \u0645\u0633\u0626\u0644\u0647'], ['/episodes/episode-123-4.html', '\u0641\u0648\u0644\\u200c\u0645\u0627\u0648\u0633 \u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627: \u0648\u0646\u06cc\u0631 \u0634\u062f\u0647 \u06cc\u0627 \u0645\u0648\u0646\u0648\u0644\u06cc\u062a\u06cc\u06a9\u061f']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'ceramics', 'after': 'insight/insight-107', 'why': 'STRONG'}, {'pathway': 'fixed-pros', 'after': 'insight/insight-107', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/59-sharehub-zirconia-laminate-shared-porcelain/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '<a href=\"/sharehub/share-81.html\">\u0647\u0645\\u200c\u0631\u0646\u06af \u06a9\u0631\u062f\u0646 \u0631\u0648\u06a9\u0634 \u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627 \u0628\u0627 \u0644\u0645\u06cc\u0646\u06cc\u062a: \u0686\u0631\u0627 \u067e\u0631\u0633\u0644\u0646 PFM \u0627\u0646\u062a\u062e\u0627\u0628 \u062f\u0631\u0633\u062a\u06cc \u0646\u06cc\u0633\u062a\u061f</a>', 'dropped': '<li>\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/chairside/chairside-80.html\">\u06a9\u0627\u0646\u06cc\u0646\u06cc \u06a9\u0647 \u062f\u0631 \u062d\u0627\u0644\u062a \u0627\u0633\u062a\u0631\u0627\u062d\u062a \u062f\u06cc\u062f\u0647 \u0645\u06cc\\u200c\u0634\u0648\u062f</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f</li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/59-sharehub-zirconia-laminate-shared-porcelain/05-DES-Fidelity installed by queue_install_des.py (record 4f10327d70a279bc671c8ab797c8f92b22e295bf208f887233ebfa19114be12c)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/59-sharehub-zirconia-laminate-shared-porcelain/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/59-sharehub-zirconia-laminate-shared-porcelain/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (59-sharehub-zirconia-laminate-shared-porcelain)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 15c17158f92fbe5e90fe19d3aae06ab11f3fdf84d69868c4104362d439a0218d"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627', '\u0644\u0645\u06cc\u0646\u06cc\u062a', '\u0644\u06cc\u062a\u06cc\u0648\u0645 \u062f\u06cc\\u200c\u0633\u06cc\u0644\u06cc\u06a9\u0627\u062a']; 4.7 [{'term': 'dental-ceramics', 'added': '\u0647\u0645\\u200c\u0631\u0646\u06af \u06a9\u0631\u062f\u0646 \u0631\u0648\u06a9\u0634 \u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627 \u0628\u0627 \u0644\u0645\u06cc\u0646\u06cc\u062a: \u0627\u0646\u062a\u062e\u0627\u0628 \u067e\u0631\u0633\u0644\u0646'}]; 4.9 [['/insight/insight-107.html', '\u062a\u063a\u06cc\u06cc\u0631 \u0631\u0646\u06af \u0631\u0648\u06a9\u0634 \u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627 \u0628\u0627 \u0633\u0645\u0627\u0646 \u0645\u0648\u0642\u062a\u061b \u0686\u0631\u0627 \u0631\u0646\u06af \u0631\u0648\u06a9\u0634 \u0628\u0627 \u0644\u0645\u06cc\u0646\u06cc\u062a \u0647\u0645\u0627\u0647\u0646\u06af \u0646\u06cc\u0633\u062a\u061f'], ['/insight/insight-92.html', '\u062a\u0637\u0627\u0628\u0642 \u0631\u0646\u06af \u0644\u0645\u06cc\u0646\u06cc\u062a \u0648 \u0631\u0648\u06a9\u0634 \u062f\u0631 \u06cc\u06a9 \u06a9\u06cc\u0633: \u062d\u0644 \u0645\u0631\u062d\u0644\u0647\\u200c\u0627\u06cc \u0645\u0633\u0626\u0644\u0647'], ['/episodes/episode-123-4.html', '\u0641\u0648\u0644\\u200c\u0645\u0627\u0648\u0633 \u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627: \u0648\u0646\u06cc\u0631 \u0634\u062f\u0647 \u06cc\u0627 \u0645\u0648\u0646\u0648\u0644\u06cc\u062a\u06cc\u06a9\u061f']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'ceramics', 'after': 'insight/insight-107', 'why': 'STRONG'}, {'pathway': 'fixed-pros', 'after': 'insight/insight-107', 'why': 'STRONG'}]"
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
      "glossary/dental-ceramics.html",
      "index.html",
      "plus/assistant-tags.json",
      "plus/content-index.json",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json",
      "sharehub/index.html",
      "sharehub/share-81.html",
      "sharehub/share81-fig1.webp",
      "sharehub/share81-fig2.webp",
      "sharehub/share81-fig3.webp",
      "sharehub/share81-fig4.webp"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/queue-frozen-des.json, dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_full_catalog.json, glossary/dental-ceramics.html, index.html, plus/assistant-tags.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json, sharehub/index.html, sharehub/share-81.html, sharehub/share81-fig1.webp, sharehub/share81-fig2.webp, sharehub/share81-fig3.webp, sharehub/share81-fig4.webp"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
