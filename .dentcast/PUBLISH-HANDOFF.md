# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-68"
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
    "content_id": "chairside/chairside-68",
    "context": {
      "approvals": [
        {
          "decision": "\u0622\u06cc\u0627 \u0627\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646 \u0648\u0627\u0642\u0639\u0627\u064b \u0628\u0647 \u0631\u0648\u06a9\u0634 \u0646\u06cc\u0627\u0632 \u062f\u0627\u0631\u062f\u061f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0631\u0627\u06cc \u062f\u0646\u062f\u0627\u0646 \u06f6 \u06a9\u0647 \u062f\u0631\u0645\u0627\u0646 \u0631\u06cc\u0634\u0647 \u0634\u062f\u0647 \u0628\u0648\u062f \u0648 \u062a\u0631\u0645\u06cc\u0645 \u0622\u0645\u0627\u0644\u06af\u0627\u0645 \u0648\u0633\u06cc\u0639\u06cc \u062f\u0627\u0634\u062a\u060c \u062f\u0631\u062e\u0648\u0627\u0633\u062a \u0631\u0648\u06a9\u0634 \u062f\u0627\u0634\u062a. \u0622\u06cc\u0627 \u062f\u0631\u0645\u0627\u0646 \u0631\u06cc\u0634\u0647 \u0648 \u062a\u0631\u0645\u06cc\u0645 \u0648\u0633\u06cc\u0639 \u0628\u0647 \u062a\u0646\u0647\u0627\u06cc\u06cc \u062f\u0644\u06cc\u0644 \u0631\u0648\u06a9\u0634 \u06a9\u0627\u0645\u0644 \u0647\u0633\u062a\u0646\u062f\u061f",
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
          "decision": "founder approved question 2 only (\u06a9\u0648\u0631 \u0622\u0645\u0627\u0644\u06af\u0627\u0645\u06cc); question 1 rejected",
          "evidence": [
            "founder chat reply: \u0641\u0642\u0637 \u0633\u0648\u0627\u0644 \u06f2 \u062a\u0627\u06cc\u06cc\u062f \u0628\u0631\u0648 \u062a\u0627 \u0627\u0646\u062a\u0634\u0627\u0631"
          ],
          "kind": "exam_questions_m2"
        },
        {
          "from_step": "C.4.11",
          "kind": "dependency_invalidation_v1",
          "reason": "Phase F run 47753410771 failed: 4.11/4.12 found no corpus entry; entry was appended at plus/faq-corpus.json top level instead of byContent",
          "superseded": {
            "approvals": [
              {
                "decision": "\u0622\u06cc\u0627 \u0627\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646 \u0648\u0627\u0642\u0639\u0627\u064b \u0628\u0647 \u0631\u0648\u06a9\u0634 \u0646\u06cc\u0627\u0632 \u062f\u0627\u0631\u062f\u061f",
                "evidence": [
                  "founder-supplied, copied verbatim (Hard Rule 16)"
                ],
                "scope": "title",
                "status": "confirmed"
              },
              {
                "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0631\u0627\u06cc \u062f\u0646\u062f\u0627\u0646 \u06f6 \u06a9\u0647 \u062f\u0631\u0645\u0627\u0646 \u0631\u06cc\u0634\u0647 \u0634\u062f\u0647 \u0628\u0648\u062f \u0648 \u062a\u0631\u0645\u06cc\u0645 \u0622\u0645\u0627\u0644\u06af\u0627\u0645 \u0648\u0633\u06cc\u0639\u06cc \u062f\u0627\u0634\u062a\u060c \u062f\u0631\u062e\u0648\u0627\u0633\u062a \u0631\u0648\u06a9\u0634 \u062f\u0627\u0634\u062a. \u0622\u06cc\u0627 \u062f\u0631\u0645\u0627\u0646 \u0631\u06cc\u0634\u0647 \u0648 \u062a\u0631\u0645\u06cc\u0645 \u0648\u0633\u06cc\u0639 \u0628\u0647 \u062a\u0646\u0647\u0627\u06cc\u06cc \u062f\u0644\u06cc\u0644 \u0631\u0648\u06a9\u0634 \u06a9\u0627\u0645\u0644 \u0647\u0633\u062a\u0646\u062f\u061f",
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
                  "3 DefinedTerms #flashcards-c1..c3 in plus/faq-corpus.json (c1 faq0, c2 authored, c3 faq2), rewritten not near-copy"
                ],
                "id": "C.4.11",
                "module": "07-flashcards-and-quiz.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "FAQPage 3 Qs: 2 binary (\u062e\u06cc\u0631 verdicts) for quiz bank, 1 why-question (excluded from bank); no deixis. 4.12-\u0628: written at 5.6"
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
                  "questions: \u062f\u0646\u062f\u0627\u0646 \u0627\u0646\u062f\u0648 \u0634\u062f\u0647 \u062d\u062a\u0645\u0627 \u0631\u0648\u06a9\u0634 \u0645\u06cc\u062e\u0648\u0627\u062f\u061f / \u0622\u0645\u0627\u0644\u06af\u0627\u0645 \u0628\u0627 \u067e\u0648\u0634\u0634 \u06a9\u0627\u0633\u067e \u0631\u0648 \u0628\u0627\u06cc\u062f \u0631\u0648\u06a9\u0634 \u06a9\u0631\u062f\u061f / \u06a9\u0648\u0631 \u0622\u0645\u0627\u0644\u06af\u0627\u0645 \u062f\u06cc\u0648\u0627\u0631\u0647 \u0644\u0627\u0632\u0645 \u062f\u0627\u0631\u0647\u061f; tags reused (no mint): #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc (series), #\u0627\u0646\u062f\u06cc\u06a9\u0627\u0633\u06cc\u0648\u0646_\u0631\u0648\u06a9\u0634(8, decision: \u00ab\u062f\u0631\u0645\u0627\u0646 \u0631\u06cc\u0634\u0647 \u0628\u0647 \u062a\u0646\u0647\u0627\u06cc\u06cc \u0627\u0646\u062f\u06cc\u06a9\u0627\u0633\u06cc\u0648\u0646 \u0631\u0648\u06a9\u0634 \u06a9\u0627\u0645\u0644 \u0646\u06cc\u0633\u062a\u00bb), #\u062f\u0646\u062f\u0627\u0646_\u0627\u0646\u062f\u0648\u0634\u062f\u0647(15), #\u067e\u0648\u0634\u0634_\u06a9\u0627\u0633\u067e(4: \u00ab\u06a9\u0627\u0633\u067e\u200c\u0647\u0627 \u0642\u0628\u0644\u0627\u064b \u067e\u0648\u0634\u0634 \u062f\u0627\u062f\u0647 \u0634\u062f\u0647 \u0628\u0648\u062f\u0646\u062f\u2026\u00bb), #\u0627\u0648\u0631\u0644\u06cc(8), #\u0622\u0645\u0627\u0644\u06af\u0627\u0645(3: \u00ab\u0645\u062d\u062a\u0645\u0644\u200c\u062a\u0631 \u0627\u0633\u062a \u06a9\u0647 \u062e\u0648\u062f \u062a\u0631\u0645\u06cc\u0645 \u0622\u0645\u0627\u0644\u06af\u0627\u0645 \u0622\u0633\u06cc\u0628 \u0628\u0628\u06cc\u0646\u062f\u00bb), #\u06a9\u0648\u0631_\u0628\u06cc\u0644\u062f\u0622\u067e(4: core note); reach REACHABLE via #\u0622\u0645\u0627\u0644\u06af\u0627\u0645; --sync, --check OK, cabinet --check OK; template has no chip row"
                ],
                "id": "C.5.0",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "brain entry chairside-68 appended at array end, key set identical to chairside-67, JSON valid (30-line diff)"
                ],
                "id": "C.5",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "pillar fixed-pros/crowns-onlays from 2.4; capsule /pillar/fixed-pros/ matches; no new subtopic"
                ],
                "id": "C.5.5",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "5.6: placed biomimetic after sharehub/share-18 (STRONG, frozen core cluster); skipped ASK: fixed-pros (55), post-and-core (28), treatment-planning (20) \u2014 borderline; coverage 1.53/item (baseline 1.38). 4.12-\u0628: 1 question written r-a921020e (M2: Q2 approved, Q1 rejected); validate_exam_questions 0 errors"
                ],
                "id": "C.5.6",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "bundle: candidate biomimetic bundles -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside folder)"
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
            "first paragraph of chairside/chairside-68.html"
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
                "C.4.13: DES COMMENTARY via isolated claude -p (model claude-opus-5-5, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964\u2026e2e9, tools none); des_repair usable, 0 repairs, 0 unverified; score 15 band E; item 4 from chairside/index.html declaration with note; verify --des-text ok; interpretation_fa sentence 4 narrowed by agent; fidelity [null] (basket 1)"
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
                "C.2.4: pillar fixed-pros / subtopic crowns-onlays: decision crown vs onlay/existing cusp-covering restoration on endo-treated molar; competing treatment-planning/comprehensive-diagnosis (less specific); standing acceptance"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related terms overlay, cuspal-coverage, onlay, post-and-core all at cap (not in --glossary-room list); no term with room is related; 0 back-links",
                "C.4.8: 4.8 applied: \u00ab\u0627\u0648\u0631\u0644\u06cc\u00bb -> /glossary/overlay.html; \u00ab\u067e\u0648\u0634\u0634 \u06a9\u0627\u0633\u067e\u200c\u0647\u0627\u00bb -> /glossary/cuspal-coverage.html (first occurrences). Skipped borderline: \u00ab\u06a9\u0648\u0631 \u0622\u0645\u0627\u0644\u06af\u0627\u0645\u06cc\u00bb -> post-and-core (post not discussed); \u00ab\u062f\u0631\u0645\u0627\u0646 \u0631\u06cc\u0634\u0647\u00bb (no strong target)",
                "C.4.9: 4.9: 3 free slots filled: chairside-29 (\u0631\u0648\u06a9\u0634 on endo tooth not yet needed), insight-76 (crown on endo tooth without post), meta-19 (core and wall coverage). Skipped borderline: insight-49, episodes 55-58 overlay series; related_cap 5/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: re-verified unchanged: 8 canonical tags (no mint), hashtag_ref --check OK, reach REACHABLE via #\u0622\u0645\u0627\u0644\u06af\u0627\u0645"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: re-verified: brain entry chairside-68 at array end, unchanged since Push 2"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: re-verified: biomimetic after sharehub/share-18 (unchanged); exam question r-a921020e unchanged, validator 0 errors",
                "C.5.6-b: re-verified: bundles \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1 chairside)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-68.html"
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
          "pack.txt read once (readpack chairside/no/no/commentary/isolated yes)"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (artifact doc), paper no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed; latest chairside-67 key set type,id,title,caption,hashtags,keywords,page_url,pillar; template chairside/chairside-67.html"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type chairside (\u0648\u06cc\u0632\u06cc\u062a), from request"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "number 68 = max(67)+1"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text from founder artifact doc b010977f rev 40"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (0 rewrites)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: 2 founder images -> chairside/cs68-1.webp (radiograph), cs68-2.webp (intraoral), 1200px webp q80, no identifying info"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no paper attached; 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "DES basket 1 COMMENTARY: founder visit narration, no retrievable identifier"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc, not a \u0686\u0627\u0644\u0634"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Pulse: agent title-only draft; M2 answered: Q2 approved, Q1 rejected"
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
        "reason": "not LiteCast (module 03 step 0 applies only to LiteCast)",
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
          "template chairside/chairside-67.html locked; git diff --quiet clean"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/chairside-68.html cloned+patched (count-asserted); founder text verbatim, lead author_original; presentation: 4 numbered author headings, 2 unlabelled boxes (core note, \u062c\u0645\u0639\u200c\u0628\u0646\u062f\u06cc), 1 dc-key; 2 figures; lang-btn -> dc-lang-toggle:off; presentation_lint clean"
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
          "pillar fixed-pros / subtopic crowns-onlays: decision crown vs onlay/existing cusp-covering restoration on endo-treated molar; competing treatment-planning/comprehensive-diagnosis (less specific); standing acceptance"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/fixed-pros/ capsules (2/5)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f6\u06f8 \u2014 \u2026\u00bb added on top (1 line diff)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates 2026-12-07 in JSON-LD (published/modified/reviewed) and trustline"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-67.html OK"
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
          "DES COMMENTARY via isolated claude -p (model claude-opus-5-5, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964\u2026e2e9, tools none); des_repair usable, 0 repairs, 0 unverified; score 15 band E; item 4 from chairside/index.html declaration with note; verify --des-text ok; interpretation_fa sentence 4 narrowed by agent; fidelity [null] (basket 1)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related terms overlay, cuspal-coverage, onlay, post-and-core all at cap (not in --glossary-room list); no term with room is related; 0 back-links"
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
          "4.8 applied: \u00ab\u0627\u0648\u0631\u0644\u06cc\u00bb -> /glossary/overlay.html; \u00ab\u067e\u0648\u0634\u0634 \u06a9\u0627\u0633\u067e\u200c\u0647\u0627\u00bb -> /glossary/cuspal-coverage.html (first occurrences). Skipped borderline: \u00ab\u06a9\u0648\u0631 \u0622\u0645\u0627\u0644\u06af\u0627\u0645\u06cc\u00bb -> post-and-core (post not discussed); \u00ab\u062f\u0631\u0645\u0627\u0646 \u0631\u06cc\u0634\u0647\u00bb (no strong target)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 3 free slots filled: chairside-29 (\u0631\u0648\u06a9\u0634 on endo tooth not yet needed), insight-76 (crown on endo tooth without post), meta-19 (core and wall coverage). Skipped borderline: insight-49, episodes 55-58 overlay series; related_cap 5/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "reconciliation: 3 DefinedTerms now under plus/faq-corpus.json byContent[chairside/chairside-68]; local verify_publish 4.11 cards ok (c1..c3, not FAQ copies)"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "reconciliation: FAQPage 3 Qs under byContent; local verify 4.12 quiz ok (2 binary with verdict, all self-contained). 4.12-\u0628 written at 5.6"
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
          "re-verified unchanged: 8 canonical tags (no mint), hashtag_ref --check OK, reach REACHABLE via #\u0622\u0645\u0627\u0644\u06af\u0627\u0645"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "re-verified: brain entry chairside-68 at array end, unchanged since Push 2"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "re-verified: fixed-pros/crowns-onlays, capsule matches"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "re-verified: biomimetic after sharehub/share-18 (unchanged); exam question r-a921020e unchanged, validator 0 errors"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "re-verified: bundles \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1 chairside)"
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
      "chairside/chairside-68.html",
      "chairside/cs68-1.webp",
      "chairside/cs68-2.webp",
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
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-68.html, chairside/cs68-1.webp, chairside/cs68-2.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
