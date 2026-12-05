# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "insight/insight-124"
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
    "content_id": "insight/insight-124",
    "context": {
      "approvals": [
        {
          "decision": "\u06a9\u0648\u0686\u06a9 \u06a9\u0631\u062f\u0646 \u0633\u0627\u0646\u062a\u0631\u0627\u0644\u200c\u0647\u0627\u06cc \u0628\u0632\u0631\u06af \u0628\u0627 \u0648\u0646\u06cc\u0631 \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0622\u06cc\u0627 \u0645\u06cc\u200c\u062a\u0648\u0627\u0646 \u0633\u0627\u0646\u062a\u0631\u0627\u0644\u200c\u0647\u0627\u06cc \u0628\u0632\u0631\u06af \u0631\u0627 \u0628\u0627 \u0648\u0646\u06cc\u0631 \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc \u06a9\u0648\u0686\u06a9\u200c\u062a\u0631 \u06a9\u0631\u062f\u061f \u0627\u06cc\u0646 \u06a9\u0627\u0631 \u0628\u0627 \u0628\u0627\u0632 \u0634\u062f\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a \u0645\u0645\u06a9\u0646 \u0627\u0633\u062a\u060c \u0627\u0645\u0627 \u0641\u0642\u0637 \u062a\u0627 \u062c\u0627\u06cc\u06cc \u06a9\u0647 \u062a\u0631\u0627\u0634 \u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644 \u0648 \u0645\u0627\u0631\u062c\u06cc\u0646 \u062f\u0631 \u0645\u06cc\u0646\u0627 \u0628\u0645\u0627\u0646\u062f.",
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
          "kind": "founder_input_binding",
          "ref": "artifact:4537bf86-ed8e-460f-91de-6587acc4fd7c#rev6",
          "sha256": "00071e2ba6b25708bc992ead8682b82ad600a87ddd01a6e6ee472910c93cf0dc"
        },
        {
          "answer": "\u0647\u0645\u0647 \u062a\u0627\u06cc\u06cc\u062f",
          "evidence": [
            "founder chat reply: \u0647\u0645\u0647 \u062a\u0627\u06cc\u06cc\u062f \u0628\u0631\u0648 \u062a\u0627 \u0627\u0646\u062a\u0634\u0627\u0631"
          ],
          "kind": "exam_questions_m2",
          "questions": 3
        },
        {
          "evidence": [
            "first paragraph of insight/insight-124.html"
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
                "C.4.13: COMMENTARY: source_text = page text via des_commentary_block.py (section insight/); isolated: claude -p --system-prompt-file .dentcast/des-v3.7-knowledge.md (sha256 709be964\u2026e2e9) --tools \"\" --model opus, modelUsage claude-opus-5-5, empty tmp dir; des_repair usable, 0 repairs, 0 UNVERIFIED; verify_publish --des-text ok; Part 3(6) 3 interpretation sentences checked, all supported; des_score 19 band E (5+4+4+3+3, item 4 from insight/index.html declaration with note); fidelity omitted (basket-1 page); stored plus/des-scores.json insight/insight-124 (53 lines)"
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
                "C.2.4: pillar esthetic (only clear fit: veneer dimension change of anterior teeth), structured; subtopic veneers-laminates (siblings clinical-120/121 same). Competing: ceramics/indications rejected (subject is tooth-size change, not material choice)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room listed 44 terms with room; reviewed semantically: none strong (laminate-veneer itself at cap/not listed; dental-ceramics, freshly-cut-dentin, adhesive cements borderline/tangential) -> 0 qualifying, no glossary page edited",
                "C.4.8: 4.8 applied: \u00ab\u0648\u0646\u06cc\u0631 \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc\u00bb (first occurrence, question para) -> /glossary/laminate-veneer.html (synonym \u0648\u0646\u06cc\u0631 \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc); \u00ab\u0628\u0627\u0632 \u0634\u062f\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a\u00bb -> /episodes/episode-37.html (indications for opening contacts in laminate prep). Skipped borderline: \u00ab\u0645\u06cc\u0646\u0627/\u0639\u0627\u062c\u00bb -> dentai-30 (kept for 4.9), \u00ab\u062a\u0631\u0627\u0634 \u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644\u00bb -> share-27",
                "C.4.9: 4.9: 2 nav capsules + 3 added (free 3): /episodes/episode-37.html \u00ab\u0627\u0646\u062f\u06cc\u06a9\u0627\u0633\u06cc\u0648\u0646 \u0628\u0627\u0632 \u06a9\u0631\u062f\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a \u062f\u0631 \u0644\u0645\u06cc\u0646\u06cc\u062a\u00bb, /dentai/dentai-30.html \u00ab\u0628\u0627\u0646\u062f \u0648\u0646\u06cc\u0631 \u0628\u0647 \u0645\u06cc\u0646\u0627 \u06cc\u0627 \u0639\u0627\u062c\u00bb, /sharehub/share-27.html \u00ab\u062d\u062f \u062a\u0631\u0627\u0634 \u0644\u0645\u06cc\u0646\u06cc\u062a\u00bb; now 5/5 at cap. Skipped by cap: sharehub/share-8, notecast/episode-37 (twin), insight-121"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0 questions: \u00ab\u0628\u0627 \u0644\u0645\u06cc\u0646\u06cc\u062a \u0645\u06cc\u0634\u0647 \u0633\u0627\u0646\u062a\u0631\u0627\u0644 \u0628\u0632\u0631\u06af \u0631\u0648 \u06a9\u0648\u0686\u06cc\u06a9 \u06a9\u0631\u062f\u061f\u00bb, \u00ab\u0628\u0631\u0627\u06cc \u0628\u0627\u0631\u06cc\u06a9 \u06a9\u0631\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u0628\u0627 \u0648\u0646\u06cc\u0631 \u0628\u0627\u06cc\u062f \u06a9\u0627\u0646\u062a\u06a9\u062a \u0631\u0648 \u0628\u0627\u0632 \u06a9\u0646\u0645\u061f\u00bb, \u00ab\u062d\u062f \u062a\u0631\u0627\u0634 \u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644 \u0644\u0645\u06cc\u0646\u06cc\u062a \u0686\u0642\u062f\u0631\u0647\u061f\u00bb, \u00ab\u0644\u0645\u06cc\u0646\u06cc\u062a \u0631\u0648\u06cc \u0639\u0627\u062c \u0632\u0648\u062f\u062a\u0631 \u0645\u06cc\u0634\u06a9\u0646\u0647\u061f\u00bb. Reused canonical only, no mint: #\u0646\u06a9\u062a\u0647_\u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc (series); #\u0628\u0627\u0632_\u06a9\u0631\u062f\u0646_\u06a9\u0627\u0646\u062a\u06a9\u062a (decision, 3p) \u00ab\u0628\u0644\u0647\u060c \u0627\u0645\u0627 \u0634\u0631\u0637 \u0622\u0646 \u0628\u0627\u0632 \u0634\u062f\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a \u0628\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627 \u0627\u0633\u062a.\u00bb; #\u062a\u0631\u0627\u0634_\u0644\u0645\u06cc\u0646\u06cc\u062a (8p) \u00ab\u2026\u0641\u0642\u0637 \u062a\u0627 \u062c\u0627\u06cc\u06cc \u06a9\u0647 \u062a\u0631\u0627\u0634 \u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644 \u0648 \u0645\u0627\u0631\u062c\u06cc\u0646 \u0622\u0646 \u062f\u0631 \u0645\u06cc\u0646\u0627 \u0628\u0627\u0642\u06cc \u0628\u0645\u0627\u0646\u062f.\u00bb; #\u0645\u06cc\u0646\u0627\u06cc_\u062f\u0646\u062f\u0627\u0646 (3p) \u00ab\u2026\u062a\u0631\u0627\u0634 \u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644 \u0628\u06cc\u0634\u062a\u0631\u06cc \u0644\u0627\u0632\u0645 \u0627\u0633\u062a \u0648 \u0645\u06cc\u0646\u0627\u06cc \u0627\u06cc\u0646 \u0646\u0627\u062d\u06cc\u0647 \u0646\u0627\u0632\u06a9 \u0627\u0633\u062a.\u00bb; #\u0628\u0642\u0627\u06cc_\u0631\u0633\u062a\u0648\u0631\u06cc\u0634\u0646 (5p) \u00ab\u0645\u06cc\u0632\u0627\u0646 \u0628\u0642\u0627 \u0628\u0631\u0627\u06cc \u062a\u0631\u0627\u0634\u200c\u0647\u0627\u06cc \u0645\u062d\u062f\u0648\u062f \u0628\u0647 \u0645\u06cc\u0646\u0627 \u06f9\u06f9 \u062f\u0631\u0635\u062f\u2026\u00bb; #\u0639\u0627\u062c (5p, with specific) \u00ab\u0639\u0628\u0648\u0631 \u0627\u0632 \u0622\u0646 \u0648 \u0631\u0633\u06cc\u062f\u0646 \u0628\u0647 \u0639\u0627\u062c\u060c \u0634\u06a9\u0633\u062a \u0648\u0646\u06cc\u0631 \u0631\u0627 \u0628\u06cc\u0634\u062a\u0631 \u0645\u06cc\u200c\u06a9\u0646\u062f.\u00bb; #\u0644\u0645\u06cc\u0646\u06cc\u062a_\u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc umbrella. Composition gate pass; --reach REACHABLE (visible under #\u0628\u0627\u0632_\u06a9\u0631\u062f\u0646_\u06a9\u0627\u0646\u062a\u06a9\u062a #4, #\u0645\u06cc\u0646\u0627\u06cc_\u062f\u0646\u062f\u0627\u0646 #4); page template has no chip row"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain: clinical-124 appended at array end, key set/order equal to clinical-123 (asserted); hashtags = 5.0 list; 7 keywords from text, none repeats a hashtag; pillar esthetic/veneers-laminates; hashtag_ref --sync (217/210, articles lists recomputed) + --check OK; build_cabinet_papers --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: 5.6: STRONG placements: esthetic after sharehub/share-22 (idx 54), biomimetic after sharehub/share-22 (idx 19); not placed (agent cap 2 full pathways / borderline): fixed-pros STRONG(160), ceramics STRONG(109), treatment-planning ASK; coverage 1.53 per item (baseline 1.38). 4.12-\u0628: 3 MCQ approved in M2 (\u00ab\u0647\u0645\u0647 \u062a\u0627\u06cc\u06cc\u062f\u00bb) written to plus/exam-questions.json insight/insight-124 (ids r-sha1(cid|publish-n)); validate_exam_questions 0 errors",
                "C.5.6-b: 5.6-\u0628 candidates: bundle-laminate (esthetic, 8), bundle-biomimetic (6), bundle-bonding (5): all \u00ab\u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1)\u00bb \u2014 insight/ folder is always NO"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /insight/insight-124.html"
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
          "pack.txt sha from manifest; read once top to bottom"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder Docs artifact 4537bf86), paper file no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed once; latest clinical = clinical-123 (/insight/insight-123.html), next clinical-124; PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q1 type: clinical (founder: \u00ab\u0627\u0632 \u0646\u0648\u0639 \u06a9\u0644\u06cc\u0646\u06cc\u06a9\u0627\u0644\u00bb); folder insight/"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q2 number: clinical-124 / insight/insight-124 (max 123 + 1)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3 text: founder Docs artifact 4537bf86 rev 6, bound by sha256 00071e2b\u2026cf0dc (private input, not in repo)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (no rewrites)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4 media: clinical-123 entry has no image/audio field; text-only page; founder: no references section"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file -> step 4.10 documented skip"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: basket 1 COMMENTARY: no DOI/PubMed id/references block; studies named in prose without identifier (meta-14 precedent); founder asked publish without references"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (Q&A clinical post, not a challenge)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q5 Pulse: agent draft, title-only link line \u00ab\u06a9\u0648\u0686\u06a9 \u06a9\u0631\u062f\u0646 \u0633\u0627\u0646\u062a\u0631\u0627\u0644\u200c\u0647\u0627\u06cc \u0628\u0632\u0631\u06af \u0628\u0627 \u0648\u0646\u06cc\u0631 \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc\u00bb -> /insight/insight-124.html; Q6 M2: 3 MCQ drafted, validate --draft-check 0 errors 0 warnings, founder approved all (\u00ab\u0647\u0645\u0647 \u062a\u0627\u06cc\u06cc\u062f\u00bb), written at 5.6"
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
        "reason": "LiteCast branch: locked category is clinical, not LiteCast (module 03 step 0)",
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
          "template insight/insight-123.html (previous clinical page); git diff --quiet passes"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cloned insight-123 -> insight-124 via patch script (count asserts); body = founder text (codepoint check True 7/7); presentation: dc-key on first answer sentence, dc-box-bottom \u00ab\u0646\u062a\u06cc\u062c\u0647\u00bb around final paragraph; presentation_lint clean; lang toggle marker 1, lang-btn 0; domain dentcast.org kept"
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
          "pillar esthetic (only clear fit: veneer dimension change of anterior teeth), structured; subtopic veneers-laminates (siblings clinical-120/121 same). Competing: ceramics/indications rejected (subject is tooth-size change, not material choice)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "kavosh section: glossary + /pillar/esthetic/ capsules (clone template section, inherited links removed)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "insight/index.html hand-maintained: row \u00ab\u0646\u06a9\u062a\u0647\u0654 \u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc \u06f1\u06f2\u06f4 \u2014 \u2026\u00bb added on top; diff 1 line"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates: datePublished/dateModified/lastReviewed/visible = 2026-12-05 (9 occurrences replaced)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- insight/insight-123.html: pass"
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
          "COMMENTARY: source_text = page text via des_commentary_block.py (section insight/); isolated: claude -p --system-prompt-file .dentcast/des-v3.7-knowledge.md (sha256 709be964\u2026e2e9) --tools \"\" --model opus, modelUsage claude-opus-5-5, empty tmp dir; des_repair usable, 0 repairs, 0 UNVERIFIED; verify_publish --des-text ok; Part 3(6) 3 interpretation sentences checked, all supported; des_score 19 band E (5+4+4+3+3, item 4 from insight/index.html declaration with note); fidelity omitted (basket-1 page); stored plus/des-scores.json insight/insight-124 (53 lines)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room listed 44 terms with room; reviewed semantically: none strong (laminate-veneer itself at cap/not listed; dental-ceramics, freshly-cut-dentin, adhesive cements borderline/tangential) -> 0 qualifying, no glossary page edited"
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
          "4.8 applied: \u00ab\u0648\u0646\u06cc\u0631 \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc\u00bb (first occurrence, question para) -> /glossary/laminate-veneer.html (synonym \u0648\u0646\u06cc\u0631 \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc); \u00ab\u0628\u0627\u0632 \u0634\u062f\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a\u00bb -> /episodes/episode-37.html (indications for opening contacts in laminate prep). Skipped borderline: \u00ab\u0645\u06cc\u0646\u0627/\u0639\u0627\u062c\u00bb -> dentai-30 (kept for 4.9), \u00ab\u062a\u0631\u0627\u0634 \u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644\u00bb -> share-27"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 2 nav capsules + 3 added (free 3): /episodes/episode-37.html \u00ab\u0627\u0646\u062f\u06cc\u06a9\u0627\u0633\u06cc\u0648\u0646 \u0628\u0627\u0632 \u06a9\u0631\u062f\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a \u062f\u0631 \u0644\u0645\u06cc\u0646\u06cc\u062a\u00bb, /dentai/dentai-30.html \u00ab\u0628\u0627\u0646\u062f \u0648\u0646\u06cc\u0631 \u0628\u0647 \u0645\u06cc\u0646\u0627 \u06cc\u0627 \u0639\u0627\u062c\u00bb, /sharehub/share-27.html \u00ab\u062d\u062f \u062a\u0631\u0627\u0634 \u0644\u0645\u06cc\u0646\u06cc\u062a\u00bb; now 5/5 at cap. Skipped by cap: sharehub/share-8, notecast/episode-37 (twin), insight-121"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: 4 authored DefinedTerms #flashcards-c1..c4 in plus/faq-corpus.json insight/insight-124 (not on page); not near-copies of FAQ answers"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 5 questions, all yes/no standalone (no deixis), answers open with \u0628\u0644\u0647/\u062e\u06cc\u0631 -> 5 binary quiz items; 4.12-\u0628: written at 5.6"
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
          "5.0 questions: \u00ab\u0628\u0627 \u0644\u0645\u06cc\u0646\u06cc\u062a \u0645\u06cc\u0634\u0647 \u0633\u0627\u0646\u062a\u0631\u0627\u0644 \u0628\u0632\u0631\u06af \u0631\u0648 \u06a9\u0648\u0686\u06cc\u06a9 \u06a9\u0631\u062f\u061f\u00bb, \u00ab\u0628\u0631\u0627\u06cc \u0628\u0627\u0631\u06cc\u06a9 \u06a9\u0631\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u0628\u0627 \u0648\u0646\u06cc\u0631 \u0628\u0627\u06cc\u062f \u06a9\u0627\u0646\u062a\u06a9\u062a \u0631\u0648 \u0628\u0627\u0632 \u06a9\u0646\u0645\u061f\u00bb, \u00ab\u062d\u062f \u062a\u0631\u0627\u0634 \u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644 \u0644\u0645\u06cc\u0646\u06cc\u062a \u0686\u0642\u062f\u0631\u0647\u061f\u00bb, \u00ab\u0644\u0645\u06cc\u0646\u06cc\u062a \u0631\u0648\u06cc \u0639\u0627\u062c \u0632\u0648\u062f\u062a\u0631 \u0645\u06cc\u0634\u06a9\u0646\u0647\u061f\u00bb. Reused canonical only, no mint: #\u0646\u06a9\u062a\u0647_\u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc (series); #\u0628\u0627\u0632_\u06a9\u0631\u062f\u0646_\u06a9\u0627\u0646\u062a\u06a9\u062a (decision, 3p) \u00ab\u0628\u0644\u0647\u060c \u0627\u0645\u0627 \u0634\u0631\u0637 \u0622\u0646 \u0628\u0627\u0632 \u0634\u062f\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a \u0628\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627 \u0627\u0633\u062a.\u00bb; #\u062a\u0631\u0627\u0634_\u0644\u0645\u06cc\u0646\u06cc\u062a (8p) \u00ab\u2026\u0641\u0642\u0637 \u062a\u0627 \u062c\u0627\u06cc\u06cc \u06a9\u0647 \u062a\u0631\u0627\u0634 \u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644 \u0648 \u0645\u0627\u0631\u062c\u06cc\u0646 \u0622\u0646 \u062f\u0631 \u0645\u06cc\u0646\u0627 \u0628\u0627\u0642\u06cc \u0628\u0645\u0627\u0646\u062f.\u00bb; #\u0645\u06cc\u0646\u0627\u06cc_\u062f\u0646\u062f\u0627\u0646 (3p) \u00ab\u2026\u062a\u0631\u0627\u0634 \u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644 \u0628\u06cc\u0634\u062a\u0631\u06cc \u0644\u0627\u0632\u0645 \u0627\u0633\u062a \u0648 \u0645\u06cc\u0646\u0627\u06cc \u0627\u06cc\u0646 \u0646\u0627\u062d\u06cc\u0647 \u0646\u0627\u0632\u06a9 \u0627\u0633\u062a.\u00bb; #\u0628\u0642\u0627\u06cc_\u0631\u0633\u062a\u0648\u0631\u06cc\u0634\u0646 (5p) \u00ab\u0645\u06cc\u0632\u0627\u0646 \u0628\u0642\u0627 \u0628\u0631\u0627\u06cc \u062a\u0631\u0627\u0634\u200c\u0647\u0627\u06cc \u0645\u062d\u062f\u0648\u062f \u0628\u0647 \u0645\u06cc\u0646\u0627 \u06f9\u06f9 \u062f\u0631\u0635\u062f\u2026\u00bb; #\u0639\u0627\u062c (5p, with specific) \u00ab\u0639\u0628\u0648\u0631 \u0627\u0632 \u0622\u0646 \u0648 \u0631\u0633\u06cc\u062f\u0646 \u0628\u0647 \u0639\u0627\u062c\u060c \u0634\u06a9\u0633\u062a \u0648\u0646\u06cc\u0631 \u0631\u0627 \u0628\u06cc\u0634\u062a\u0631 \u0645\u06cc\u200c\u06a9\u0646\u062f.\u00bb; #\u0644\u0645\u06cc\u0646\u06cc\u062a_\u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc umbrella. Composition gate pass; --reach REACHABLE (visible under #\u0628\u0627\u0632_\u06a9\u0631\u062f\u0646_\u06a9\u0627\u0646\u062a\u06a9\u062a #4, #\u0645\u06cc\u0646\u0627\u06cc_\u062f\u0646\u062f\u0627\u0646 #4); page template has no chip row"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain: clinical-124 appended at array end, key set/order equal to clinical-123 (asserted); hashtags = 5.0 list; 7 keywords from text, none repeats a hashtag; pillar esthetic/veneers-laminates; hashtag_ref --sync (217/210, articles lists recomputed) + --check OK; build_cabinet_papers --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar esthetic/veneers-laminates exists in live PILLARS; no new subtopic; capsule /pillar/esthetic/ matches"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6: STRONG placements: esthetic after sharehub/share-22 (idx 54), biomimetic after sharehub/share-22 (idx 19); not placed (agent cap 2 full pathways / borderline): fixed-pros STRONG(160), ceramics STRONG(109), treatment-planning ASK; coverage 1.53 per item (baseline 1.38). 4.12-\u0628: 3 MCQ approved in M2 (\u00ab\u0647\u0645\u0647 \u062a\u0627\u06cc\u06cc\u062f\u00bb) written to plus/exam-questions.json insight/insight-124 (ids r-sha1(cid|publish-n)); validate_exam_questions 0 errors"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6-\u0628 candidates: bundle-laminate (esthetic, 8), bundle-biomimetic (6), bundle-bonding (5): all \u00ab\u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1)\u00bb \u2014 insight/ folder is always NO"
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
      "insight/insight-124.html",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-brain.json, dentcast-hashtag-reference.json, index.html, insight/index.html, insight/insight-124.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
