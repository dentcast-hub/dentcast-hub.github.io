# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-62"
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
    "content_id": "chairside/chairside-62",
    "context": {
      "approvals": [
        {
          "decision": "\u06af\u06cc\u0631 \u063a\u0630\u0627\u06cc\u06cc\u060c \u062c\u0631\u0627\u062d\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c \u0648 \u062f\u0646\u062f\u0627\u0646\u06cc \u06a9\u0647 \u062d\u0627\u0644\u0627 \u0644\u0642 \u0634\u062f\u0647 \u0627\u0633\u062a",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0627 \u0634\u06a9\u0627\u06cc\u062a \u06af\u06cc\u0631 \u063a\u0630\u0627\u06cc\u06cc \u067e\u06cc\u0634 \u0645\u062a\u062e\u0635\u0635 \u067e\u0631\u06cc\u0648 \u0631\u0641\u062a\u0647 \u0628\u0648\u062f \u0648 \u0628\u0639\u062f \u0627\u0632 \u062c\u0631\u0627\u062d\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c\u060c \u062f\u0646\u062f\u0627\u0646\u0634 \u0644\u0642 \u0634\u062f\u0647 \u0628\u0648\u062f. \u062f\u0631 \u0686\u0646\u06cc\u0646 \u06a9\u06cc\u0633\u06cc \u062f\u0631\u0645\u0627\u0646 \u0628\u0627\u06cc\u062f \u0627\u0632 \u06a9\u062c\u0627 \u0634\u0631\u0648\u0639 \u0634\u0648\u062f\u061f",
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
          "decision": "founder approved all three drafted MCQs verbatim (\u00ab\u0647\u0631 \u0633\u0647 \u062a\u0627\u06cc\u06cc\u062f\u00bb)",
          "evidence": [
            "chat M2 answer: \u0647\u0631 \u0633\u0647 \u062a\u0627\u06cc\u06cc\u062f / \u0628\u0631\u0648 \u062a\u0627 \u0627\u0646\u062a\u0647\u0627"
          ],
          "kind": "exam_questions_m2"
        },
        {
          "from_step": "C.4.13",
          "kind": "dependency_invalidation_v1",
          "reason": "Phase F 4.13 DES FAIL (run 46495313221): item-4 note on an in-article quote read as a section declaration. Founder approved tool fix in des_repair.py (drop item-4 note when the quote is verbatim in the article); record re-repaired from the same model answer, no rerun",
          "superseded": {
            "approvals": [
              {
                "decision": "\u06af\u06cc\u0631 \u063a\u0630\u0627\u06cc\u06cc\u060c \u062c\u0631\u0627\u062d\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c \u0648 \u062f\u0646\u062f\u0627\u0646\u06cc \u06a9\u0647 \u062d\u0627\u0644\u0627 \u0644\u0642 \u0634\u062f\u0647 \u0627\u0633\u062a",
                "evidence": [
                  "founder-supplied, copied verbatim (Hard Rule 16)"
                ],
                "scope": "title",
                "status": "confirmed"
              },
              {
                "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0627 \u0634\u06a9\u0627\u06cc\u062a \u06af\u06cc\u0631 \u063a\u0630\u0627\u06cc\u06cc \u067e\u06cc\u0634 \u0645\u062a\u062e\u0635\u0635 \u067e\u0631\u06cc\u0648 \u0631\u0641\u062a\u0647 \u0628\u0648\u062f \u0648 \u0628\u0639\u062f \u0627\u0632 \u062c\u0631\u0627\u062d\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c\u060c \u062f\u0646\u062f\u0627\u0646\u0634 \u0644\u0642 \u0634\u062f\u0647 \u0628\u0648\u062f. \u062f\u0631 \u0686\u0646\u06cc\u0646 \u06a9\u06cc\u0633\u06cc \u062f\u0631\u0645\u0627\u0646 \u0628\u0627\u06cc\u062f \u0627\u0632 \u06a9\u062c\u0627 \u0634\u0631\u0648\u0639 \u0634\u0648\u062f\u061f",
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
                  "COMMENTARY: des_commentary_block.py -> claude -p isolated empty dir, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c..., --tools \"\", model reported claude-opus-5-5; des_repair usable 0 repairs 0 unverified; score 15 band E provisional false; verify_publish --des-text ok; des_record_guard ok; stored plus/des-scores.json chairside/chairside-62 (56 lines). Fidelity not owed (basket 1)"
                ],
                "id": "C.4.13",
                "module": "08-des-fidelity.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "related_cap --glossary-room: 48 pages with room, none related; related terms crown-lengthening, biological-width, ferrule-effect, post-and-core are at cap (not listed) -> 0 back-links"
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
                  "inline links (first occurrence, technical sense): \u062c\u0631\u0627\u062d\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c -> /glossary/crown-lengthening.html; \u067e\u0633\u062a \u0648 \u06a9\u0648\u0631 -> /glossary/post-and-core.html; \u0641\u0631\u0648\u0644 (Ferrule) -> /glossary/ferrule-effect.html; Biologic Width -> /glossary/biological-width.html. Borderline skipped: \u0622\u0645\u0627\u0644\u06af\u0627\u0645, \u067e\u0631\u0648\u06af\u0646\u0648\u0632, insight-14/chairside-58 (concept not named as such in body)"
                ],
                "id": "C.4.8",
                "module": "05-semantic-linking.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "kavosh: 2 nav + 3 added = 5/5 at cap: insight-14 (\u0627\u0631\u0632\u06cc\u0627\u0628\u06cc \u0628\u0639\u062f \u0627\u0632 \u0628\u0631\u062f\u0627\u0634\u062a\u0646 \u0631\u0648\u06a9\u0634), chairside-58 (\u0628\u0631\u062f\u0627\u0634\u062a\u0646 \u0631\u0648\u06a9\u0634 \u0642\u062f\u0645 \u0627\u0648\u0644), episode-163 (Food Impaction). Skipped for cap/borderline: chairside-28, chairside-9, episode-75/76, episode-151, clinical-105"
                ],
                "id": "C.4.9",
                "module": "05-semantic-linking.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "plus/faq-corpus.json chairside/chairside-62 definedTermSets: 3 terms #flashcards-c1..c3 (c1,c3 authored; c2 from faq index 3, rewritten as concept). FAQ pairs 0-2 yes/no not converted (decision-shaped)"
                ],
                "id": "C.4.11",
                "module": "07-flashcards-and-quiz.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "FAQPage 4 questions, no deixis; 3 binary with verdict first (\u062e\u06cc\u0631/\u0628\u0644\u0647/\u062e\u06cc\u0631), 1 open (criteria list, excluded from scored bank). 4.12-\u0628: written at 5.6"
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
                  "questions: \u00ab\u067e\u0648\u0633\u06cc\u062f\u06af\u06cc \u0632\u06cc\u0631 \u0631\u0648\u06a9\u0634 \u0648 \u06af\u06cc\u0631 \u063a\u0630\u0627\u06cc\u06cc\u060c \u0627\u0648\u0644 \u062c\u0631\u0627\u062d\u06cc \u06a9\u0646\u0645 \u06cc\u0627 \u0631\u0648\u06a9\u0634 \u0631\u0648 \u062f\u0631 \u0628\u06cc\u0627\u0631\u0645\u061f\u00bb \u00abcrown lengthening \u0642\u0628\u0644 \u0627\u0632 \u0628\u0631\u062f\u0627\u0634\u062a\u0646 \u0631\u0648\u06a9\u0634\u061f\u00bb \u00ab\u0628\u0639\u062f \u0627\u0632 \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c \u062f\u0646\u062f\u0648\u0646 \u0644\u0642 \u0634\u062f\u0647 \u0686\u06cc\u06a9\u0627\u0631 \u06a9\u0646\u0645\u061f\u00bb \u00ab\u062f\u0646\u062f\u0648\u0646 \u0631\u0648\u06a9\u0634\u200c\u062f\u0627\u0631 \u0628\u0627 \u0622\u0645\u0627\u0644\u06af\u0627\u0645 \u0632\u06cc\u0631\u0634 \u0642\u0627\u0628\u0644 \u062d\u0641\u0638\u0647\u061f\u00bb. Tags all reused canonical, no mint: #\u0648\u06cc\u0632\u06cc\u062a (series) #\u062a\u0648\u0627\u0644\u06cc_\u062f\u0631\u0645\u0627\u0646 (7, decision: \u00ab\u062f\u0631 \u0686\u0646\u06cc\u0646 \u06a9\u06cc\u0633\u06cc \u062f\u0631\u0645\u0627\u0646 \u0627\u0632 \u067e\u0631\u0648\u062a\u0632 \u0634\u0631\u0648\u0639 \u0645\u06cc\u200c\u0634\u0648\u062f\u00bb) #\u0628\u0631\u062f\u0627\u0634\u062a_\u062a\u0631\u0645\u06cc\u0645 (5: \u00ab\u0627\u0648\u0644 \u0631\u0648\u06a9\u0634 \u062e\u0627\u0631\u062c \u0645\u06cc\u200c\u0634\u0648\u062f \u0648 \u067e\u0648\u0633\u06cc\u062f\u06af\u06cc \u06a9\u0627\u0645\u0644 \u0628\u0631\u062f\u0627\u0634\u062a\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f\u00bb) #\u0627\u0641\u0632\u0627\u06cc\u0634_\u0637\u0648\u0644_\u062a\u0627\u062c (20: \u00ab\u0628\u0639\u062f \u0627\u0632 \u0627\u06cc\u0646 \u0628\u0631\u0631\u0633\u06cc \u0627\u0633\u062a \u06a9\u0647 \u0645\u0639\u0644\u0648\u0645 \u0645\u06cc\u200c\u0634\u0648\u062f \u0627\u0635\u0644\u0627\u064b \u062c\u0631\u0627\u062d\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c \u0644\u0627\u0632\u0645 \u0627\u0633\u062a \u06cc\u0627 \u0646\u0647\u00bb) #\u067e\u0631\u0648\u06af\u0646\u0648\u0632_\u062f\u0646\u062f\u0627\u0646 (20: \u00ab\u0627\u06af\u0631 \u062f\u0646\u062f\u0627\u0646 ... \u067e\u0631\u0648\u06af\u0646\u0648\u0632 \u0642\u0627\u0628\u0644 \u0642\u0628\u0648\u0644\u06cc \u062f\u0627\u0634\u062a\u0647 \u0628\u0627\u0634\u062f\u060c \u0628\u0631\u0627\u06cc \u062d\u0641\u0638\u0634 \u062a\u0644\u0627\u0634 \u0645\u06cc\u200c\u06a9\u0646\u06cc\u0645\u00bb) #\u06af\u06cc\u0631_\u063a\u0630\u0627\u06cc\u06cc (11: \u00ab... \u0645\u0645\u06a9\u0646 \u0627\u0633\u062a \u0628\u0627\u0639\u062b \u0634\u0648\u062f \u06af\u06cc\u0631 \u063a\u0630\u0627\u06cc\u06cc \u0628\u0627\u0642\u06cc \u0628\u0645\u0627\u0646\u062f \u06cc\u0627 \u062d\u062a\u06cc \u0628\u06cc\u0634\u062a\u0631 \u0634\u0648\u062f\u00bb). Dropped as mentions: #\u0641\u0631\u0648\u0644 #\u0628\u06cc\u0648\u0644\u0648\u0698\u06cc\u06a9_\u0648\u06cc\u062f\u062b #\u067e\u0633\u062a_\u0648_\u06a9\u0648\u0631. --reach: NOT REACHABLE (all tags \u22654 pages), list kept. --sync done, --check OK, build_cabinet_papers --check OK"
                ],
                "id": "C.5.0",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "brain entry chairside-62 appended at end of array, key set identical to chairside-61; numstat 29 lines; json valid"
                ],
                "id": "C.5",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "pillar treatment-planning/extraction-vs-preservation exists in PILLARS; capsule href /pillar/treatment-planning/ matches"
                ],
                "id": "C.5.5",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "pathway_place STRONG: treatment-planning after sharehub/share-43; fixed-pros after insight/insight-7 (both inserted, no milestone). failure-troubleshooting STRONG but would be third full pathway -> not placed (reported). ASK candidates not placed: biomimetic, post-and-core, implant-*, occlusion. coverage 1.53 per item (baseline 1.38). 4.12-\u0628: 3 founder-approved MCQs written to plus/exam-questions.json (r-0589c4ec, r-6f6915be, r-d44b21da), validate 0 errors; drawn by treatment-planning and fixed-pros"
                ],
                "id": "C.5.6",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "bundle candidates from treatment-planning / fixed-pros: all \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: folder chairside/ is never a bundle type)"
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
            "first paragraph of chairside/chairside-62.html"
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
                "C.4.13: COMMENTARY record re-repaired from the SAME model answer (no rerun; original run: claude -p isolated, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c..., model claude-opus-5-5) with fixed des_repair.py: item-4 note dropped (quote is the article own label). Score 15 band E unchanged; verify --des-text ok; Phase F 4.13 DES rows: 0 FAIL locally"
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
                "C.2.4: pillar treatment-planning / subtopic extraction-vs-preservation: the case is about assessing restorability and the save-or-extract decision before crown lengthening; competing fixed-pros/post-and-core rejected (post-core is not resolved, only mentioned)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: re-verified after invalidation; bytes unchanged since Push 2: related_cap --glossary-room has no related term; crown-lengthening/biological-width/ferrule-effect/post-and-core at cap -> 0 back-links",
                "C.4.8: re-verified after invalidation; bytes unchanged since Push 2: 4 inline glossary links (crown-lengthening, post-and-core, ferrule-effect, biological-width)",
                "C.4.9: re-verified after invalidation; bytes unchanged since Push 2: related_cap 5/5 at cap (insight-14, chairside-58, episode-163)"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: re-verified after invalidation; bytes unchanged since Push 2: tags #\u0648\u06cc\u0632\u06cc\u062a #\u062a\u0648\u0627\u0644\u06cc_\u062f\u0631\u0645\u0627\u0646 #\u0628\u0631\u062f\u0627\u0634\u062a_\u062a\u0631\u0645\u06cc\u0645 #\u0627\u0641\u0632\u0627\u06cc\u0634_\u0637\u0648\u0644_\u062a\u0627\u062c #\u067e\u0631\u0648\u06af\u0646\u0648\u0632_\u062f\u0646\u062f\u0627\u0646 #\u06af\u06cc\u0631_\u063a\u0630\u0627\u06cc\u06cc, all canonical reused; --check OK; --reach NOT REACHABLE (all tags >=4 pages), list kept"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: re-verified after invalidation; bytes unchanged since Push 2: brain entry chairside-62 last element, key parity with chairside-61"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: re-verified after invalidation; bytes unchanged since Push 2: pathways treatment-planning (after share-43) and fixed-pros (after insight-7); failure-troubleshooting not placed (third). Exam: 3 founder-approved MCQs r-0589c4ec r-6f6915be r-d44b21da, validator 0 errors",
                "C.5.6-b: re-verified after invalidation; bytes unchanged since Push 2: bundles \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-62.html"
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
          "readpack chairside/no paper/no challenge/commentary/isolated-call yes; pack.txt read in full"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text yes, paper file no: normal publish only, no paper branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed once: 656 entries; latest chairside entry chairside-61 key set type,id,title,caption,hashtags,keywords,page_url,pillar; template chairside/chairside-61.html; PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type chairside (founder: \u00ab\u0645\u062a\u0646 \u0631\u0648 \u0628\u0647 \u0639\u0646\u0648\u0627\u0646 \u0648\u06cc\u0632\u06cc\u062a \u0645\u0634\u062e\u0635 \u06a9\u0646\u00bb)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number chairside-62 (max 61 + 1, no gap)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text supplied by founder in chat (final approved rewrite \u00ab\u0647\u0645\u0647 \u0631\u0648 \u0627\u0635\u0644\u0627\u062d \u06a9\u0646 \u0648 \u0628\u0627\u0632\u0646\u0648\u06cc\u0633\u06cc \u06a9\u0646\u00bb)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "de-AI pass: 1 rewrite \u00ab\u0646\u06a9\u062a\u0647\u0654 \u0642\u0627\u0628\u0644 \u062a\u0648\u062c\u0647 \u0627\u06cc\u0646 \u0627\u0633\u062a \u06a9\u0647 \u0628\u0639\u062f \u0627\u0632 \u062c\u0631\u0627\u062d\u06cc\u060c \u062e\u0648\u062f \u062c\u0631\u0627\u062d \u0647\u0645\u00bb -> \u00ab\u0628\u0639\u062f \u0627\u0632 \u062c\u0631\u0627\u062d\u06cc\u060c \u062e\u0648\u062f \u062c\u0631\u0627\u062d \u0647\u0645\u00bb (formulaic clich\u00e9 opener); rest unchanged"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: two radiographs supplied by founder -> chairside/cs62-1.webp, cs62-2.webp (no names/text visible); brain template has no media field"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no attached paper: step 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 1 COMMENTARY: founder own case narration, no retrievable identifier cited"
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
          "Pulse: title-only line linking /chairside/chairside-62.html (agent draft, type pattern). Q6/M2: 3 MCQs drafted, draft-check 0 errors 0 warnings, founder approved all three (\u00ab\u0647\u0631 \u0633\u0647 \u062a\u0627\u06cc\u06cc\u062f\u00bb); written at 5.6"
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
        "reason": "not LiteCast: category chairside (module 03 step 0 applies to LiteCast only)",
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
          "template chairside/chairside-61.html (latest same-category page); git diff --quiet passes"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/chairside-62.html cloned from chairside-61 + patch (count asserts); body = text of record with Q3.5 rewrite; 2 figures cs62-1/2.webp; presentation layer: 3 author headings numbered, 1 dc-key frame, 1 dc-box-tip \u00ab\u0646\u06a9\u062a\u0647\u200c\u06cc \u0628\u0627\u0644\u06cc\u0646\u06cc\u00bb; presentation_lint clean; toggle marker kept (lang-btn 0, marker 1); domain dentcast.org kept"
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
          "pillar treatment-planning / subtopic extraction-vs-preservation: the case is about assessing restorability and the save-or-extract decision before crown lengthening; competing fixed-pros/post-and-core rejected (post-core is not resolved, only mentioned)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "kavosh capsules: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 /glossary/ + \u0641\u0647\u0631\u0633\u062a \u0645\u0648\u0636\u0648\u0639\u06cc /pillar/treatment-planning/; template 61 semantic links removed (structure only, Hard Rule 11)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f6\u06f2 \u2014 <title>\u00bb added at top (git diff 1 line)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates: datePublished/dateModified/lastReviewed and visible trustline = 2026-11-30 (today)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-61.html passes"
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
          "COMMENTARY record re-repaired from the SAME model answer (no rerun; original run: claude -p isolated, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c..., model claude-opus-5-5) with fixed des_repair.py: item-4 note dropped (quote is the article own label). Score 15 band E unchanged; verify --des-text ok; Phase F 4.13 DES rows: 0 FAIL locally"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "re-verified after invalidation; bytes unchanged since Push 2: related_cap --glossary-room has no related term; crown-lengthening/biological-width/ferrule-effect/post-and-core at cap -> 0 back-links"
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
          "re-verified after invalidation; bytes unchanged since Push 2: 4 inline glossary links (crown-lengthening, post-and-core, ferrule-effect, biological-width)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "re-verified after invalidation; bytes unchanged since Push 2: related_cap 5/5 at cap (insight-14, chairside-58, episode-163)"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "re-verified after invalidation; bytes unchanged since Push 2: 3 DefinedTerms #flashcards-c1..c3 in plus/faq-corpus.json"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "re-verified after invalidation; bytes unchanged since Push 2: FAQPage 4 questions, 3 binary verdict-first; 4.12-\u0628 written at 5.6"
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
          "re-verified after invalidation; bytes unchanged since Push 2: tags #\u0648\u06cc\u0632\u06cc\u062a #\u062a\u0648\u0627\u0644\u06cc_\u062f\u0631\u0645\u0627\u0646 #\u0628\u0631\u062f\u0627\u0634\u062a_\u062a\u0631\u0645\u06cc\u0645 #\u0627\u0641\u0632\u0627\u06cc\u0634_\u0637\u0648\u0644_\u062a\u0627\u062c #\u067e\u0631\u0648\u06af\u0646\u0648\u0632_\u062f\u0646\u062f\u0627\u0646 #\u06af\u06cc\u0631_\u063a\u0630\u0627\u06cc\u06cc, all canonical reused; --check OK; --reach NOT REACHABLE (all tags >=4 pages), list kept"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "re-verified after invalidation; bytes unchanged since Push 2: brain entry chairside-62 last element, key parity with chairside-61"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "re-verified after invalidation; bytes unchanged since Push 2: pillar treatment-planning/extraction-vs-preservation live; capsule matches"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "re-verified after invalidation; bytes unchanged since Push 2: pathways treatment-planning (after share-43) and fixed-pros (after insight-7); failure-troubleshooting not placed (third). Exam: 3 founder-approved MCQs r-0589c4ec r-6f6915be r-d44b21da, validator 0 errors"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "re-verified after invalidation; bytes unchanged since Push 2: bundles \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside)"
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
      "chairside/chairside-62.html",
      "chairside/cs62-1.webp",
      "chairside/cs62-2.webp",
      "chairside/index.html",
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "index.html",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json",
      "tests/test_des_repair.py",
      "tools/des_repair.py"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-62.html, chairside/cs62-1.webp, chairside/cs62-2.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json, tests/test_des_repair.py, tools/des_repair.py"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
