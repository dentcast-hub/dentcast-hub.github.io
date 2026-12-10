# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-74"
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
    "content_id": "chairside/chairside-74",
    "context": {
      "approvals": [
        {
          "decision": "\u062f\u0646\u0686\u0631 \u0628\u0627\u0644\u0627\u06cc\u06cc \u06a9\u0647 \u0645\u0648\u0642\u0639 \u063a\u0630\u0627 \u062e\u0648\u0631\u062f\u0646 \u0627\u0632 \u062c\u0627 \u062f\u0631\u0645\u06cc\u200c\u0622\u06cc\u062f",
          "evidence": [
            "queue/50-chairside-upper-denture-dislodges-anterior-contact/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/50-chairside-upper-denture-dislodges-anterior-contact/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 07866449c6b591d15adf791f345793fe6b0e49c39549e3c230cd70e9ba97ed4b)",
            "queue/50-chairside-upper-denture-dislodges-anterior-contact/SHA256SUMS (frozen files, sha256 f2a8eff026163c3a7155f52ae0249a27171c8598daad4a9cee27a8e4fb7c90da)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0627 \u062f\u0646\u0686\u0631 \u06a9\u0627\u0645\u0644 \u0628\u0627\u0644\u0627 \u0648 \u0631\u0648\u06a9\u0634\u200c\u0647\u0627\u06cc \u0642\u062f\u0627\u0645 \u067e\u0627\u06cc\u06cc\u0646 \u0627\u0632 \u062c\u0627 \u0627\u0641\u062a\u0627\u062f\u0646 \u062f\u0646\u0686\u0631 \u0645\u0648\u0642\u0639 \u063a\u0630\u0627 \u062e\u0648\u0631\u062f\u0646 \u0634\u06a9\u0627\u06cc\u062a \u062f\u0627\u0631\u062f. \u062f\u0631 \u0645\u0639\u0627\u06cc\u0646\u0647\u060c \u062a\u0645\u0627\u0633 \u067e\u06cc\u0634\u200c\u0631\u0633 \u0648 \u062a\u0645\u0627\u0633\u06cc \u06a9\u0647 \u0641\u0642\u0637 \u062f\u0631 \u0642\u062f\u0627\u0645 \u0627\u0633\u062a \u062f\u06cc\u062f\u0647 \u0634\u062f.",
          "evidence": [
            "queue/50-chairside-upper-denture-dislodges-anterior-contact/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/50-chairside-upper-denture-dislodges-anterior-contact/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 07866449c6b591d15adf791f345793fe6b0e49c39549e3c230cd70e9ba97ed4b)",
            "queue/50-chairside-upper-denture-dislodges-anterior-contact/SHA256SUMS (frozen files, sha256 f2a8eff026163c3a7155f52ae0249a27171c8598daad4a9cee27a8e4fb7c90da)"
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
            "queue/50-chairside-upper-denture-dislodges-anterior-contact/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 07866449c6b591d15adf791f345793fe6b0e49c39549e3c230cd70e9ba97ed4b)",
            "queue/50-chairside-upper-denture-dislodges-anterior-contact/SHA256SUMS (frozen files, sha256 f2a8eff026163c3a7155f52ae0249a27171c8598daad4a9cee27a8e4fb7c90da)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/50-chairside-upper-denture-dislodges-anterior-contact",
          "receipt_sha256": "f05f710ed1c06342f8c764655779e21f33829a3acf7e376e08cc11fa502d11f7",
          "sha256sums": "f2a8eff026163c3a7155f52ae0249a27171c8598daad4a9cee27a8e4fb7c90da",
          "status_sha256": "07866449c6b591d15adf791f345793fe6b0e49c39549e3c230cd70e9ba97ed4b"
        },
        {
          "evidence": [
            "queue/50-chairside-upper-denture-dislodges-anterior-contact/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 07866449c6b591d15adf791f345793fe6b0e49c39549e3c230cd70e9ba97ed4b)",
            "queue/50-chairside-upper-denture-dislodges-anterior-contact/SHA256SUMS (frozen files, sha256 f2a8eff026163c3a7155f52ae0249a27171c8598daad4a9cee27a8e4fb7c90da)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/50-chairside-upper-denture-dislodges-anterior-contact/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/50-chairside-upper-denture-dislodges-anterior-contact/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md (frozen)"
            ],
            "path": "chairside/en/chairside-74.html",
            "status": "ready"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt f05f710ed1c06342f8c764655779e21f33829a3acf7e376e08cc11fa502d11f7)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/50-chairside-upper-denture-dislodges-anterior-contact/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 07866449c6b591d15adf791f345793fe6b0e49c39549e3c230cd70e9ba97ed4b)",
                "queue/50-chairside-upper-denture-dislodges-anterior-contact/SHA256SUMS (frozen files, sha256 f2a8eff026163c3a7155f52ae0249a27171c8598daad4a9cee27a8e4fb7c90da)",
                "mechanical defaults: {\"field\": \"backlinks_47\", \"rule\": \"11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md 4.7 has no frozen back-link with its link text \u2014 none is added\", \"value\": []}; {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/50-chairside-upper-denture-dislodges-anterior-contact/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry None"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/50-chairside-upper-denture-dislodges-anterior-contact/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md verbatim -> chairside/en/chairside-74.html"
              ],
              "scope": "english",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/50-chairside-upper-denture-dislodges-anterior-contact/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/50-chairside-upper-denture-dislodges-anterior-contact/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u0627\u0648\u0631\u062f\u0646\u0686\u0631']; 4.7 []; 4.9 [['/dentai/dentai-35.html', '\u06a9\u0627\u0645\u0628\u06cc\u0646\u06cc\u0634\u0646 \u0633\u0646\u062f\u0631\u0648\u0645'], ['/chairside/chairside-11.html', '\u0646\u0628\u0648\u062f \u0627\u06a9\u0644\u0648\u0698\u0646 \u062e\u0644\u0641\u06cc \u0648 \u0627\u0648\u0631\u062f\u0646\u0686\u0631 \u0641\u06a9 \u0628\u0627\u0644\u0627'], ['/chairside/chairside-34.html', '\u0622\u06cc\u0627 \u062f\u0631\u0645\u0627\u0646 \u0634\u06a9\u0627\u06cc\u062a \u0627\u0635\u0644\u06cc \u0631\u0627 \u0628\u0647\u062a\u0631 \u0645\u06cc\\u200c\u06a9\u0646\u062f\u061f']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'removable-pros', 'after': 'episodes/episode-147-1', 'why': 'STRONG'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/50-chairside-upper-denture-dislodges-anterior-contact/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/chairside/chairside-74.html\">\u062f\u0646\u0686\u0631 \u0628\u0627\u0644\u0627\u06cc\u06cc \u06a9\u0647 \u0645\u0648\u0642\u0639 \u063a\u0630\u0627 \u062e\u0648\u0631\u062f\u0646 \u0627\u0632 \u062c\u0627 \u062f\u0631\u0645\u06cc\\u200c\u0622\u06cc\u062f</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f.', 'dropped': '<li>\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/chairside/chairside-70.html\">\u0631\u0648\u06a9\u0634 \u0631\u0648\u06cc \u062f\u0646\u062f\u0627\u0646\u06cc \u06a9\u0647 \u0647\u0645\u06a9\u0627\u0631 \u062f\u06cc\u06af\u0631\u06cc \u0628\u06cc\u0633 \u0622\u0646 \u0631\u0627 \u0633\u0627\u062e\u062a\u0647 \u0627\u0633\u062a</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f.</li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/50-chairside-upper-denture-dislodges-anterior-contact/05-DES-Fidelity installed by queue_install_des.py (record 4f91df74b902b9a27b05370ef0b7935549b9d9d8d3a45b46b013fa16528aa8f7)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/50-chairside-upper-denture-dislodges-anterior-contact/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/50-chairside-upper-denture-dislodges-anterior-contact/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (50-chairside-upper-denture-dislodges-anterior-contact)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 9a422d0e12b0ea406ca2666b508eea28b1b47f03e6f7a57d2f3b774901980c4a"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u0627\u0648\u0631\u062f\u0646\u0686\u0631']; 4.7 []; 4.9 [['/dentai/dentai-35.html', '\u06a9\u0627\u0645\u0628\u06cc\u0646\u06cc\u0634\u0646 \u0633\u0646\u062f\u0631\u0648\u0645'], ['/chairside/chairside-11.html', '\u0646\u0628\u0648\u062f \u0627\u06a9\u0644\u0648\u0698\u0646 \u062e\u0644\u0641\u06cc \u0648 \u0627\u0648\u0631\u062f\u0646\u0686\u0631 \u0641\u06a9 \u0628\u0627\u0644\u0627'], ['/chairside/chairside-34.html', '\u0622\u06cc\u0627 \u062f\u0631\u0645\u0627\u0646 \u0634\u06a9\u0627\u06cc\u062a \u0627\u0635\u0644\u06cc \u0631\u0627 \u0628\u0647\u062a\u0631 \u0645\u06cc\\u200c\u06a9\u0646\u062f\u061f']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'removable-pros', 'after': 'episodes/episode-147-1', 'why': 'STRONG'}]"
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
      "chairside/chairside-74.html",
      "chairside/cs74-1.webp",
      "chairside/en/chairside-74.html",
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
    "note": "Index-only refresh after staging delivery paths: .dentcast/queue-frozen-des.json, chairside/chairside-74.html, chairside/cs74-1.webp, chairside/en/chairside-74.html, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/assistant-tags.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
