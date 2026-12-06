# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "insight/insight-125"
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
    "content_id": "insight/insight-125",
    "context": {
      "approvals": [
        {
          "decision": "\u062b\u0628\u062a \u0631\u0627\u0628\u0637\u0647\u200c\u06cc \u0641\u06a9\u06cc: \u0642\u0627\u0644\u0628 \u062a\u0645\u0627\u0645 \u0641\u06a9 \u0648 \u0686\u06cc\u0632\u06cc \u0628\u06cc\u0634\u062a\u0631 \u0627\u0632 \u06cc\u06a9 \u062a\u06a9\u0647 \u067e\u0648\u062a\u06cc",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u062f\u0631 \u0627\u06a9\u0644\u0648\u0698\u0646 \u067e\u0627\u06cc\u062f\u0627\u0631\u060c \u062a\u06a9\u0647 \u067e\u0648\u062a\u06cc \u06cc\u0627 \u0645\u0648\u0645 \u0628\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627 \u06a9\u0645\u06a9\u06cc \u0628\u0647 \u0645\u0627\u0646\u062a \u0646\u0645\u06cc\u200c\u06a9\u0646\u062f \u0648 \u0645\u0645\u06a9\u0646 \u0627\u0633\u062a \u0645\u0636\u0631 \u0628\u0627\u0634\u062f\u061b \u062f\u0631 \u0627\u06a9\u0644\u0648\u0698\u0646 \u0646\u0627\u067e\u0627\u06cc\u062f\u0627\u0631\u060c \u0642\u0627\u0644\u0628 \u062a\u0645\u0627\u0645 \u0641\u06a9 \u0648 \u062b\u0628\u062a \u0631\u0627\u0628\u0637\u0647 \u0631\u0648\u06cc \u0631\u06a9\u0648\u0631\u062f \u0628\u06cc\u0633 \u0648 \u0648\u06a9\u0633 \u0631\u06cc\u0645 \u0644\u0627\u0632\u0645 \u0627\u0633\u062a.",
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
          "decision": "founder approved all three redrafted exam questions verbatim: \u00ab\u0647\u0631 \u0633\u0647 \u062a\u0627\u06cc\u06cc\u062f\u060c \u0645\u0646\u062a\u0634\u0631 \u06a9\u0646\u00bb (first draft rejected as AI-sounding, redrafted)",
          "evidence": [
            "chat M2 2026-12-06, draft.json second version"
          ],
          "kind": "exam_questions_m2",
          "status": "confirmed"
        },
        {
          "evidence": [
            "first paragraph of insight/insight-125.html"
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
                "C.4.13: DES COMMENTARY: source_text = page body (des_commentary_block.py, FULL_TEXT, section insight/); isolated claude -p, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9, --tools '' --model opus, modelUsage claude-opus-5-5; des_repair usable, 0 repairs, 0 unverified; score 15 band E; item 4 from insight/index.html declaration; Part3(6): interpretation_fa sentence 3 \u00ab\u0627\u0631\u0632\u0634 \u0639\u0645\u0644\u06cc \u0645\u062a\u0646 \u062f\u0631 \u0645\u0631\u0632\u0628\u0646\u062f\u06cc \u0631\u0648\u0634\u0646 \u0647\u0645\u06cc\u0646 \u062f\u0648 \u0645\u0648\u0642\u0639\u06cc\u062a \u0627\u0633\u062a.\u00bb deleted (evaluative, not in text); no fidelity (basket 1); stored plus/des-scores.json (56 lines)"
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
                "C.2.4: pillar fixed-pros / subtopic impression (interocclusal record, full-arch cast, mounting for fixed restorations; precedent insight-34/63/67/75/80/119/123 impression). Competing: occlusion/occlusal-analysis-adjustment, rejected: page is about records for lab mounting, not occlusal analysis. Standing acceptance."
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room lists 44 terms with room (adhesion/ceramics/cements/caries); none relates to jaw-relation recording/mounting -> 0 qualifying candidates; related terms vertical-dimension-of-occlusion / centric-relation not listed = at cap, not opened",
                "C.4.8: 4.8: applied 1: \u00ab\u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc\u00bb -> /glossary/vertical-dimension-of-occlusion.html (technical VDO sense, first occurrence). Skipped borderline: centric-relation (body says jaw relation generally, not CR); brain entries meta-16/insight-103/insight-2 not referred to at a specific body phrase -> 4.9",
                "C.4.9: 4.9: 2 capsules added (free slots 3): meta-16 \u00ab\u062b\u0628\u062a \u0631\u0627\u0628\u0637\u0647\u0654 \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644 \u0627\u0632 \u062e\u0644\u0641\u00bb, insight-103 \u00ab\u0627\u0635\u0644\u0627\u062d \u0627\u06a9\u0644\u0648\u0698\u0646 \u0628\u0627 \u0628\u0627\u06cc\u062a \u0631\u062c\u06cc\u0633\u062a\u0631\u06cc\u0634\u0646\u00bb. Borderline skipped: insight-2 cross-mount (full-mouth staging), insight-60 full-arch VD/jaw relation (edentulous implant), insight-80 pickup impression. related_cap 4/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0 questions: \u00ab\u0628\u0631\u0627\u06cc \u06a9\u0631\u0627\u0648\u0646 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062e\u0644\u0641\u06cc \u0627\u0646\u062a\u0647\u0627\u06cc \u0622\u0632\u0627\u062f \u0628\u0627\u06cc\u062a \u0631\u0648 \u0686\u0637\u0648\u0631 \u0628\u06af\u06cc\u0631\u0645\u061f\u00bb \u00ab\u067e\u0648\u062a\u06cc \u0628\u0627\u06cc\u062a \u0644\u0627\u0632\u0645\u0647\u061f\u00bb \u00ab\u0642\u0627\u0644\u0628 \u0646\u06cc\u0645\u200c\u0641\u06a9 \u06cc\u0627 \u062a\u0645\u0627\u0645 \u0641\u06a9 \u0628\u0631\u0627\u06cc \u0645\u0627\u0646\u062a\u061f\u00bb \u00ab\u0631\u06a9\u0648\u0631\u062f \u0628\u06cc\u0633 \u0648 \u0648\u06a9\u0633 \u0631\u06cc\u0645 \u0628\u0631\u0627\u06cc \u067e\u0631\u0648\u062a\u0632 \u062b\u0627\u0628\u062a\u061f\u00bb. Tags (all reused, no mint): #\u0646\u06a9\u062a\u0647_\u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc (series); #\u062b\u0628\u062a_\u0631\u0627\u0628\u0637\u0647 (decision, 5 pages) \u00ab\u0631\u0627\u0628\u0637\u0647 \u0628\u0627\u06cc\u062f \u0631\u0648\u06cc \u0631\u06a9\u0648\u0631\u062f \u0628\u06cc\u0633 \u0648 \u0648\u06a9\u0633 \u0631\u06cc\u0645 \u062b\u0628\u062a \u0634\u0648\u062f\u00bb; #\u0627\u0631\u062a\u0628\u0627\u0637_\u0628\u0627_\u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631 (9) \u00ab\u06a9\u0633\u062a \u062a\u0645\u0627\u0645 \u0641\u06a9 \u0647\u0645\u0647\u200c\u06cc \u062a\u0645\u0627\u0633\u200c\u0647\u0627\u06cc \u0645\u0648\u062c\u0648\u062f \u0631\u0627 \u062f\u0631 \u0627\u062e\u062a\u06cc\u0627\u0631 \u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631 \u0645\u06cc\u200c\u06af\u0630\u0627\u0631\u062f\u00bb; #\u0641\u0631\u06cc_\u0627\u0646\u062f (1) \u00ab\u06cc\u0627 \u0627\u0646\u062a\u0647\u0627\u06cc \u0622\u0632\u0627\u062f \u062f\u0627\u0634\u062a\u0647 \u0628\u0627\u0634\u06cc\u0645 ... \u062b\u0628\u062a \u0631\u0627\u0628\u0637\u0647 \u0644\u0627\u0632\u0645 \u0627\u0633\u062a \u0627\u0645\u0627 \u0627\u06cc\u0646 \u0631\u0648\u0634 \u06a9\u0627\u0641\u06cc \u0646\u06cc\u0633\u062a\u00bb; #\u0642\u0627\u0644\u0628\u06af\u06cc\u0631\u06cc (15) \u00ab\u0642\u0627\u0644\u0628 \u0628\u0627\u06cc\u062f \u0627\u0632 \u062a\u0645\u0627\u0645 \u0641\u06a9 \u06af\u0631\u0641\u062a\u0647 \u0634\u0648\u062f\u060c \u0646\u0647 \u0627\u0632 \u0646\u06cc\u0645\u200c\u0641\u06a9\u00bb; #\u0627\u06a9\u0644\u0648\u0698\u0646 (umbrella) \u00ab\u0627\u06af\u0631 \u0627\u06a9\u0644\u0648\u0698\u0646 \u0628\u06cc\u0645\u0627\u0631 \u067e\u0627\u06cc\u062f\u0627\u0631 \u0628\u0627\u0634\u062f\u060c \u0627\u06cc\u0646 \u06a9\u0627\u0631 \u0641\u0627\u06cc\u062f\u0647\u200c\u06cc \u0686\u0646\u062f\u0627\u0646\u06cc \u0646\u062f\u0627\u0631\u062f\u00bb. --reach REACHABLE (#\u0641\u0631\u06cc_\u0627\u0646\u062f rank 2/2). Template has no chip row."
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry clinical-125 appended at array end (30 lines), key set = clinical-124; hashtags = 5.0 list; keywords 8 from text, none repeats a hashtag; pillar fixed-pros/impression. hashtag_ref --sync (ref diff = counts/content_ids/reordering), --check OK, build_cabinet_papers --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: 5.6: pathway_place STRONG fixed-pros (score 67, core 4/4) -> --insert after insight/insight-75 (index 30, no milestone); ASK not placed: implant-prosthetic(47), digital(28), occlusion(20), treatment-planning(18). coverage 1.53 per item (baseline 1.38). 4.12-\u0628: 3 M2-approved MCQs written to plus/exam-questions.json byContent[insight/insight-125] ids r-12228a34, r-4590f0be, r-a178f1c8; validate_exam_questions 0 errors (12 pre-existing warnings, none for this page); drawn by fixed-pros",
                "C.5.6-b: 5.6-\u0628: candidate bundle-crown-prep (continues fixed-pros) -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: folder insight/ is never a bundle step)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /insight/insight-125.html"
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
          "pack.txt read once top to bottom (1815 lines), manifest prepared_not_approved"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (Claude Docs artifact 021716f7, rev 2), paper file no -> normal publish, no 4.10"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed once (671 entries); category clinical (insight/); latest clinical-124 key set type,id,title,caption,hashtags,keywords,page_url,pillar; template insight/insight-124.html; PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q1 type: founder said \u06a9\u0644\u06cc\u0646\u06cc\u06a9\u0627\u0644 -> clinical (insight/), locked"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q2 number: max clinical id 124 + 1 = insight-125 / clinical-125, no gap"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3 text: founder's Claude Docs artifact '\u062b\u0628\u062a \u0631\u0627\u0628\u0637\u0647\u200c\u06cc \u0641\u06a9\u06cc: \u0642\u0627\u0644\u0628 \u062a\u0645\u0627\u0645 \u0641\u06a9 \u0648 \u0686\u06cc\u0632\u06cc \u0628\u06cc\u0634\u062a\u0631 \u0627\u0632 \u06cc\u06a9 \u062a\u06a9\u0647 \u067e\u0648\u062a\u06cc' (8 paragraphs + 1 image)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (no AI tells found; text unchanged)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4 media: one image attached in chat (same as doc image) -> insight/insight125-1.webp; no audio/video"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file attached -> 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: basket 1 COMMENTARY: founder's own clinical reasoning, no DOI/PubMed/references -> source_text = page body"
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
          "Q5 Pulse: agent draft, title-only link line <li><a href=/insight/insight-125.html>{title}</a></li> (standing acceptance). Q6/M2: 3 exam questions approved verbatim (decision exam_questions_m2); written at C.5.6"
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
          "C.1 template lock: insight/insight-124.html (previous clinical page); must stay byte-unchanged (git diff --quiet at C.4)"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "C.2 page built: cp insight-124 -> insight-125 + count-asserted patch; body = founder text verbatim (8 paras) + figure insight125-1.webp (842x473 WebP 19902 B, EXIF none, not enlarged) with doc alt; presentation layer: dc-box-tip around founder's base/wax-rim error paragraph, dc-box-bottom around last paragraph; toggle marker kept; presentation_lint clean"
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
          "pillar fixed-pros / subtopic impression (interocclusal record, full-arch cast, mounting for fixed restorations; precedent insight-34/63/67/75/80/119/123 impression). Competing: occlusion/occlusal-analysis-adjustment, rejected: page is about records for lab mounting, not occlusal analysis. Standing acceptance."
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "capsules \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 /glossary/ + \u0641\u0647\u0631\u0633\u062a \u0645\u0648\u0636\u0648\u0639\u06cc /pillar/fixed-pros/ in dc-related-section (cloned section reset to the 2 capsules)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "insight/index.html hand-maintained: row \u00ab\u0646\u06a9\u062a\u0647\u0654 \u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc \u06f1\u06f2\u06f5 \u2014 <title>\u00bb added on top (git diff 1 line)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates: all datePublished/dateModified/lastReviewed/visible <time> = 2026-12-06 (Tehran today), no 2026-12-05 left"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- insight/insight-124.html: unchanged"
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
          "DES COMMENTARY: source_text = page body (des_commentary_block.py, FULL_TEXT, section insight/); isolated claude -p, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9, --tools '' --model opus, modelUsage claude-opus-5-5; des_repair usable, 0 repairs, 0 unverified; score 15 band E; item 4 from insight/index.html declaration; Part3(6): interpretation_fa sentence 3 \u00ab\u0627\u0631\u0632\u0634 \u0639\u0645\u0644\u06cc \u0645\u062a\u0646 \u062f\u0631 \u0645\u0631\u0632\u0628\u0646\u062f\u06cc \u0631\u0648\u0634\u0646 \u0647\u0645\u06cc\u0646 \u062f\u0648 \u0645\u0648\u0642\u0639\u06cc\u062a \u0627\u0633\u062a.\u00bb deleted (evaluative, not in text); no fidelity (basket 1); stored plus/des-scores.json (56 lines)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room lists 44 terms with room (adhesion/ceramics/cements/caries); none relates to jaw-relation recording/mounting -> 0 qualifying candidates; related terms vertical-dimension-of-occlusion / centric-relation not listed = at cap, not opened"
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
          "4.8: applied 1: \u00ab\u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc\u00bb -> /glossary/vertical-dimension-of-occlusion.html (technical VDO sense, first occurrence). Skipped borderline: centric-relation (body says jaw relation generally, not CR); brain entries meta-16/insight-103/insight-2 not referred to at a specific body phrase -> 4.9"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 2 capsules added (free slots 3): meta-16 \u00ab\u062b\u0628\u062a \u0631\u0627\u0628\u0637\u0647\u0654 \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644 \u0627\u0632 \u062e\u0644\u0641\u00bb, insight-103 \u00ab\u0627\u0635\u0644\u0627\u062d \u0627\u06a9\u0644\u0648\u0698\u0646 \u0628\u0627 \u0628\u0627\u06cc\u062a \u0631\u062c\u06cc\u0633\u062a\u0631\u06cc\u0634\u0646\u00bb. Borderline skipped: insight-2 cross-mount (full-mouth staging), insight-60 full-arch VD/jaw relation (edentulous implant), insight-80 pickup impression. related_cap 4/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: 5 DefinedTerms authored from body (#flashcards-c1..c5, source authored), in plus/faq-corpus.json byContent['insight/insight-125'].definedTermSets; no near-copy of FAQ answers"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 4 binary questions (all self-contained, verdict-first: \u062e\u06cc\u0631/\u062e\u06cc\u0631/\u062e\u06cc\u0631/\u0628\u0644\u0647) -> 4 scored quiz items; no deixis. 4.12-\u0628: written at 5.6"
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
          "5.0 questions: \u00ab\u0628\u0631\u0627\u06cc \u06a9\u0631\u0627\u0648\u0646 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062e\u0644\u0641\u06cc \u0627\u0646\u062a\u0647\u0627\u06cc \u0622\u0632\u0627\u062f \u0628\u0627\u06cc\u062a \u0631\u0648 \u0686\u0637\u0648\u0631 \u0628\u06af\u06cc\u0631\u0645\u061f\u00bb \u00ab\u067e\u0648\u062a\u06cc \u0628\u0627\u06cc\u062a \u0644\u0627\u0632\u0645\u0647\u061f\u00bb \u00ab\u0642\u0627\u0644\u0628 \u0646\u06cc\u0645\u200c\u0641\u06a9 \u06cc\u0627 \u062a\u0645\u0627\u0645 \u0641\u06a9 \u0628\u0631\u0627\u06cc \u0645\u0627\u0646\u062a\u061f\u00bb \u00ab\u0631\u06a9\u0648\u0631\u062f \u0628\u06cc\u0633 \u0648 \u0648\u06a9\u0633 \u0631\u06cc\u0645 \u0628\u0631\u0627\u06cc \u067e\u0631\u0648\u062a\u0632 \u062b\u0627\u0628\u062a\u061f\u00bb. Tags (all reused, no mint): #\u0646\u06a9\u062a\u0647_\u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc (series); #\u062b\u0628\u062a_\u0631\u0627\u0628\u0637\u0647 (decision, 5 pages) \u00ab\u0631\u0627\u0628\u0637\u0647 \u0628\u0627\u06cc\u062f \u0631\u0648\u06cc \u0631\u06a9\u0648\u0631\u062f \u0628\u06cc\u0633 \u0648 \u0648\u06a9\u0633 \u0631\u06cc\u0645 \u062b\u0628\u062a \u0634\u0648\u062f\u00bb; #\u0627\u0631\u062a\u0628\u0627\u0637_\u0628\u0627_\u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631 (9) \u00ab\u06a9\u0633\u062a \u062a\u0645\u0627\u0645 \u0641\u06a9 \u0647\u0645\u0647\u200c\u06cc \u062a\u0645\u0627\u0633\u200c\u0647\u0627\u06cc \u0645\u0648\u062c\u0648\u062f \u0631\u0627 \u062f\u0631 \u0627\u062e\u062a\u06cc\u0627\u0631 \u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631 \u0645\u06cc\u200c\u06af\u0630\u0627\u0631\u062f\u00bb; #\u0641\u0631\u06cc_\u0627\u0646\u062f (1) \u00ab\u06cc\u0627 \u0627\u0646\u062a\u0647\u0627\u06cc \u0622\u0632\u0627\u062f \u062f\u0627\u0634\u062a\u0647 \u0628\u0627\u0634\u06cc\u0645 ... \u062b\u0628\u062a \u0631\u0627\u0628\u0637\u0647 \u0644\u0627\u0632\u0645 \u0627\u0633\u062a \u0627\u0645\u0627 \u0627\u06cc\u0646 \u0631\u0648\u0634 \u06a9\u0627\u0641\u06cc \u0646\u06cc\u0633\u062a\u00bb; #\u0642\u0627\u0644\u0628\u06af\u06cc\u0631\u06cc (15) \u00ab\u0642\u0627\u0644\u0628 \u0628\u0627\u06cc\u062f \u0627\u0632 \u062a\u0645\u0627\u0645 \u0641\u06a9 \u06af\u0631\u0641\u062a\u0647 \u0634\u0648\u062f\u060c \u0646\u0647 \u0627\u0632 \u0646\u06cc\u0645\u200c\u0641\u06a9\u00bb; #\u0627\u06a9\u0644\u0648\u0698\u0646 (umbrella) \u00ab\u0627\u06af\u0631 \u0627\u06a9\u0644\u0648\u0698\u0646 \u0628\u06cc\u0645\u0627\u0631 \u067e\u0627\u06cc\u062f\u0627\u0631 \u0628\u0627\u0634\u062f\u060c \u0627\u06cc\u0646 \u06a9\u0627\u0631 \u0641\u0627\u06cc\u062f\u0647\u200c\u06cc \u0686\u0646\u062f\u0627\u0646\u06cc \u0646\u062f\u0627\u0631\u062f\u00bb. --reach REACHABLE (#\u0641\u0631\u06cc_\u0627\u0646\u062f rank 2/2). Template has no chip row."
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry clinical-125 appended at array end (30 lines), key set = clinical-124; hashtags = 5.0 list; keywords 8 from text, none repeats a hashtag; pillar fixed-pros/impression. hashtag_ref --sync (ref diff = counts/content_ids/reordering), --check OK, build_cabinet_papers --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.5: pillar fixed-pros/impression is live in PILLARS; no new subtopic; capsule /pillar/fixed-pros/ matches pillar.primary"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6: pathway_place STRONG fixed-pros (score 67, core 4/4) -> --insert after insight/insight-75 (index 30, no milestone); ASK not placed: implant-prosthetic(47), digital(28), occlusion(20), treatment-planning(18). coverage 1.53 per item (baseline 1.38). 4.12-\u0628: 3 M2-approved MCQs written to plus/exam-questions.json byContent[insight/insight-125] ids r-12228a34, r-4590f0be, r-a178f1c8; validate_exam_questions 0 errors (12 pre-existing warnings, none for this page); drawn by fixed-pros"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6-\u0628: candidate bundle-crown-prep (continues fixed-pros) -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: folder insight/ is never a bundle step)"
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
      "insight/insight-125.html",
      "insight/insight125-1.webp",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-brain.json, dentcast-hashtag-reference.json, index.html, insight/index.html, insight/insight-125.html, insight/insight125-1.webp, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
