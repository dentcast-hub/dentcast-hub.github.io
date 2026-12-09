# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "insight/insight-126"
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
    "category": "clinical",
    "content_id": "insight/insight-126",
    "context": {
      "approvals": [
        {
          "decision": "\u0641\u0631\u0645 \u06a9\u0627\u0646\u06cc\u0646 \u0631\u0648\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u061b \u0627\u0647\u0645\u06cc\u062a \u062c\u0647\u062a \u0631\u06cc\u062c \u0644\u0628\u06cc\u0627\u0644",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u062f\u0631 \u0631\u0648\u06a9\u0634 \u067e\u062a\u0631\u0646 \u06a9\u0627\u0646\u06cc\u0646 \u0631\u0648\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u060c \u0631\u06cc\u062c \u0644\u0628\u06cc\u0627\u0644 \u0639\u0645\u0648\u062f\u06cc \u062a\u0627\u062c \u0631\u0627 \u0628\u062f\u0648\u0646 \u0634\u06cc\u0628 \u0645\u0632\u06cc\u0627\u0644\u06cc \u0648 \u0646\u0627\u0647\u0645\u0627\u0647\u0646\u06af \u0628\u0627 \u0642\u0648\u0633 \u0646\u0634\u0627\u0646 \u0645\u06cc\u200c\u062f\u0647\u062f\u061b \u0645\u0639\u06cc\u0627\u0631 \u0627\u0635\u0644\u0627\u062d\u060c \u0634\u06cc\u0628 \u06a9\u0627\u0646\u06cc\u0646 \u062f\u0631 \u0686\u06cc\u062f\u0645\u0627\u0646 \u067e\u0631\u0648\u062a\u0632 \u06a9\u0627\u0645\u0644 \u0627\u0633\u062a.",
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
          "decision": "founder approved question 1 verbatim, rejected question 2 (\u00ab\u0641\u0641\u0637 \u0633\u0648\u0627\u0644 \u06cc\u06a9 \u062e\u0648\u0628\u0647 \u0648 \u062a\u0627\u06cc\u06cc\u062f\u0647\u00bb)",
          "evidence": [
            "founder chat reply to M2"
          ],
          "kind": "exam_questions_m2"
        },
        {
          "evidence": [
            "first paragraph of insight/insight-126.html"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "the founder's own first paragraph (intake text)"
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
                "C.4.13: DES COMMENTARY: des_commentary_block.py -> claude -p (empty dir, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964..., no tools, model claude-opus-5-5) -> des_repair.py (no repairs, no unverified quotes) -> verify_publish --des-text ok, des_record_guard ok; score 15 band E; interpretation_fa: \u00ab\u0627\u062f\u0628\u06cc\u0627\u062a\u00bb->\u00ab\u0645\u0646\u0627\u0628\u0639 \u0639\u0644\u0645\u06cc\u00bb fixed by agent (Part 3(6)); stored in plus/des-scores.json via json_append (56 lines)"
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
                "C.2.4: pillar implantology / subtopic restoration-design (implant crown form design); competing esthetic/smile-design rejected: topic is implant crown contour"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room reviewed (44 pages with room); 0 qualifying candidates (no canine/denture/implant-crown term among them; implant-supported-crown at cap)",
                "C.4.8: 4.8 applied: \u00ab\u0631\u0648\u06a9\u0634\u200c\u0647\u0627\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u06cc\u00bb -> /glossary/implant-supported-crown.html; skipped borderline: \u00ab\u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u00bb -> dental-implant (umbrella), canine-guidance (not discussed)",
                "C.4.9: 4.9: 2 free before; added /insight/insight-53.html \u00ab\u0641\u0631\u0645 \u0631\u0648\u06a9\u0634 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631 \u0628\u0627\u0644\u0627\u00bb (implant crown form vs adjacent teeth, canine-premolar transition); skipped borderline insight-94, insight-25, insight-61; now 3/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0: questions (\u0631\u0648\u06a9\u0634 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06a9\u0627\u0646\u06cc\u0646 \u0641\u0631\u0645\u0634 \u0637\u0628\u06cc\u0639\u06cc \u0646\u06cc\u0633\u062a\u061b \u06a9\u0627\u0646\u06cc\u0646 \u062f\u0631 \u067e\u0631\u0648\u062a\u0632 \u06a9\u0627\u0645\u0644 \u0686\u0647 \u0634\u06cc\u0628\u06cc \u062f\u0627\u0631\u062f\u061b \u0631\u0648\u06a9\u0634 \u067e\u062a\u0631\u0646 \u0631\u0632\u06cc\u0646 \u0628\u0631\u0627\u06cc \u0686\u06cc\u0633\u062a\u061b \u0627\u0635\u0644\u0627\u062d \u0641\u0631\u0645 \u0631\u0648\u06a9\u0634 \u0628\u0627 \u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631). reused canonical: #\u0646\u06a9\u062a\u0647_\u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc #\u0637\u0631\u0627\u062d\u06cc_\u0631\u0648\u06a9\u0634 #\u0631\u0648\u06a9\u0634_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a #\u0627\u06cc\u0645\u067e\u0644\u0646\u062a_\u0642\u062f\u0627\u0645\u06cc #\u06a9\u0627\u0646\u062a\u0648\u0631_\u062a\u0631\u0645\u06cc\u0645 #\u0627\u0631\u062a\u0628\u0627\u0637_\u0628\u0627_\u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631 #\u0632\u06cc\u0628\u0627\u06cc\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a; no mint; --reach REACHABLE (#\u0632\u06cc\u0628\u0627\u06cc\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a rank 2); --sync, --check OK, cabinet --check OK; template has no chip row"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry clinical-126 appended at array end via json_append (30 lines), key parity with clinical-125; 7 keywords"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: 5.6: placed fixed-pros after insight/insight-53 (STRONG); not placed (ASK, conservative): implant-prosthetic, esthetic, others; coverage: 1.53 per item (baseline 1.38). 4.12-\u0628: 1 approved question written (r-8ccb88f2), Q2 rejected by founder; validate_exam_questions 0 errors",
                "C.5.6-b: bundles of fixed-pros: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1\u060c insight/ folder)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /insight/insight-126.html"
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
          "pack.txt read once (readpack clinical/insight, no paper, no challenge, commentary, isolated-call yes)"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes, paper file no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed (678 entries); latest clinical = clinical-125, template insight/insight-125.html; PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type locked: clinical (Clinical Insight, founder confirmed \u00ab\u06a9\u0644\u06cc\u0646\u06cc\u06a9\u0627\u0644 \u0627\u06cc\u0646\u0633\u0627\u06cc\u062a\u00bb)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "number: insight-126 / clinical-126 (max 125 + 1, no gap)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text of record: founder-approved text from chat (private input, not in repo)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "de-AI pass: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: one founder photo -> insight/insight126-1.webp; caption agent-composed (standing acceptance)"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no paper file attached: step 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "DES basket 1 COMMENTARY: founder own case reasoning, no retrievable identifier"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (not a challenge)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Pulse drafted (title-only, standing acceptance); M2 sent: Q1 approved verbatim, Q2 rejected"
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "not LiteCast: general steps"
        ],
        "id": "C.0",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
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
          "template insight/insight-125.html locked; git diff --quiet passes"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "insight/insight-126.html cloned+patched (patch script count asserts); toggle replaced by dc-lang-toggle:off; presentation_lint clean; image insight126-1.webp 1200x1600 101KB"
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
          "pillar implantology / subtopic restoration-design (implant crown form design); competing esthetic/smile-design rejected: topic is implant crown contour"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "kavosh-bishtar: glossary + /pillar/implantology/ capsules (cloned semantic links of 125 removed)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "insight/index.html hand-maintained: new top row added (git diff 1 line)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "all dates 2026-12-09 (datePublished=dateModified=lastReviewed, visible trustline)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- insight/insight-125.html passes"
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
          "DES COMMENTARY: des_commentary_block.py -> claude -p (empty dir, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964..., no tools, model claude-opus-5-5) -> des_repair.py (no repairs, no unverified quotes) -> verify_publish --des-text ok, des_record_guard ok; score 15 band E; interpretation_fa: \u00ab\u0627\u062f\u0628\u06cc\u0627\u062a\u00bb->\u00ab\u0645\u0646\u0627\u0628\u0639 \u0639\u0644\u0645\u06cc\u00bb fixed by agent (Part 3(6)); stored in plus/des-scores.json via json_append (56 lines)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room reviewed (44 pages with room); 0 qualifying candidates (no canine/denture/implant-crown term among them; implant-supported-crown at cap)"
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
          "4.8 applied: \u00ab\u0631\u0648\u06a9\u0634\u200c\u0647\u0627\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u06cc\u00bb -> /glossary/implant-supported-crown.html; skipped borderline: \u00ab\u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u00bb -> dental-implant (umbrella), canine-guidance (not discussed)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 2 free before; added /insight/insight-53.html \u00ab\u0641\u0631\u0645 \u0631\u0648\u06a9\u0634 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631 \u0628\u0627\u0644\u0627\u00bb (implant crown form vs adjacent teeth, canine-premolar transition); skipped borderline insight-94, insight-25, insight-61; now 3/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: 3 authored DefinedTerms (#flashcards-c1..c3) in plus/faq-corpus.json; no FAQ near-copy"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 3 yes/no standalone questions, verdict-first (\u0628\u0644\u0647/\u062e\u06cc\u0631/\u0628\u0644\u0647); 3 binary to quiz bank; 4.12-\u0628: written at 5.6"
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
          "5.0: questions (\u0631\u0648\u06a9\u0634 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06a9\u0627\u0646\u06cc\u0646 \u0641\u0631\u0645\u0634 \u0637\u0628\u06cc\u0639\u06cc \u0646\u06cc\u0633\u062a\u061b \u06a9\u0627\u0646\u06cc\u0646 \u062f\u0631 \u067e\u0631\u0648\u062a\u0632 \u06a9\u0627\u0645\u0644 \u0686\u0647 \u0634\u06cc\u0628\u06cc \u062f\u0627\u0631\u062f\u061b \u0631\u0648\u06a9\u0634 \u067e\u062a\u0631\u0646 \u0631\u0632\u06cc\u0646 \u0628\u0631\u0627\u06cc \u0686\u06cc\u0633\u062a\u061b \u0627\u0635\u0644\u0627\u062d \u0641\u0631\u0645 \u0631\u0648\u06a9\u0634 \u0628\u0627 \u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631). reused canonical: #\u0646\u06a9\u062a\u0647_\u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc #\u0637\u0631\u0627\u062d\u06cc_\u0631\u0648\u06a9\u0634 #\u0631\u0648\u06a9\u0634_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a #\u0627\u06cc\u0645\u067e\u0644\u0646\u062a_\u0642\u062f\u0627\u0645\u06cc #\u06a9\u0627\u0646\u062a\u0648\u0631_\u062a\u0631\u0645\u06cc\u0645 #\u0627\u0631\u062a\u0628\u0627\u0637_\u0628\u0627_\u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631 #\u0632\u06cc\u0628\u0627\u06cc\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a; no mint; --reach REACHABLE (#\u0632\u06cc\u0628\u0627\u06cc\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a rank 2); --sync, --check OK, cabinet --check OK; template has no chip row"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry clinical-126 appended at array end via json_append (30 lines), key parity with clinical-125; 7 keywords"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar implantology/restoration-design matches live PILLARS and capsule /pillar/implantology/"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6: placed fixed-pros after insight/insight-53 (STRONG); not placed (ASK, conservative): implant-prosthetic, esthetic, others; coverage: 1.53 per item (baseline 1.38). 4.12-\u0628: 1 approved question written (r-8ccb88f2), Q2 rejected by founder; validate_exam_questions 0 errors"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundles of fixed-pros: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1\u060c insight/ folder)"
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
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "index.html",
      "insight/index.html",
      "insight/insight-126.html",
      "insight/insight126-1.webp",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-brain.json, dentcast-hashtag-reference.json, index.html, insight/index.html, insight/insight-126.html, insight/insight126-1.webp, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
