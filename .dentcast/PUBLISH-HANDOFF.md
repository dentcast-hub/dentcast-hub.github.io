# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-71"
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
    "content_id": "sharehub/share-71",
    "context": {
      "approvals": [
        {
          "decision": "\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0628\u0647\u200c\u0639\u0646\u0648\u0627\u0646 \u067e\u0627\u06cc\u0647\u0654 \u067e\u0627\u0631\u0633\u06cc\u0644 (ICRPD)\u061b \u0686\u0647 \u0632\u0645\u0627\u0646\u06cc \u0648 \u0686\u06af\u0648\u0646\u0647 \u0627\u0632 \u0622\u0646 \u0627\u0633\u062a\u0641\u0627\u062f\u0647 \u06a9\u0646\u06cc\u0645\u061f",
          "evidence": [
            "queue/43-sharehub-implant-surveyed-crown-rpd/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/43-sharehub-implant-surveyed-crown-rpd/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 0683a61fb7198afb622374897bcb8520c0ed493bf87f1d2608319264a6d5e33d)",
            "queue/43-sharehub-implant-surveyed-crown-rpd/SHA256SUMS (frozen files, sha256 54d695f951848fbf0418b1eafb0cdced0bcea4de44cc077cae0d0830c0bbde69)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0631\u0648\u06a9\u0634 \u0633\u0648\u0631\u0648\u06cc\u200c\u0634\u062f\u0647\u0654 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0686\u0647 \u0632\u0645\u0627\u0646\u06cc \u067e\u0627\u06cc\u0647\u0654 \u0645\u0646\u0627\u0633\u0628\u06cc \u0628\u0631\u0627\u06cc \u067e\u0627\u0631\u0633\u06cc\u0644 \u0627\u0633\u062a \u0648 \u0645\u062d\u0644 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u060c \u0637\u0631\u0627\u062d\u06cc \u067e\u0631\u0648\u062a\u0632 \u0648 \u0646\u06af\u0647\u062f\u0627\u0631\u06cc \u0631\u0627 \u0686\u0637\u0648\u0631 \u0628\u0627\u06cc\u062f \u0628\u0631\u0646\u0627\u0645\u0647\u200c\u0631\u06cc\u0632\u06cc \u06a9\u0631\u062f\u061f \u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc \u0628\u0631 \u067e\u0627\u06cc\u0647\u0654 \u06cc\u06a9 \u0645\u0631\u0648\u0631 \u0633\u06cc\u0633\u062a\u0645\u0627\u062a\u06cc\u06a9 \u06f2\u06f0\u06f2\u06f4.",
          "evidence": [
            "queue/43-sharehub-implant-surveyed-crown-rpd/02-\u0639\u0646\u0648\u0627\u0646-\u06a9\u067e\u0634\u0646.md",
            "queue/43-sharehub-implant-surveyed-crown-rpd/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 0683a61fb7198afb622374897bcb8520c0ed493bf87f1d2608319264a6d5e33d)",
            "queue/43-sharehub-implant-surveyed-crown-rpd/SHA256SUMS (frozen files, sha256 54d695f951848fbf0418b1eafb0cdced0bcea4de44cc077cae0d0830c0bbde69)"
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
            "queue/43-sharehub-implant-surveyed-crown-rpd/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 0683a61fb7198afb622374897bcb8520c0ed493bf87f1d2608319264a6d5e33d)",
            "queue/43-sharehub-implant-surveyed-crown-rpd/SHA256SUMS (frozen files, sha256 54d695f951848fbf0418b1eafb0cdced0bcea4de44cc077cae0d0830c0bbde69)"
          ],
          "kind": "queue_approvals_v1",
          "queue_ref": "queue/43-sharehub-implant-surveyed-crown-rpd",
          "receipt_sha256": "90bce7e05b4315411d0c6147131948a6d028d97712c473dca1b69d8397d9463c",
          "sha256sums": "54d695f951848fbf0418b1eafb0cdced0bcea4de44cc077cae0d0830c0bbde69",
          "status_sha256": "0683a61fb7198afb622374897bcb8520c0ed493bf87f1d2608319264a6d5e33d"
        },
        {
          "evidence": [
            "queue/43-sharehub-implant-surveyed-crown-rpd/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 0683a61fb7198afb622374897bcb8520c0ed493bf87f1d2608319264a6d5e33d)",
            "queue/43-sharehub-implant-surveyed-crown-rpd/SHA256SUMS (frozen files, sha256 54d695f951848fbf0418b1eafb0cdced0bcea4de44cc077cae0d0830c0bbde69)"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "queue/43-sharehub-implant-surveyed-crown-rpd/01-\u0645\u062a\u0646.md (frozen; its opening paragraph was approved in preparation)"
        },
        {
          "english": {
            "evidence": [
              "queue/43-sharehub-implant-surveyed-crown-rpd/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md (frozen)"
            ],
            "path": "sharehub/en/share-71.html",
            "status": "ready"
          },
          "evidence": [
            "generated by tools/queue_ledger.py from the frozen item (receipt 90bce7e05b4315411d0c6147131948a6d028d97712c473dca1b69d8397d9463c)"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "queue/43-sharehub-implant-surveyed-crown-rpd/00-\u0648\u0636\u0639\u06cc\u062a.md (founder approvals table, sha256 0683a61fb7198afb622374897bcb8520c0ed493bf87f1d2608319264a6d5e33d)",
                "queue/43-sharehub-implant-surveyed-crown-rpd/SHA256SUMS (frozen files, sha256 54d695f951848fbf0418b1eafb0cdced0bcea4de44cc077cae0d0830c0bbde69)",
                "mechanical defaults: {\"field\": \"pathway\", \"rule\": \"mechanical pathway rule\", \"value\": null}; {\"field\": \"landing_credit\", \"rule\": \"no \u00ab\u0641\u0647\u0631\u0633\u062a \u0645\u0631\u0648\u0631 \u0645\u0646\u0627\u0628\u0639\u00bb line in 07: the landing row credits the founder\", \"value\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\"}; {\"field\": \"author\", \"rule\": \"the author/source of the latest sharehub brain entry\", \"value\": {\"name\": \"\u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646\", \"source\": \"https://dentcast.org\"}}"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/43-sharehub-implant-surveyed-crown-rpd/09-\u06a9\u0644\u06cc\u062f\u0648\u0627\u0698\u0647\u200c\u0647\u0627.md; brain entry /sharehub/share-71.html"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/43-sharehub-implant-surveyed-crown-rpd/06-\u0627\u0646\u06af\u0644\u06cc\u0633\u06cc.md verbatim -> sharehub/en/share-71.html"
              ],
              "scope": "english",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/43-sharehub-implant-surveyed-crown-rpd/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md list; hashtag_ref.py --sync/--check passed"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/43-sharehub-implant-surveyed-crown-rpd/11-\u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc-\u06af\u0644\u0627\u0633\u0631\u06cc.md; applied ['\u0627\u0648\u0631\u062f\u0646\u0686\u0631', '\u0622\u0646\u062f\u0631\u06a9\u0627\u062a', '\u0631\u0648\u06a9\u0634 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a', '\u067e\u0631\u06cc\\u200c\u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u0627\u06cc\u062a\u06cc\u0633']; 4.7 [{'term': 'undercut', 'added': '\u0631\u0648\u06a9\u0634 \u0633\u0648\u0631\u0648\u06cc\\u200c\u0634\u062f\u0647\u0654 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062f\u0631 \u067e\u0627\u0631\u0633\u06cc\u0644'}]; 4.9 [['/episodes/episode-126-1.html', '\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06cc\u0627 \u067e\u0627\u0631\u0633\u06cc\u0644 \u062f\u0631 \u0627\u0646\u062a\u0647\u0627\u06cc \u0622\u0632\u0627\u062f'], ['/sharehub/share-55.html', '\u0637\u0631\u0627\u062d\u06cc RPD \u062f\u0631 \u0639\u0635\u0631 \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644'], ['/episodes/episode-147-6.html', '\u0635\u0641\u0631 \u062a\u0627 \u0635\u062f \u0627\u0648\u0631\u062f\u0646\u0686\u0631\u0647\u0627']]"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "pathway_place.py mechanical rule: [{'pathway': 'fixed-pros', 'after': 'chairside/chairside-40', 'why': 'top candidate (mechanical default)'}]"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/43-sharehub-implant-surveyed-crown-rpd/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q5; seven-line rotation {'added': '<a href=\"/sharehub/share-71.html\">\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0628\u0647\\u200c\u0639\u0646\u0648\u0627\u0646 \u067e\u0627\u06cc\u0647\u0654 \u067e\u0627\u0631\u0633\u06cc\u0644 (ICRPD)\u061b \u0686\u0647 \u0632\u0645\u0627\u0646\u06cc \u0648 \u0686\u06af\u0648\u0646\u0647 \u0627\u0632 \u0622\u0646 \u0627\u0633\u062a\u0641\u0627\u062f\u0647 \u06a9\u0646\u06cc\u0645\u061f</a>', 'dropped': '<li>\u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=\"/chairside/chairside-71.html\">\u0648\u0642\u062a\u06cc \u0628\u06cc\u0645\u0627\u0631 \u0641\u0642\u0637 \u0628\u0627 \u06af\u0648\u06cc\u0634 \u062e\u0648\u062f\u0634 \u0631\u0627\u062d\u062a \u0635\u062d\u0628\u062a \u0646\u0645\u06cc\\u200c\u06a9\u0646\u062f</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f.</li>'}"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/43-sharehub-implant-surveyed-crown-rpd/05-DES-Fidelity installed by queue_install_des.py (record 7aab5badac27d6b8d880206988fe9967b38904cd087521af2d8496f773145926)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/43-sharehub-implant-surveyed-crown-rpd/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md pillar/subtopic (brain entry written by queue_apply)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "queue/43-sharehub-implant-surveyed-crown-rpd/07-\u0648\u0631\u0648\u062f\u06cc\u200c\u0647\u0627.md Q4.9: not a Challenge (the queue lane refuses Challenge items)"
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
          "queue_manifest check complete; dry run clean (43-sharehub-implant-surveyed-crown-rpd)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "queue_apply receipt sha256 5579308511c5d9333030335ce0351c8bfac33e44ba16e95664797c882290fbad"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 ['\u0627\u0648\u0631\u062f\u0646\u0686\u0631', '\u0622\u0646\u062f\u0631\u06a9\u0627\u062a', '\u0631\u0648\u06a9\u0634 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a', '\u067e\u0631\u06cc\\u200c\u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u0627\u06cc\u062a\u06cc\u0633']; 4.7 [{'term': 'undercut', 'added': '\u0631\u0648\u06a9\u0634 \u0633\u0648\u0631\u0648\u06cc\\u200c\u0634\u062f\u0647\u0654 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062f\u0631 \u067e\u0627\u0631\u0633\u06cc\u0644'}]; 4.9 [['/episodes/episode-126-1.html', '\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06cc\u0627 \u067e\u0627\u0631\u0633\u06cc\u0644 \u062f\u0631 \u0627\u0646\u062a\u0647\u0627\u06cc \u0622\u0632\u0627\u062f'], ['/sharehub/share-55.html', '\u0637\u0631\u0627\u062d\u06cc RPD \u062f\u0631 \u0639\u0635\u0631 \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644'], ['/episodes/episode-147-6.html', '\u0635\u0641\u0631 \u062a\u0627 \u0635\u062f \u0627\u0648\u0631\u062f\u0646\u0686\u0631\u0647\u0627']]"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways [{'pathway': 'fixed-pros', 'after': 'chairside/chairside-40', 'why': 'top candidate (mechanical default)'}]"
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
      "glossary/undercut.html",
      "index.html",
      "plus/assistant-tags.json",
      "plus/cabinet-papers.json",
      "plus/cabinet-search.json",
      "plus/content-index.json",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json",
      "sharehub/en/share-71.html",
      "sharehub/index.html",
      "sharehub/share-71.html"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/cabinet-enrichment/results.jsonl, .dentcast/queue-frozen-des.json, dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_enrichment.json, dentcast_cabinet_full_catalog.json, glossary/undercut.html, index.html, plus/assistant-tags.json, plus/cabinet-papers.json, plus/cabinet-search.json, plus/content-index.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json, sharehub/en/share-71.html, sharehub/index.html, sharehub/share-71.html"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
