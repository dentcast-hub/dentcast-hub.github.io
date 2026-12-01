# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-64"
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
    "content_id": "chairside/chairside-64",
    "context": {
      "approvals": [
        {
          "decision": "\u0634\u0631\u0648\u0639 \u062f\u0631\u0645\u0627\u0646 \u067e\u0631\u0648\u062a\u0632\u06cc \u0628\u0639\u062f \u0627\u0632 \u0627\u0631\u062a\u0648\u062f\u0646\u0633\u06cc: \u0642\u062f\u0645 \u0627\u0648\u0644 \u0686\u06cc\u0633\u062a\u061f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0639\u062f \u0627\u0632 \u062f\u0648 \u0633\u0627\u0644 \u0648 \u0646\u06cc\u0645 \u0627\u0631\u062a\u0648\u062f\u0646\u0633\u06cc \u0628\u0627 \u067e\u0644\u0646 \u0627\u06a9\u0644\u0648\u0632\u0627\u0644 \u06a9\u062c\u060c \u0631\u06cc\u0634\u0647\u200c\u0647\u0627\u06cc \u0628\u0627\u0642\u06cc\u200c\u0645\u0627\u0646\u062f\u0647 \u062f\u0631 \u062e\u0644\u0641 \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646 \u0648 \u0641\u0636\u0627\u06cc \u0628\u0627\u0632 \u067e\u0634\u062a \u06a9\u0627\u0646\u06cc\u0646 \u0645\u0631\u0627\u062c\u0639\u0647 \u06a9\u0631\u062f. \u0642\u062f\u0645 \u0627\u0648\u0644 \u067e\u06cc\u0634 \u0627\u0632 \u0634\u0631\u0648\u0639 \u062f\u0631\u0645\u0627\u0646 \u067e\u0631\u0648\u062a\u0632\u06cc \u0686\u0647 \u0628\u0648\u062f \u0648 \u062f\u0631\u0645\u0627\u0646 \u0686\u0647 \u0645\u0631\u0627\u062d\u0644\u06cc \u062f\u0627\u0631\u062f\u061f",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "caption",
          "status": "confirmed"
        }
      ],
      "decisions": [
        {
          "attached_paper": "no",
          "challenge": "no",
          "kind": "intake_facts_v1"
        },
        {
          "kind": "ledger_order_v2"
        },
        {
          "kind": "fixed_three_deliveries_v1"
        },
        {
          "kind": "fixed_three_deliveries_v2"
        },
        {
          "answer": "founder approved only question 3; questions 1 and 2 rejected",
          "approved": [
            "\u062f\u0631 \u0628\u0627\u0632\u0633\u0627\u0632\u06cc \u06af\u0633\u062a\u0631\u062f\u0647\u200c\u06cc \u0628\u06cc\u0645\u0627\u0631\u06cc \u0628\u0627 \u067e\u0644\u0646 \u0627\u06a9\u0644\u0648\u0632\u0627\u0644 \u06a9\u062c \u06a9\u0647 \u0627\u0632 \u0641\u06a9 \u0628\u0627\u0644\u0627 \u0634\u0631\u0648\u0639 \u0645\u06cc\u200c\u0634\u0648\u062f\u060c \u0645\u0631\u062c\u0639\u200c\u0647\u0627 \u0628\u0647 \u0686\u0647 \u062a\u0631\u062a\u06cc\u0628\u06cc \u062a\u0639\u06cc\u06cc\u0646 \u0645\u06cc\u200c\u0634\u0648\u0646\u062f\u061f"
          ],
          "kind": "m2_exam_questions"
        },
        {
          "evidence": [
            "first paragraph of chairside/chairside-64.html"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "founder doc first paragraph"
        },
        {
          "english": {
            "evidence": [
              "no English page (Hard Rule 12)"
            ],
            "path": null,
            "status": "exempt"
          },
          "evidence": [
            "built by `close` from the ledger evidence of the steps through C.5.6-b"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "C.4.13: DES COMMENTARY 15/E via isolated claude -p (model claude-opus-5-5, system prompt des-v3.7-knowledge.md sha256 709be964...), des_repair usable 0 repairs, verify --des-text ok; interpretation_fa s3 narrowed by agent (\u0646\u0627\u062a\u0645\u0627\u0645 removed); no fidelity (basket 1)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.14 skipped: ordinary post, not a Challenge (Question 4.9)"
              ],
              "scope": "challenge",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "C.2.4: pillar treatment-planning / subtopic comprehensive-diagnosis (sequencing of interdisciplinary case after ortho; alt: replacing-missing-teeth, rejected: page is about the first step and overall sequence, not tooth replacement choice)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room lists 48 terms with room, none semantically related (all bonding/ceramics/materials); 0 linked",
                "C.4.8: 4.8 applied: \u00ab\u06a9\u0645\u0628\u0648\u062f \u0641\u0636\u0627\u06cc \u0639\u0645\u0648\u062f\u06cc \u0628\u06cc\u0646 \u062f\u0648 \u0641\u06a9\u00bb\u2192insight-57; \u00ab\u0627\u0633\u062a\u0626\u0648\u067e\u0644\u0627\u0633\u062a\u06cc (Osteoplasty)\u00bb\u2192insight-78; \u00ab\u0631\u0648\u06a9\u0634\u200c\u0647\u0627\u06cc \u0645\u0648\u062c\u0648\u062f \u0628\u0631\u062f\u0627\u0634\u062a\u0647 \u0645\u06cc\u200c\u0634\u0648\u0646\u062f\u00bb\u2192chairside-58. Skipped borderline: \u00ab\u067e\u0633\u062a \u0648 \u0631\u0648\u06a9\u0634\u00bb\u2192glossary post-and-core (post+crown not post-and-core concept). No glossary term for occlusal plane/osteoplasty.",
                "C.4.9: 4.9: 3 free slots filled: insight-19, insight-95, chairside-39; skipped: insight-38 (implant-ortho reference), chairside-2, chairside-50 (borderline); now 5/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: questions: \u0627\u0631\u062a\u0648 \u062a\u0645\u0648\u0645 \u0634\u062f\u0647 \u0648\u0644\u06cc \u0641\u0636\u0627 \u0645\u0648\u0646\u062f\u0647 \u067e\u0631\u0648\u062a\u0632 \u0631\u0648 \u0634\u0631\u0648\u0639 \u06a9\u0646\u0645\u061f / \u0641\u0636\u0627\u06cc \u0639\u0645\u0648\u062f\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062e\u0644\u0641\u06cc \u06a9\u0645\u0647\u060c \u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u06a9\u0645\u06a9 \u0645\u06cc\u200c\u06a9\u0646\u0647\u061f / \u0628\u0627\u0632\u0633\u0627\u0632\u06cc \u06a9\u0627\u0645\u0644 \u0628\u0639\u062f \u0627\u0631\u062a\u0648 \u0627\u0632 \u06a9\u062c\u0627 \u0634\u0631\u0648\u0639\u061f / \u0646\u0627\u0645\u0647 \u0628\u0647 \u0627\u0631\u062a\u0648\u062f\u0646\u062a\u06cc\u0633\u062a \u0642\u0628\u0644 \u067e\u0631\u0648\u062a\u0632. Tags reused (no mint): #\u0648\u06cc\u0632\u06cc\u062a #\u062a\u0648\u0627\u0644\u06cc_\u062f\u0631\u0645\u0627\u0646 #\u062f\u0631\u0645\u0627\u0646_\u0628\u06cc\u0646_\u0631\u0634\u062a\u0647_\u0627\u06cc #\u0627\u0631\u062a\u0648\u062f\u0646\u0633\u06cc #\u067e\u0644\u0627\u0646_\u0627\u06a9\u0644\u0648\u0698\u0646 #\u0628\u0627\u0632\u0633\u0627\u0632\u06cc_\u06a9\u0627\u0645\u0644_\u062f\u0647\u0627\u0646 #\u0641\u0636\u0627\u06cc_\u0631\u0633\u062a\u0648\u0631\u06cc\u062a\u06cc\u0648 #\u0628\u0631\u062f\u0627\u0634\u062a_\u062a\u0631\u0645\u06cc\u0645; each has resolving sentence; --reach REACHABLE (visible under #\u067e\u0644\u0627\u0646_\u0627\u06a9\u0644\u0648\u0698\u0646); template has no chip row"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry chairside-64 appended at array end, key parity with chairside-63 asserted; hashtag_ref --sync, --check OK, build_cabinet_papers --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: placed STRONG: treatment-planning after insight/insight-19; fixed-pros after chairside/chairside-50. Not placed: implant-prosthetic, occlusion (third pathway, agent never places); ASK candidates not placed. 4.12-\u0628: 1 founder-approved question r-9136c3e2 written (Q1,Q2 rejected by founder); validate OK",
                "C.5.6-b: bundle-crown-prep (continues fixed-pros): \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside); treatment-planning has no bundle"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-64.html"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "no English page (Hard Rule 12)"
              ],
              "scope": "english",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "pending_questions empty; founder answers recorded as decisions"
              ],
              "scope": "author_approvals",
              "status": "resolved"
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
          "readpack chairside/no/no/commentary/isolated read whole once"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text yes (doc artifact), paper no: normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed once: 659 entries; latest chairside-63 keys type,id,title,caption,hashtags,keywords,page_url,pillar; PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type chairside (founder: \u0648\u06cc\u0632\u06cc\u062a chairside)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number chairside-64 (max 63)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text from founder Claude Docs doc, title founder-supplied"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: 4 founder images (3 intraoral, 1 panoramic) cropped, one rotated 6.5deg, webp cs64-1..4"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no paper attached"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 1 COMMENTARY: founder own case narration, no cited source"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (visit write-up)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "M2 sent; founder: \u0641\u0642\u0637 \u0633\u0648\u0627\u0644 \u06f3 \u062a\u0627\u06cc\u06cc\u062f. Pulse: agent title-only draft"
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.0",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast (module 03 step 0 applies to LiteCast only)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.1",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast-only step",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.2",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast-only step",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast-only step",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast-only step",
        "status": "skipped"
      },
      {
        "evidence": [
          "template chairside/chairside-63.html; git diff --quiet OK"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "clone+patch chairside-64.html; body=founder text verbatim; 4 figures; 3 marked h3 + 2 dc-key; presentation_lint clean; toggle marker already present (0 lang-btn anchors)"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.0.5",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast-only step",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.6",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast-only step",
        "status": "skipped"
      },
      {
        "evidence": [
          "pillar treatment-planning / subtopic comprehensive-diagnosis (sequencing of interdisciplinary case after ortho; alt: replacing-missing-teeth, rejected: page is about the first step and overall sequence, not tooth replacement choice)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "capsules \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/treatment-planning/"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: row \u0648\u06cc\u0632\u06cc\u062a \u06f6\u06f4 added on top"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "all dates 2026-12-01 (5 occurrences: trustline x2 attrs, JSON-LD 3)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet chairside/chairside-63.html OK"
        ],
        "id": "C.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.4.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": "NoteCast-only step",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.5-b",
        "module": "04-taxonomy-and-navigation.md",
        "reason": "NoteCast-only credit step",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": "Promptologist-only step",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.10.1",
        "module": "06-paper-ingestion.md",
        "reason": "no attached paper (Question 4.7)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.10.2",
        "module": "06-paper-ingestion.md",
        "reason": "no attached paper (Question 4.7)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.10.3",
        "module": "06-paper-ingestion.md",
        "reason": "no attached paper (Question 4.7)",
        "status": "skipped"
      },
      {
        "evidence": [
          "DES COMMENTARY 15/E via isolated claude -p (model claude-opus-5-5, system prompt des-v3.7-knowledge.md sha256 709be964...), des_repair usable 0 repairs, verify --des-text ok; interpretation_fa s3 narrowed by agent (\u0646\u0627\u062a\u0645\u0627\u0645 removed); no fidelity (basket 1)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room lists 48 terms with room, none semantically related (all bonding/ceramics/materials); 0 linked"
        ],
        "id": "C.4.7",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.4.7-b",
        "module": "05-semantic-linking.md",
        "reason": "glossary-publish-only back-link step",
        "status": "skipped"
      },
      {
        "evidence": [
          "4.8 applied: \u00ab\u06a9\u0645\u0628\u0648\u062f \u0641\u0636\u0627\u06cc \u0639\u0645\u0648\u062f\u06cc \u0628\u06cc\u0646 \u062f\u0648 \u0641\u06a9\u00bb\u2192insight-57; \u00ab\u0627\u0633\u062a\u0626\u0648\u067e\u0644\u0627\u0633\u062a\u06cc (Osteoplasty)\u00bb\u2192insight-78; \u00ab\u0631\u0648\u06a9\u0634\u200c\u0647\u0627\u06cc \u0645\u0648\u062c\u0648\u062f \u0628\u0631\u062f\u0627\u0634\u062a\u0647 \u0645\u06cc\u200c\u0634\u0648\u0646\u062f\u00bb\u2192chairside-58. Skipped borderline: \u00ab\u067e\u0633\u062a \u0648 \u0631\u0648\u06a9\u0634\u00bb\u2192glossary post-and-core (post+crown not post-and-core concept). No glossary term for occlusal plane/osteoplasty."
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 3 free slots filled: insight-19, insight-95, chairside-39; skipped: insight-38 (implant-ortho reference), chairside-2, chairside-50 (borderline); now 5/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4 authored DefinedTerms #flashcards-c1..c4 in plus/faq-corpus.json; no near-copy of FAQ answers"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "FAQ 4 questions, 3 binary (\u062e\u06cc\u0631 verdicts), 1 open (benefit of ortho letter); standalone, no deixis. 4.12-\u0628: written at 5.6"
        ],
        "id": "C.4.12",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.4.14",
        "module": "09-challenge.md",
        "reason": "ordinary post, not a Challenge (Question 4.9)",
        "status": "skipped"
      },
      {
        "evidence": [
          "questions: \u0627\u0631\u062a\u0648 \u062a\u0645\u0648\u0645 \u0634\u062f\u0647 \u0648\u0644\u06cc \u0641\u0636\u0627 \u0645\u0648\u0646\u062f\u0647 \u067e\u0631\u0648\u062a\u0632 \u0631\u0648 \u0634\u0631\u0648\u0639 \u06a9\u0646\u0645\u061f / \u0641\u0636\u0627\u06cc \u0639\u0645\u0648\u062f\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062e\u0644\u0641\u06cc \u06a9\u0645\u0647\u060c \u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u06a9\u0645\u06a9 \u0645\u06cc\u200c\u06a9\u0646\u0647\u061f / \u0628\u0627\u0632\u0633\u0627\u0632\u06cc \u06a9\u0627\u0645\u0644 \u0628\u0639\u062f \u0627\u0631\u062a\u0648 \u0627\u0632 \u06a9\u062c\u0627 \u0634\u0631\u0648\u0639\u061f / \u0646\u0627\u0645\u0647 \u0628\u0647 \u0627\u0631\u062a\u0648\u062f\u0646\u062a\u06cc\u0633\u062a \u0642\u0628\u0644 \u067e\u0631\u0648\u062a\u0632. Tags reused (no mint): #\u0648\u06cc\u0632\u06cc\u062a #\u062a\u0648\u0627\u0644\u06cc_\u062f\u0631\u0645\u0627\u0646 #\u062f\u0631\u0645\u0627\u0646_\u0628\u06cc\u0646_\u0631\u0634\u062a\u0647_\u0627\u06cc #\u0627\u0631\u062a\u0648\u062f\u0646\u0633\u06cc #\u067e\u0644\u0627\u0646_\u0627\u06a9\u0644\u0648\u0698\u0646 #\u0628\u0627\u0632\u0633\u0627\u0632\u06cc_\u06a9\u0627\u0645\u0644_\u062f\u0647\u0627\u0646 #\u0641\u0636\u0627\u06cc_\u0631\u0633\u062a\u0648\u0631\u06cc\u062a\u06cc\u0648 #\u0628\u0631\u062f\u0627\u0634\u062a_\u062a\u0631\u0645\u06cc\u0645; each has resolving sentence; --reach REACHABLE (visible under #\u067e\u0644\u0627\u0646_\u0627\u06a9\u0644\u0648\u0698\u0646); template has no chip row"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry chairside-64 appended at array end, key parity with chairside-63 asserted; hashtag_ref --sync, --check OK, build_cabinet_papers --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar treatment-planning/comprehensive-diagnosis exists in live PILLARS; capsule /pillar/treatment-planning/ matches"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "placed STRONG: treatment-planning after insight/insight-19; fixed-pros after chairside/chairside-50. Not placed: implant-prosthetic, occlusion (third pathway, agent never places); ASK candidates not placed. 4.12-\u0628: 1 founder-approved question r-9136c3e2 written (Q1,Q2 rejected by founder); validate OK"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundle-crown-prep (continues fixed-pros): \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside); treatment-planning has no bundle"
        ],
        "id": "C.5.6-b",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "C.6: Pulse line and the ten-scope lock (built by close)"
        ],
        "id": "C.6",
        "module": "11-build-and-version.md",
        "reason": null,
        "status": "completed"
      }
    ],
    "target_paths": [
      "chairside/chairside-64.html",
      "chairside/cs64-1.webp",
      "chairside/cs64-2.webp",
      "chairside/cs64-3.webp",
      "chairside/cs64-4.webp",
      "chairside/index.html",
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "index.html",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-64.html, chairside/cs64-1.webp, chairside/cs64-2.webp, chairside/cs64-3.webp, chairside/cs64-4.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
