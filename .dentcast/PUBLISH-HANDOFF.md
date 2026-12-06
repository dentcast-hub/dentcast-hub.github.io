# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-67"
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
    "content_id": "chairside/chairside-67",
    "context": {
      "approvals": [
        {
          "decision": "\u062c\u0631\u0627\u062d\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c \u062f\u0631 \u0645\u062c\u0627\u0648\u0631\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a",
          "evidence": [
            "queue/44-chairside-crown-lengthening-adjacent-implant/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/44-chairside-crown-lengthening-adjacent-implant/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 15129a5229bdbe0f2aaf9d75ae48a59a523ddc59650de9fe6c5091d252b09e28)",
            "queue/44-chairside-crown-lengthening-adjacent-implant/SHA256SUMS (frozen files, sha256 29993842eedac2e44ab4951b49ebae9f53c5d090c33a51a2977ddda13f70a46a)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u062f\u0646\u062f\u0627\u0646 \u06f4 \u0628\u0631\u0627\u06cc \u062f\u0627\u0634\u062a\u0646 \u0641\u0631\u0648\u0644 \u06a9\u0627\u0641\u06cc \u0628\u0647 \u062c\u0631\u0627\u062d\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c \u0646\u06cc\u0627\u0632 \u062f\u0627\u0634\u062a\u060c \u0627\u0645\u0627 \u062f\u0631 \u0645\u062c\u0627\u0648\u0631\u062a \u0622\u0646 \u06cc\u06a9 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0628\u0648\u062f. \u0648\u0642\u062a\u06cc \u062e\u0648\u062f \u062f\u0646\u062f\u0627\u0646 \u0627\u062c\u0627\u0632\u0647\u200c\u06cc CL \u0631\u0627 \u0645\u06cc\u200c\u062f\u0647\u062f\u060c \u0686\u0647 \u0686\u06cc\u0632\u06cc \u0645\u0645\u06a9\u0646 \u0627\u0633\u062a \u0622\u0646 \u0631\u0627 \u0646\u0627\u0645\u0645\u06a9\u0646 \u06a9\u0646\u062f\u061f",
          "evidence": [
            "queue/44-chairside-crown-lengthening-adjacent-implant/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/44-chairside-crown-lengthening-adjacent-implant/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 15129a5229bdbe0f2aaf9d75ae48a59a523ddc59650de9fe6c5091d252b09e28)",
            "queue/44-chairside-crown-lengthening-adjacent-implant/SHA256SUMS (frozen files, sha256 29993842eedac2e44ab4951b49ebae9f53c5d090c33a51a2977ddda13f70a46a)"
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
            "queue/44-chairside-crown-lengthening-adjacent-implant/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 15129a5229bdbe0f2aaf9d75ae48a59a523ddc59650de9fe6c5091d252b09e28)",
            "queue/44-chairside-crown-lengthening-adjacent-implant/SHA256SUMS (frozen files, sha256 29993842eedac2e44ab4951b49ebae9f53c5d090c33a51a2977ddda13f70a46a)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/44-chairside-crown-lengthening-adjacent-implant",
          "receipt_sha256": "e6713e90a6f96cde37833389a5a30faaaba81862334fdf4668a6bd1e4c7f09f1",
          "sha256sums": "29993842eedac2e44ab4951b49ebae9f53c5d090c33a51a2977ddda13f70a46a",
          "status_sha256": "15129a5229bdbe0f2aaf9d75ae48a59a523ddc59650de9fe6c5091d252b09e28"
        },
        {
          "evidence": [
            "queue/44-chairside-crown-lengthening-adjacent-implant/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 15129a5229bdbe0f2aaf9d75ae48a59a523ddc59650de9fe6c5091d252b09e28)",
            "queue/44-chairside-crown-lengthening-adjacent-implant/SHA256SUMS (frozen files, sha256 29993842eedac2e44ab4951b49ebae9f53c5d090c33a51a2977ddda13f70a46a)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/44-chairside-crown-lengthening-adjacent-implant/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/44-chairside-crown-lengthening-adjacent-implant/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md (frozen)"
            ],
            "path": "chairside/en/chairside-67.html",
            "status": "ready"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt e6713e90a6f96cde37833389a5a30faaaba81862334fdf4668a6bd1e4c7f09f1)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/44-chairside-crown-lengthening-adjacent-implant/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 15129a5229bdbe0f2aaf9d75ae48a59a523ddc59650de9fe6c5091d252b09e28)",
                "queue/44-chairside-crown-lengthening-adjacent-implant/SHA256SUMS (frozen files, sha256 29993842eedac2e44ab4951b49ebae9f53c5d090c33a51a2977ddda13f70a46a)",
                "mechanical defaults: {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/44-chairside-crown-lengthening-adjacent-implant/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry None"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/44-chairside-crown-lengthening-adjacent-implant/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md verbatim -> chairside/en/chairside-67.html"
              ],
              "scope": "english",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/44-chairside-crown-lengthening-adjacent-implant/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/44-chairside-crown-lengthening-adjacent-implant/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u0641\u0631\u0648\u0644', '\u062c\u0631\u0627\u062d\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c']; 4.7 []; 4.9 [['/chairside/chairside-6.html', '\u0645\u062d\u062f\u0648\u062f\u06cc\u062a \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c \u0648 \u0641\u0648\u0631\u06a9\u0627'], ['/chairside/chairside-16.html', '\u0647\u0632\u06cc\u0646\u0647\u0654 \u0627\u0633\u062a\u062e\u0648\u0627\u0646\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c'], ['/episodes/episode-75.html', '\u0645\u0642\u0627\u06cc\u0633\u0647\u0654 DME \u0648 CL']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'treatment-planning', 'after': 'chairside/chairside-16', 'why': 'STRONG'}, {'pathway': 'fixed-pros', 'after': 'chairside/chairside-62', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/44-chairside-crown-lengthening-adjacent-implant/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/chairside/chairside-67.html\">\u062c\u0631\u0627\u062d\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c \u062f\u0631 \u0645\u062c\u0627\u0648\u0631\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f.', 'dropped': '<li><a href=\"/sharehub/share-67.html\">\u0627\u06a9\u0644\u0648\u0698\u0646 \u0631\u0627 \u0628\u0627 \u0686\u0647 \u0627\u0628\u0632\u0627\u0631\u06cc \u0628\u0631\u0631\u0633\u06cc \u06a9\u0646\u06cc\u0645\u061f</a></li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/44-chairside-crown-lengthening-adjacent-implant/05-DES-Fidelity installed by queue_install_des.py (record a70799dcc603032089b1843667eacd41b5dc68eb5af4099f874e7f445872ad7e)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/44-chairside-crown-lengthening-adjacent-implant/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/44-chairside-crown-lengthening-adjacent-implant/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (44-chairside-crown-lengthening-adjacent-implant)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 060412c3158d1bbcc180d4217efcc32faf3de939755805c97ad0aff8a7f4b524"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u0641\u0631\u0648\u0644', '\u062c\u0631\u0627\u062d\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c']; 4.7 []; 4.9 [['/chairside/chairside-6.html', '\u0645\u062d\u062f\u0648\u062f\u06cc\u062a \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c \u0648 \u0641\u0648\u0631\u06a9\u0627'], ['/chairside/chairside-16.html', '\u0647\u0632\u06cc\u0646\u0647\u0654 \u0627\u0633\u062a\u062e\u0648\u0627\u0646\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c'], ['/episodes/episode-75.html', '\u0645\u0642\u0627\u06cc\u0633\u0647\u0654 DME \u0648 CL']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'treatment-planning', 'after': 'chairside/chairside-16', 'why': 'STRONG'}, {'pathway': 'fixed-pros', 'after': 'chairside/chairside-62', 'why': 'STRONG'}]"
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
      "chairside/chairside-67.html",
      "chairside/cs67-1.webp",
      "chairside/en/chairside-67.html",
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
    "note": "Index-only refresh after staging delivery paths: .dentcast/queue-frozen-des.json, chairside/chairside-67.html, chairside/cs67-1.webp, chairside/en/chairside-67.html, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/assistant-tags.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
