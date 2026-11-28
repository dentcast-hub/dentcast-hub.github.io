# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-59"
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
    "content_id": "chairside/chairside-59",
    "context": {
      "approvals": [
        {
          "decision": "\u062f\u0631\u062e\u0648\u0627\u0633\u062a \u06a9\u0648\u062a\u0627\u0647 \u06a9\u0631\u062f\u0646 \u062a\u0627\u062c\u060c \u0628\u062f\u0648\u0646 \u0647\u062f\u0641 \u0645\u0634\u062e\u0635",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0627 \u0627\u062d\u062a\u0645\u0627\u0644 MRONJ \u0648 \u0628\u062f\u0648\u0646 \u0646\u0627\u0645\u0647 \u0628\u0631\u0627\u06cc \u06a9\u0648\u062a\u0627\u0647 \u06a9\u0631\u062f\u0646 \u062a\u0627\u062c \u062f\u0646\u062f\u0627\u0646 \u06f6 \u0627\u0631\u062c\u0627\u0639 \u0634\u062f\u0647 \u0628\u0648\u062f. \u062c\u0631\u0627\u062d \u0627\u0645\u06a9\u0627\u0646 \u06a9\u0631\u0648\u0646\u06a9\u062a\u0648\u0645\u06cc \u0631\u0627 \u0645\u0637\u0631\u062d \u06a9\u0631\u062f\u0647 \u0628\u0648\u062f\u060c \u0627\u0645\u0627 \u0631\u06cc\u0634\u0647\u200c\u06cc \u0647\u0645\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646 \u0644\u0648\u0633\u0646\u0633\u06cc \u062f\u0627\u0634\u062a \u0648 \u062f\u0631\u0645\u0627\u0646\u06cc \u0631\u0648\u06cc\u0634 \u0627\u0646\u062c\u0627\u0645 \u0646\u0634\u062f\u0647 \u0628\u0648\u062f. \u0642\u0628\u0644 \u0627\u0632 \u06cc\u06a9 \u06a9\u0627\u0631 \u0628\u0631\u06af\u0634\u062a\u200c\u0646\u0627\u067e\u0630\u06cc\u0631\u060c \u0647\u062f\u0641\u0634 \u0628\u0627\u06cc\u062f \u0631\u0648\u0634\u0646 \u0634\u0648\u062f.",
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
          "decision": "founder rejected first two drafts, asked for one question on coronectomy/MRONJ; approved: \u00ab\u0633\u0648\u0627\u0644 \u062a\u0627\u06cc\u06cc\u062f\u00bb",
          "kind": "exam_questions_m2",
          "questions": [
            {
              "correct": 2,
              "prompt_fa": "\u062f\u0631 \u0628\u06cc\u0645\u0627\u0631\u06cc \u0628\u0627 \u0631\u06cc\u0633\u06a9 MRONJ\u060c \u06a9\u0631\u0648\u0646\u06a9\u062a\u0648\u0645\u06cc (Coronectomy) \u0628\u0647\u200c\u062c\u0627\u06cc \u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u0645\u0637\u0631\u062d \u0645\u06cc\u200c\u0634\u0648\u062f \u062a\u0627 \u0633\u0627\u06a9\u062a \u0628\u0627\u0632 \u0646\u0634\u0648\u062f. \u0634\u0631\u0637 \u0644\u0627\u0632\u0645 \u0628\u0631\u0627\u06cc \u0627\u06cc\u0646 \u06a9\u0627\u0631 \u06a9\u062f\u0627\u0645 \u0627\u0633\u062a\u061f"
            }
          ]
        },
        {
          "from_step": "C.4.11",
          "kind": "dependency_invalidation_v1",
          "reason": "Runner Phase F (run 46164350626) failed: FAQ/flashcard entry was appended at the top level of plus/faq-corpus.json instead of under byContent; reproduced locally (4.11 cards, 4.12 quiz, 8 flashcards FAIL). Fix: move the entry under byContent.",
          "superseded": {
            "approvals": [
              {
                "decision": "\u062f\u0631\u062e\u0648\u0627\u0633\u062a \u06a9\u0648\u062a\u0627\u0647 \u06a9\u0631\u062f\u0646 \u062a\u0627\u062c\u060c \u0628\u062f\u0648\u0646 \u0647\u062f\u0641 \u0645\u0634\u062e\u0635",
                "evidence": [
                  "founder-supplied, copied verbatim (Hard Rule 16)"
                ],
                "scope": "title",
                "status": "confirmed"
              },
              {
                "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0627 \u0627\u062d\u062a\u0645\u0627\u0644 MRONJ \u0648 \u0628\u062f\u0648\u0646 \u0646\u0627\u0645\u0647 \u0628\u0631\u0627\u06cc \u06a9\u0648\u062a\u0627\u0647 \u06a9\u0631\u062f\u0646 \u062a\u0627\u062c \u062f\u0646\u062f\u0627\u0646 \u06f6 \u0627\u0631\u062c\u0627\u0639 \u0634\u062f\u0647 \u0628\u0648\u062f. \u062c\u0631\u0627\u062d \u0627\u0645\u06a9\u0627\u0646 \u06a9\u0631\u0648\u0646\u06a9\u062a\u0648\u0645\u06cc \u0631\u0627 \u0645\u0637\u0631\u062d \u06a9\u0631\u062f\u0647 \u0628\u0648\u062f\u060c \u0627\u0645\u0627 \u0631\u06cc\u0634\u0647\u200c\u06cc \u0647\u0645\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646 \u0644\u0648\u0633\u0646\u0633\u06cc \u062f\u0627\u0634\u062a \u0648 \u062f\u0631\u0645\u0627\u0646\u06cc \u0631\u0648\u06cc\u0634 \u0627\u0646\u062c\u0627\u0645 \u0646\u0634\u062f\u0647 \u0628\u0648\u062f. \u0642\u0628\u0644 \u0627\u0632 \u06cc\u06a9 \u06a9\u0627\u0631 \u0628\u0631\u06af\u0634\u062a\u200c\u0646\u0627\u067e\u0630\u06cc\u0631\u060c \u0647\u062f\u0641\u0634 \u0628\u0627\u06cc\u062f \u0631\u0648\u0634\u0646 \u0634\u0648\u062f.",
                "evidence": [
                  "agent proposal under standing acceptance (Hard Rule 14)"
                ],
                "scope": "caption",
                "status": "confirmed"
              }
            ],
            "delivery": [],
            "inputs": [],
            "steps": [
              {
                "evidence": [
                  "4.11: 2 authored DefinedTerms in plus/faq-corpus.json (#flashcards-c1 \u06a9\u0631\u0648\u0646\u06a9\u062a\u0648\u0645\u06cc, #flashcards-c2 two cases of crown-removal request); FAQ pairs are decision-shaped, none converted"
                ],
                "id": "C.4.11",
                "module": "07-flashcards-and-quiz.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "4.12: FAQPage with 3 standalone yes/no questions (verdicts \u062e\u06cc\u0631/\u062e\u06cc\u0631/\u0628\u0644\u0647), no deixis, answers grounded in body; 3 binary questions for the quiz bank. 4.12-\u0628: written at 5.6"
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
                  "5.0: questions: \u00ab\u062c\u0631\u0627\u062d \u06af\u0641\u062a\u0647 \u06a9\u0631\u0648\u0646\u06a9\u062a\u0648\u0645\u06cc \u06a9\u0646\u0645 \u0628\u0631\u0627\u06cc \u0628\u06cc\u0645\u0627\u0631 MRONJ \u0648\u0644\u06cc \u0631\u06cc\u0634\u0647 \u0639\u0641\u0648\u0646\u062a \u062f\u0627\u0631\u0647\u00bb\u060c \u00ab\u0627\u0631\u062c\u0627\u0639 \u0628\u062f\u0648\u0646 \u0647\u062f\u0641 \u0645\u0634\u062e\u0635 \u0627\u0632 \u0647\u0645\u06a9\u0627\u0631 \u0631\u0648 \u0627\u0646\u062c\u0627\u0645 \u0628\u062f\u0645\u061f\u00bb\u060c \u00ab\u0645\u0633\u0626\u0648\u0644\u06cc\u062a \u06a9\u0627\u0631\u06cc \u06a9\u0647 \u0628\u0647 \u062f\u0633\u062a\u0648\u0631 \u0627\u0631\u062c\u0627\u0639\u200c\u062f\u0647\u0646\u062f\u0647 \u0627\u0646\u062c\u0627\u0645 \u0645\u06cc\u062f\u0645 \u0628\u0627 \u06a9\u06cc\u0647\u061f\u00bb. Reused canonical: #\u0648\u06cc\u0632\u06cc\u062a (series), #MRONJ (1 page; resolving: \u00ab\u062f\u0631 \u0628\u06cc\u0645\u0627\u0631\u06cc \u06a9\u0647 \u0631\u06cc\u0633\u06a9 MRONJ \u062f\u0627\u0631\u062f\u060c \u0627\u06cc\u0646 \u06a9\u0627\u0631 \u0628\u0647\u200c\u062c\u0627\u06cc \u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u0645\u0637\u0631\u062d \u0645\u06cc\u200c\u0634\u0648\u062f\u2026 \u0627\u0645\u0627 \u0634\u0631\u0637\u0634 \u0627\u06cc\u0646 \u0627\u0633\u062a \u06a9\u0647 \u0631\u06cc\u0634\u0647\u2026 \u0645\u0646\u0628\u0639 \u0639\u0641\u0648\u0646\u062a \u0646\u0628\u0627\u0634\u062f\u00bb), #\u0627\u0631\u062c\u0627\u0639_\u062a\u062e\u0635\u0635\u06cc (4; \u00ab\u0627\u0648\u0644 \u0628\u0627\u06cc\u062f \u0631\u0648\u0634\u0646 \u0645\u06cc\u200c\u0634\u062f \u0645\u0646\u0638\u0648\u0631 \u062f\u0642\u06cc\u0642\u0627\u064b \u0686\u06cc\u0633\u062a\u00bb), #\u0645\u0633\u0626\u0648\u0644\u06cc\u062a_\u062d\u0631\u0641\u0647_\u0627\u06cc (3; \u00ab\u0645\u0633\u0626\u0648\u0644\u06cc\u062a \u062f\u0631\u0645\u0627\u0646 \u0628\u0627 \u062f\u0633\u062a\u0648\u0631 \u0627\u0631\u062c\u0627\u0639\u200c\u062f\u0647\u0646\u062f\u0647 \u0645\u0646\u062a\u0642\u0644 \u0646\u0645\u06cc\u200c\u0634\u0648\u062f\u00bb), #\u062a\u0635\u0645\u06cc\u0645_\u062f\u0631\u0645\u0627\u0646\u06cc (umbrella; \u00ab\u06a9\u0627\u0631 \u0631\u0627 \u0646\u0647 \u0627\u0646\u062c\u0627\u0645 \u062f\u0627\u062f\u0645 \u0648 \u0646\u0647 \u0631\u062f \u06a9\u0631\u062f\u0645. \u0622\u0646 \u0631\u0627 \u0639\u0642\u0628 \u0627\u0646\u062f\u0627\u062e\u062a\u0645 \u062a\u0627 \u0647\u062f\u0641\u0634 \u0631\u0648\u0634\u0646 \u0634\u0648\u062f\u00bb). Coronectomy: no concept, no second page resolves it -> keywords, no mint. Dropped as mentions: #\u0631\u06cc\u062a\u0631\u06cc\u062a\u0645\u0646\u062a, #\u06a9\u0634\u06cc\u062f\u0646_\u062f\u0646\u062f\u0627\u0646, #\u0641\u0648\u0631\u06a9\u0627. Composition gate passed. --reach: REACHABLE (#MRONJ #2, #\u0645\u0633\u0626\u0648\u0644\u06cc\u062a_\u062d\u0631\u0641\u0647_\u0627\u06cc #4)."
                ],
                "id": "C.5.0",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "brain entry chairside-59 appended at end of array (+27 lines), keys identical to chairside-58; hashtags = 5.0 list; pillar treatment-planning/extraction-vs-preservation. hashtag_ref --sync (counts/attribution rebuild), --check OK, build_cabinet_papers --check OK"
                ],
                "id": "C.5",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "pillar verified: treatment-planning in PILLARS, subtopic extraction-vs-preservation exists, no new subtopic; capsule /pillar/treatment-planning/ matches"
                ],
                "id": "C.5.5",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "5.6: pathway_place STRONG treatment-planning -> inserted after chairside/chairside-3 (index 84, no milestone); other candidates ASK (fixed-pros 66, implant-prosthetic 31, ...) not placed (borderline). Coverage: in 1 full pathway; full pathways 1.53 per item (baseline 1.38). 4.12-\u0628: 1 MCQ approved by founder in M2 written to plus/exam-questions.json as r-d30ca12d (correct=2); validate_exam_questions 0 errors (warnings pre-existing, none for this page); drawn by treatment-planning"
                ],
                "id": "C.5.6",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "5.6-\u0628: candidate bundles continuing treatment-planning -> GATE \u06f1 NO (chairside/ folder is excluded by construction); \u0628\u0627\u0646\u062f\u0644: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1)"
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
              },
              {
                "evidence": [],
                "id": "C.8",
                "module": "11-build-and-version.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.7",
                "module": "11-build-and-version.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "D",
                "module": "12-english-notify-verify.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "E",
                "module": "12-english-notify-verify.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "F",
                "module": "12-english-notify-verify.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "G",
                "module": "12-english-notify-verify.md",
                "reason": null,
                "status": "pending"
              }
            ],
            "validation": []
          }
        },
        {
          "evidence": [
            "first paragraph of chairside/chairside-59.html"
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
                "C.4.13: DES COMMENTARY: block via des_commentary_block.py; isolated claude -p --model opus (served claude-opus-5-5), system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9; des_repair: usable, 0 repairs, 0 unverified; score 15 band E (4+0+3+3+5), item 4 from chairside/index.html declaration with note; verify_publish --des-text ok; interpretation_fa sentences checked, none changed; des_record_guard ok; Fidelity: none owed (basket 1), slot null; stored plus/des-scores.json +59 lines"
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
                "C.2.4: pillar.primary=treatment-planning (one clear fit: referral/treatment decision on a compromised tooth); subtopic=extraction-vs-preservation (decision between root treatment, coronectomy and extraction); competing comprehensive-diagnosis recorded, closest match chosen"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room lists 48 terms with room, none conceptually related (adhesion/ceramics/cements). Considered post-and-core (pin mentioned only descriptively, borderline, not linked) and crown-lengthening (false friend: \u00ab\u06a9\u0648\u062a\u0627\u0647 \u06a9\u0631\u062f\u0646 \u062a\u0627\u062c\u00bb is crown reduction, not lengthening; unrelated). 0 back-links added.",
                "C.4.8: 4.8: candidates = 110 glossary terms + brain pages. No glossary term for MRONJ/coronectomy/furcation; \u00ab\u067e\u06cc\u0646 \u0628\u0631\u0646\u062c\u06cc\u00bb vs post-and-core borderline (descriptive), \u00ab\u06a9\u0648\u062a\u0627\u0647 \u06a9\u0631\u062f\u0646 \u062a\u0627\u062c\u00bb not crown-lengthening. No body phrase refers to an existing page. 0 qualifying candidates, 0 inline links.",
                "C.4.9: 4.9: capsules 2/5, 3 free. Added: insight/insight-11 \u00ab\u0645\u0631\u0632\u0647\u0627\u06cc \u0645\u0633\u0626\u0648\u0644\u06cc\u062a \u0648 \u062a\u0623\u062e\u06cc\u0631 \u062f\u0631 \u0645\u062f\u0627\u062e\u0644\u0647\u00bb (delaying intervention as protective, responsibility), chairside/chairside-57 \u00ab\u0627\u0631\u062c\u0627\u0639 \u0628\u0627 \u062a\u0634\u062e\u06cc\u0635 \u0627\u0632 \u067e\u06cc\u0634 \u062a\u0639\u06cc\u06cc\u0646\u200c\u0634\u062f\u0647\u00bb (endodontist referral with a fixed prior premise). Skipped borderline: episodes/episode-22 (drug interactions, MRONJ coverage not verified), insight/insight-7 (non-restorable molar, different decision), chairside-58 (crown removal, different purpose). Section now 4/5."
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0 re-verified (unchanged): #\u0648\u06cc\u0632\u06cc\u062a #MRONJ #\u0627\u0631\u062c\u0627\u0639_\u062a\u062e\u0635\u0635\u06cc #\u0645\u0633\u0626\u0648\u0644\u06cc\u062a_\u062d\u0631\u0641\u0647_\u0627\u06cc #\u062a\u0635\u0645\u06cc\u0645_\u062f\u0631\u0645\u0627\u0646\u06cc; --check OK; --reach REACHABLE"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry chairside-59 unchanged since Push 2, re-verified (keys = chairside-58, JSON valid)"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: pathway placement unchanged (treatment-planning after chairside/chairside-3); exam row r-d30ca12d unchanged; validate_exam_questions 0 errors",
                "C.5.6-b: bundle: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1, chairside)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-59.html"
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
          "readpack chairside/no/no/commentary/isolated; pack.txt read once in full"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder Claude Docs artifact, text sha256 da157aa0\u2026), paper no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed once (650 entries, 58 chairside, latest chairside-58), PILLARS read"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q1 type: chairside (founder said \u0648\u06cc\u0632\u06cc\u062a); locked brain type chairside"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q2 number: chairside-59 (max 58 + 1, no gap)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3 text: founder's Claude Docs artifact 7K9nFdvJDB9QkPZjdeejqH rev 36 after founder accepted coronectomy edits; text sha256 da157aa08c971611fd1204d6a5f56d4deda683dd5f48e6bd858aec117f980b79; title copied from its H1"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5 de-AI pass: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (no rewrites)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4 media: 3 images from founder zip (surgeon letter, radiograph, own letter), already masked by founder; no audio/video"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file attached; step 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: basket 1 COMMENTARY (founder's own case narration, no retrievable identifier cited); source_text = page body"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (not a \u0686\u0627\u0644\u0634)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q5 Pulse: agent title-only line (standing acceptance). Q6 M2: 1 MCQ approved by founder in chat (coronectomy condition), written at 5.6"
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
        "reason": "LiteCast branch: category is chairside, not LiteCast (module 03 step 0)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.1",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.2",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only",
        "status": "skipped"
      },
      {
        "evidence": [
          "template chairside/chairside-58.html locked; git diff --quiet passes"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "clone of chairside-58 patched with count asserts: title/caption/URL/images/h2 \u0648\u06cc\u0632\u06cc\u062a \u06f5\u06f9; body = text of record (no Q3.5 rewrites) + 3 figures; lang-btn -> dc-lang-toggle:off; related reset to 2 capsules; presentation: 1 dc-box-tip \u00ab\u0646\u06a9\u062a\u0647\u200c\u06cc \u0628\u0627\u0644\u06cc\u0646\u06cc\u00bb around coronectomy paragraph, 1 dc-key frame; presentation_lint clean"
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
          "pillar.primary=treatment-planning (one clear fit: referral/treatment decision on a compromised tooth); subtopic=extraction-vs-preservation (decision between root treatment, coronectomy and extraction); competing comprehensive-diagnosis recorded, closest match chosen"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dc-related-section with \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + \u0641\u0647\u0631\u0633\u062a \u0645\u0648\u0636\u0648\u0639\u06cc (/pillar/treatment-planning/) present on page (2 of 5)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: one <li> \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f5\u06f9 \u2014 <title>\u00bb added above \u0648\u06cc\u0632\u06cc\u062a \u06f5\u06f8 (diff +1)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates: datePublished/dateModified/lastReviewed and visible trustline all 2026-11-28 (today)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-58.html passes"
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
          "DES COMMENTARY: block via des_commentary_block.py; isolated claude -p --model opus (served claude-opus-5-5), system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9; des_repair: usable, 0 repairs, 0 unverified; score 15 band E (4+0+3+3+5), item 4 from chairside/index.html declaration with note; verify_publish --des-text ok; interpretation_fa sentences checked, none changed; des_record_guard ok; Fidelity: none owed (basket 1), slot null; stored plus/des-scores.json +59 lines"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room lists 48 terms with room, none conceptually related (adhesion/ceramics/cements). Considered post-and-core (pin mentioned only descriptively, borderline, not linked) and crown-lengthening (false friend: \u00ab\u06a9\u0648\u062a\u0627\u0647 \u06a9\u0631\u062f\u0646 \u062a\u0627\u062c\u00bb is crown reduction, not lengthening; unrelated). 0 back-links added."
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
          "4.8: candidates = 110 glossary terms + brain pages. No glossary term for MRONJ/coronectomy/furcation; \u00ab\u067e\u06cc\u0646 \u0628\u0631\u0646\u062c\u06cc\u00bb vs post-and-core borderline (descriptive), \u00ab\u06a9\u0648\u062a\u0627\u0647 \u06a9\u0631\u062f\u0646 \u062a\u0627\u062c\u00bb not crown-lengthening. No body phrase refers to an existing page. 0 qualifying candidates, 0 inline links."
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: capsules 2/5, 3 free. Added: insight/insight-11 \u00ab\u0645\u0631\u0632\u0647\u0627\u06cc \u0645\u0633\u0626\u0648\u0644\u06cc\u062a \u0648 \u062a\u0623\u062e\u06cc\u0631 \u062f\u0631 \u0645\u062f\u0627\u062e\u0644\u0647\u00bb (delaying intervention as protective, responsibility), chairside/chairside-57 \u00ab\u0627\u0631\u062c\u0627\u0639 \u0628\u0627 \u062a\u0634\u062e\u06cc\u0635 \u0627\u0632 \u067e\u06cc\u0634 \u062a\u0639\u06cc\u06cc\u0646\u200c\u0634\u062f\u0647\u00bb (endodontist referral with a fixed prior premise). Skipped borderline: episodes/episode-22 (drug interactions, MRONJ coverage not verified), insight/insight-7 (non-restorable molar, different decision), chairside-58 (crown removal, different purpose). Section now 4/5."
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11 (redo): entry moved under byContent[\"chairside/chairside-59\"] in plus/faq-corpus.json; same 2 authored DefinedTerms (#flashcards-c1, -c2); diff vs save point +58 lines"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12 (redo): FAQPage under byContent, 3 standalone yes/no questions (\u062e\u06cc\u0631/\u062e\u06cc\u0631/\u0628\u0644\u0647), no deixis. 4.12-\u0628 written at 5.6"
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
          "5.0 re-verified (unchanged): #\u0648\u06cc\u0632\u06cc\u062a #MRONJ #\u0627\u0631\u062c\u0627\u0639_\u062a\u062e\u0635\u0635\u06cc #\u0645\u0633\u0626\u0648\u0644\u06cc\u062a_\u062d\u0631\u0641\u0647_\u0627\u06cc #\u062a\u0635\u0645\u06cc\u0645_\u062f\u0631\u0645\u0627\u0646\u06cc; --check OK; --reach REACHABLE"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry chairside-59 unchanged since Push 2, re-verified (keys = chairside-58, JSON valid)"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar treatment-planning/extraction-vs-preservation re-verified against PILLARS"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathway placement unchanged (treatment-planning after chairside/chairside-3); exam row r-d30ca12d unchanged; validate_exam_questions 0 errors"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundle: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1, chairside)"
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
      "chairside/chairside-59.html",
      "chairside/cs59-1.webp",
      "chairside/cs59-2.webp",
      "chairside/cs59-3.webp",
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
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-59.html, chairside/cs59-1.webp, chairside/cs59-2.webp, chairside/cs59-3.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
