# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "metanotes/meta-26"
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
    "category": "meta",
    "content_id": "metanotes/meta-26",
    "context": {
      "approvals": [
        {
          "decision": "\u0627\u0646\u062a\u062e\u0627\u0628 \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0627\u0628\u0627\u062a\u0645\u0646\u062a\u061b \u0632\u0627\u0648\u06cc\u0647 \u0648 \u0627\u0631\u062a\u0641\u0627\u0639 \u0631\u0627 \u0686\u0637\u0648\u0631 \u062a\u0639\u06cc\u06cc\u0646 \u06a9\u0646\u06cc\u0645\u061f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0627 \u0686\u0646\u062f \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0622\u0645\u062f\u0647 \u06a9\u0647 \u0647\u0646\u0648\u0632 \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a\u06cc \u0631\u0648\u06cc\u0634\u0627\u0646 \u0628\u0633\u062a\u0647 \u0646\u0634\u062f\u0647. \u0632\u0627\u0648\u06cc\u0647\u060c \u0627\u0631\u062a\u0641\u0627\u0639 \u0644\u062b\u0647\u200c\u0627\u06cc \u0648 \u062c\u0647\u062a \u0647\u0631 \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0631\u0627 \u0686\u0637\u0648\u0631 \u062a\u0639\u06cc\u06cc\u0646 \u06a9\u0646\u06cc\u0645\u060c \u0628\u062f\u0648\u0646 \u0627\u06cc\u0646\u200c\u06a9\u0647 \u0627\u0632 \u0647\u0631 \u0632\u0627\u0648\u06cc\u0647 \u0686\u0646\u062f \u0642\u0637\u0639\u0647 \u0628\u062e\u0631\u06cc\u0645\u061f",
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
          "answer": "\u0647\u0631 \u0633\u0647 \u062a\u0627\u06cc\u06cc\u062f",
          "evidence": [
            "founder chat message 2026-12-04: \u0647\u0631 \u0633\u0647 \u062a\u0627\u06cc\u06cc\u062f"
          ],
          "kind": "m2_exam_questions_v1",
          "scope": "three drafted MCQ questions for metanotes/meta-26, verbatim as shown in chat"
        },
        {
          "evidence": [
            "first paragraph of metanotes/meta-26.html"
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
                "C.4.13: DES COMMENTARY: block tools/des_commentary_block.py (FULL_TEXT, section metanotes/); run: cd $(mktemp -d) && claude -p --system-prompt-file .dentcast/des-v3.7-knowledge.md (sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9) --tools '' --model opus --no-session-persistence; modelUsage claude-opus-5-5; des_repair: usable, 0 repairs, 0 unverified; verify_publish --des-text ok; Part 3(6) interpretation_fa sentences checked, no change. Score 15 band E. Checklist: reasoning 4, evidence-relation 0, scope 3, labeled 3 (section declaration metanotes/index.html, note present). Fidelity [null]: COMMENTARY, des_fidelity_units zero SOURCE units. Stored plus/des-scores.json key metanotes/meta-26 (json_append, +59 lines)."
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
                "C.2.4: Pillar (standing acceptance, clear fit): primary=implantology, subtopic=prosthetic-components (\u00ab\u0627\u062c\u0632\u0627\u060c \u0627\u0628\u0627\u062a\u0645\u0646\u062a\u060c \u0627\u062a\u0635\u0627\u0644\u0627\u062a \u0648 \u067e\u06cc\u0686\u200c\u0647\u0627\u00bb) \u2014 the piece is about choosing multi-unit abutment angle/height/orientation. Competing: digital/digital-workflow (scan workflow is the method, not the subject) \u2014 not chosen."
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room; strong candidates glossary/scan-body and glossary/abutment both at_cap 5/5 (recorded \u00abat cap\u00bb, not edited); borderline intraoral-scanner, screw-retained not linked (passing mention). 0 back-links written.",
                "C.4.8: 4.8 inline links (first occurrence, strong): \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a\u200c\u0647\u0627 -> /episodes/episode-108.html (episode on multi-unit abutments); \u0627\u0633\u06a9\u0646\u200c\u0628\u0627\u062f\u06cc -> /glossary/scan-body.html; \u0627\u0633\u06a9\u0646 \u062f\u0627\u062e\u0644\u200c\u062f\u0647\u0627\u0646\u06cc -> /glossary/intraoral-scanner.html; \u0641\u062a\u0648\u06af\u0631\u0627\u0645\u062a\u0631\u06cc -> /episodes/episode-144-2.html (photogrammetry in full-arch scanning). Skipped borderline: \u0627\u0628\u0627\u062a\u0645\u0646\u062a in \u00ab\u0633\u0637\u062d \u0627\u0628\u0627\u062a\u0645\u0646\u062a (Abutment Level)\u00bb -> glossary/abutment (level term, not the component concept).",
                "C.4.9: 4.9: section had 2 capsules, 3 free; added strongest: episode-108 \u00ab\u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0627\u0628\u0627\u062a\u0645\u0646\u062a\u200c\u0647\u0627\u00bb, share-61 \u00ab\u062b\u0628\u062a \u0645\u0648\u0642\u0639\u06cc\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062f\u0631 \u0641\u0648\u0644\u200c\u0622\u0631\u0686 \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644\u00bb, episode-144-2 \u00ab\u0641\u062a\u0648\u06af\u0631\u0627\u0645\u062a\u0631\u06cc \u062f\u0631 \u0627\u0633\u06a9\u0646 \u0641\u0648\u0644 \u0622\u0631\u0686\u00bb. Skipped (no slot / weaker): episode-133 scan bodies, insight-110 impression tools, share-56 full-arch scan trust, meta-17. related_cap 5/5."
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0 hashtags, all reused canonical, no mint: #\u0627\u0646\u062a\u062e\u0627\u0628_\u0627\u0628\u0627\u062a\u0645\u0646\u062a (decision; resolves: \u00ab\u062f\u0631 \u0646\u0647\u0627\u06cc\u062a \u0628\u0647 \u0631\u0648\u0634 \u062f\u06cc\u06af\u0631\u06cc \u0631\u0633\u06cc\u062f\u0645: \u0627\u0646\u062a\u062e\u0627\u0628 \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0631\u0627 \u0628\u0647 \u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631 \u0628\u0633\u067e\u0627\u0631\u0645.\u00bb), #\u0645\u0648\u0644\u062a\u06cc_\u06cc\u0648\u0646\u06cc\u062a_\u0627\u0628\u0627\u062a\u0645\u0646\u062a (3p; \u00ab\u0628\u0631\u0627\u06cc \u0647\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0628\u0627\u06cc\u062f \u0633\u0647 \u0645\u0648\u0631\u062f \u0645\u0634\u062e\u0635 \u0634\u0648\u062f\u2026\u00bb), #\u0627\u0628\u0627\u062a\u0645\u0646\u062a_\u0632\u0627\u0648\u06cc\u0647_\u062f\u0627\u0631 (1p; \u00ab\u2026\u0628\u0627\u06cc\u062f \u0645\u0634\u062e\u0635 \u0634\u0648\u062f \u0627\u06cc\u0646 \u06a9\u062c\u06cc \u0628\u0647 \u06a9\u062f\u0627\u0645 \u0633\u0645\u062a \u0642\u0631\u0627\u0631 \u0628\u06af\u06cc\u0631\u062f\u2026\u00bb), #\u0641\u0648\u062a\u0648\u06af\u0631\u0627\u0645\u062a\u0631\u06cc (3p; \u00ab\u0641\u062a\u0648\u06af\u0631\u0627\u0645\u062a\u0631\u06cc \u0647\u0645 \u062c\u0627\u06cc \u0627\u06cc\u0646 \u0645\u0631\u062d\u0644\u0647 \u0631\u0627 \u0646\u0645\u06cc\u200c\u06af\u06cc\u0631\u062f\u2026\u00bb), #\u0627\u0631\u062a\u0628\u0627\u0637_\u0628\u0627_\u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631 (8p; \u00ab\u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631 \u0628\u0627\u06cc\u062f \u062a\u0648\u0627\u0646\u0627\u06cc\u06cc \u06a9\u0627\u0631 \u0628\u0627 \u0646\u0631\u0645\u200c\u0627\u0641\u0632\u0627\u0631\u2026 \u0631\u0627 \u062f\u0627\u0634\u062a\u0647 \u0628\u0627\u0634\u062f\u00bb), #\u0627\u0633\u06a9\u0646_\u0628\u0627\u062f\u06cc (9p; \u00ab\u0627\u0633\u06a9\u0646\u200c\u0628\u0627\u062f\u06cc \u0645\u0633\u062a\u0642\u06cc\u0645\u0627\u064b \u0631\u0648\u06cc \u062e\u0648\u062f \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0642\u0631\u0627\u0631 \u0645\u06cc\u200c\u06af\u06cc\u0631\u062f\u2026\u00bb), #\u0627\u0628\u0627\u062a\u0645\u0646\u062a umbrella. Questions: \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0632\u0627\u0648\u06cc\u0647\u200c\u062f\u0627\u0631 \u0631\u0648 \u0686\u0637\u0648\u0631 \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0646\u0645\u061f / \u0632\u0627\u0648\u06cc\u0647 \u0648 \u0627\u0631\u062a\u0641\u0627\u0639 multi unit \u0631\u0648 \u0627\u0632 \u06a9\u062c\u0627 \u0628\u0641\u0647\u0645\u0645\u061f / \u06a9\u06cc\u062a \u067e\u0644\u0646\u06cc\u0646\u06af \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0646\u062f\u0627\u0631\u0645 \u0686\u06cc\u06a9\u0627\u0631 \u06a9\u0646\u0645\u061f / \u0627\u0631\u062a\u0641\u0627\u0639 \u0644\u062b\u0647\u200c\u0627\u06cc \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0631\u0648 \u06a9\u06cc \u0627\u0633\u06a9\u0646 \u06a9\u0646\u0645\u061f. --reach REACHABLE (visible under 4 tags). --sync run (counts/article lists, tool-owned), --check OK, build_cabinet_papers --check OK. Template has no chip row."
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: Brain entry meta-26 appended at absolute end (json_append, +29 lines), key set identical to meta-25; title copied from founder line (after \u00ab\u0627\u06cc\u062f\u0647\u0654 \u0628\u06cc\u0633\u062a\u200c\u0648\u0634\u0634\u0645: \u00bb), caption agent-proposed (standing acceptance), pillar implantology/prosthetic-components"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: 5.6 pathways (pathway_place.py): STRONG implant-prosthetic -> inserted after sharehub/share-56 (index 31); STRONG fixed-pros -> inserted after sharehub/share-56 (index 74); not placed (ASK/borderline): treatment-planning, occlusion, implant-surgical, digital, esthetic. Coverage: 1.53 per item (baseline 1.38, already above before). 4.12-\u0628: 3 founder-approved MCQs written to plus/exam-questions.json byContent[metanotes/meta-26] ids r-e8b05c32, r-fc86c9f6, r-a199bb69; validate_exam_questions 0 errors (12 pre-existing warnings).",
                "C.5.6-b: 5.6-\u0628 bundles: candidates bundle-implant-parts, bundle-implant-impression (implant-prosthetic), bundle-crown-prep (fixed-pros) \u2014 all \u00ab\u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1)\u00bb: folder metanotes/ is excluded by construction"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /metanotes/meta-26.html"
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
          "pack.txt read once (readpack meta/no/no/commentary, manifest sha in scratch)"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder artifact 1Wvd7pcqHVtnuzCMitfpB3 rev 2), no paper file -> normal publish, no paper branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed once; category meta, latest meta-25 key set [type,id,title,caption,hashtags,keywords,page_url,pillar]; PILLARS read live from main"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Type locked: meta (obvious: founder title \u00ab\u0627\u06cc\u062f\u0647\u0654 \u0628\u06cc\u0633\u062a\u200c\u0648\u0634\u0634\u0645\u00bb, metanotes series)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Number: meta-26 (max meta-25 + 1, no gap)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Text: founder artifact 1Wvd7pcqHVtnuzCMitfpB3 rev 2 (identical to article.txt in founder zip idea-26.zip)"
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
          "Media: 3 images from founder zip (01-angles.jpg, 02-direction.jpg, 03-exocad.jpg) with founder captions; to be converted to webp metanotes/meta-26-{1,2,3}.webp"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file attached -> step 4.10 branch inactive (documented skip)"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: basket 1 COMMENTARY - founder's own clinical workflow, no DOI/PubMed id/references; source_text = page body"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (not a \u0686\u0627\u0644\u0634) - plain idea article"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q5 Pulse: agent title-only line (standing acceptance): <li><a href=/metanotes/meta-26.html>\u0627\u0646\u062a\u062e\u0627\u0628 \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0627\u0628\u0627\u062a\u0645\u0646\u062a\u061b \u0632\u0627\u0648\u06cc\u0647 \u0648 \u0627\u0631\u062a\u0641\u0627\u0639 \u0631\u0627 \u0686\u0637\u0648\u0631 \u062a\u0639\u06cc\u06cc\u0646 \u06a9\u0646\u06cc\u0645\u061f</a></li>. Q6 M2: 3 MCQ drafted, --draft-check 0 errors 0 warnings, founder answer \u00ab\u0647\u0631 \u0633\u0647 \u062a\u0627\u06cc\u06cc\u062f\u00bb (all three approved verbatim)"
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
        "reason": "LiteCast branch: locked category is meta, not LiteCast (module 03 step 0)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.1",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only; category meta",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.2",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only; category meta",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only; category meta",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only; category meta",
        "status": "skipped"
      },
      {
        "evidence": [
          "Template: metanotes/meta-25.html (latest meta page), must stay byte-unchanged (git diff --quiet at C.4)"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Page metanotes/meta-26.html cloned from meta-25 via patch script with count asserts: body = founder text (artifact rev 2 / article.txt) 15 blocks, 3 figures (meta-26-{1,2,3}.webp, founder captions), title/meta/JSON-LD/canonical swapped, lang-btn -> <!-- dc-lang-toggle:off -->, template semantic links dropped. Presentation (standing acceptance): one dc-key frame on \u00ab\u062f\u0631 \u0646\u0647\u0627\u06cc\u062a \u0628\u0647 \u0631\u0648\u0634 \u062f\u06cc\u06af\u0631\u06cc \u0631\u0633\u06cc\u062f\u0645\u2026\u00bb, one \u0646\u06a9\u062a\u0647\u200c\u06cc \u0628\u0627\u0644\u06cc\u0646\u06cc box on the \u00ab\u062f\u0648\u0645\u060c \u0627\u0646\u062a\u062e\u0627\u0628 \u0627\u0631\u062a\u0641\u0627\u0639 \u0644\u062b\u0647\u200c\u0627\u06cc\u2026\u00bb paragraph; presentation_lint clean. Lead = founder's own first paragraph. No chip row in template."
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
          "Pillar (standing acceptance, clear fit): primary=implantology, subtopic=prosthetic-components (\u00ab\u0627\u062c\u0632\u0627\u060c \u0627\u0628\u0627\u062a\u0645\u0646\u062a\u060c \u0627\u062a\u0635\u0627\u0644\u0627\u062a \u0648 \u067e\u06cc\u0686\u200c\u0647\u0627\u00bb) \u2014 the piece is about choosing multi-unit abutment angle/height/orientation. Competing: digital/digital-workflow (scan workflow is the method, not the subject) \u2014 not chosen."
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u00ab\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631\u00bb section: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 /glossary/ + \u0641\u0647\u0631\u0633\u062a \u0645\u0648\u0636\u0648\u0639\u06cc /pillar/implantology/ (canonical root); template's meta-25 semantic links removed from the clone"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "metanotes/index.html hand-maintained: appended <li> \u00ab\u0627\u06cc\u062f\u0647\u0654 \u0628\u06cc\u0633\u062a\u200c\u0648\u0634\u0634\u0645: \u2026\u00bb after meta-25 and ItemList ListItem position 26 (same method as queue_apply.metanote_itemlist); git diff +7 lines"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Dates: datePublished/dateModified/lastReviewed and visible trustline times = 2026-12-04 (today), inherited from clone and verified"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- metanotes/meta-25.html: clean (template unchanged)"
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
          "DES COMMENTARY: block tools/des_commentary_block.py (FULL_TEXT, section metanotes/); run: cd $(mktemp -d) && claude -p --system-prompt-file .dentcast/des-v3.7-knowledge.md (sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9) --tools '' --model opus --no-session-persistence; modelUsage claude-opus-5-5; des_repair: usable, 0 repairs, 0 unverified; verify_publish --des-text ok; Part 3(6) interpretation_fa sentences checked, no change. Score 15 band E. Checklist: reasoning 4, evidence-relation 0, scope 3, labeled 3 (section declaration metanotes/index.html, note present). Fidelity [null]: COMMENTARY, des_fidelity_units zero SOURCE units. Stored plus/des-scores.json key metanotes/meta-26 (json_append, +59 lines)."
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room; strong candidates glossary/scan-body and glossary/abutment both at_cap 5/5 (recorded \u00abat cap\u00bb, not edited); borderline intraoral-scanner, screw-retained not linked (passing mention). 0 back-links written."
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
          "4.8 inline links (first occurrence, strong): \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a\u200c\u0647\u0627 -> /episodes/episode-108.html (episode on multi-unit abutments); \u0627\u0633\u06a9\u0646\u200c\u0628\u0627\u062f\u06cc -> /glossary/scan-body.html; \u0627\u0633\u06a9\u0646 \u062f\u0627\u062e\u0644\u200c\u062f\u0647\u0627\u0646\u06cc -> /glossary/intraoral-scanner.html; \u0641\u062a\u0648\u06af\u0631\u0627\u0645\u062a\u0631\u06cc -> /episodes/episode-144-2.html (photogrammetry in full-arch scanning). Skipped borderline: \u0627\u0628\u0627\u062a\u0645\u0646\u062a in \u00ab\u0633\u0637\u062d \u0627\u0628\u0627\u062a\u0645\u0646\u062a (Abutment Level)\u00bb -> glossary/abutment (level term, not the component concept)."
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: section had 2 capsules, 3 free; added strongest: episode-108 \u00ab\u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0627\u0628\u0627\u062a\u0645\u0646\u062a\u200c\u0647\u0627\u00bb, share-61 \u00ab\u062b\u0628\u062a \u0645\u0648\u0642\u0639\u06cc\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062f\u0631 \u0641\u0648\u0644\u200c\u0622\u0631\u0686 \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644\u00bb, episode-144-2 \u00ab\u0641\u062a\u0648\u06af\u0631\u0627\u0645\u062a\u0631\u06cc \u062f\u0631 \u0627\u0633\u06a9\u0646 \u0641\u0648\u0644 \u0622\u0631\u0686\u00bb. Skipped (no slot / weaker): episode-133 scan bodies, insight-110 impression tools, share-56 full-arch scan trust, meta-17. related_cap 5/5."
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11 flashcards: plus/faq-corpus.json byContent[metanotes/meta-26].definedTermSets, 4 DefinedTerms #flashcards-c1..c4: c1 faq (sourceFaqIndex 3, rewritten as concept, not near-copy), c2-c4 authored (angled MUA orientation; Fixture Level scan; Abutment Level scan). Skipped FAQ 0,1,2,4 as decision/procedural-shaped."
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12 FAQ: 5 standalone questions (no deixis); 3 binary (\u0622\u06cc\u0627\u2026) with \u00ab\u062e\u06cc\u0631\u061b\u00bb verdict first -> 3 scored quiz items; 2 open (what/when). 4.12-\u0628: written at 5.6."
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
          "5.0 hashtags, all reused canonical, no mint: #\u0627\u0646\u062a\u062e\u0627\u0628_\u0627\u0628\u0627\u062a\u0645\u0646\u062a (decision; resolves: \u00ab\u062f\u0631 \u0646\u0647\u0627\u06cc\u062a \u0628\u0647 \u0631\u0648\u0634 \u062f\u06cc\u06af\u0631\u06cc \u0631\u0633\u06cc\u062f\u0645: \u0627\u0646\u062a\u062e\u0627\u0628 \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0631\u0627 \u0628\u0647 \u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631 \u0628\u0633\u067e\u0627\u0631\u0645.\u00bb), #\u0645\u0648\u0644\u062a\u06cc_\u06cc\u0648\u0646\u06cc\u062a_\u0627\u0628\u0627\u062a\u0645\u0646\u062a (3p; \u00ab\u0628\u0631\u0627\u06cc \u0647\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0628\u0627\u06cc\u062f \u0633\u0647 \u0645\u0648\u0631\u062f \u0645\u0634\u062e\u0635 \u0634\u0648\u062f\u2026\u00bb), #\u0627\u0628\u0627\u062a\u0645\u0646\u062a_\u0632\u0627\u0648\u06cc\u0647_\u062f\u0627\u0631 (1p; \u00ab\u2026\u0628\u0627\u06cc\u062f \u0645\u0634\u062e\u0635 \u0634\u0648\u062f \u0627\u06cc\u0646 \u06a9\u062c\u06cc \u0628\u0647 \u06a9\u062f\u0627\u0645 \u0633\u0645\u062a \u0642\u0631\u0627\u0631 \u0628\u06af\u06cc\u0631\u062f\u2026\u00bb), #\u0641\u0648\u062a\u0648\u06af\u0631\u0627\u0645\u062a\u0631\u06cc (3p; \u00ab\u0641\u062a\u0648\u06af\u0631\u0627\u0645\u062a\u0631\u06cc \u0647\u0645 \u062c\u0627\u06cc \u0627\u06cc\u0646 \u0645\u0631\u062d\u0644\u0647 \u0631\u0627 \u0646\u0645\u06cc\u200c\u06af\u06cc\u0631\u062f\u2026\u00bb), #\u0627\u0631\u062a\u0628\u0627\u0637_\u0628\u0627_\u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631 (8p; \u00ab\u0644\u0627\u0628\u0631\u0627\u062a\u0648\u0627\u0631 \u0628\u0627\u06cc\u062f \u062a\u0648\u0627\u0646\u0627\u06cc\u06cc \u06a9\u0627\u0631 \u0628\u0627 \u0646\u0631\u0645\u200c\u0627\u0641\u0632\u0627\u0631\u2026 \u0631\u0627 \u062f\u0627\u0634\u062a\u0647 \u0628\u0627\u0634\u062f\u00bb), #\u0627\u0633\u06a9\u0646_\u0628\u0627\u062f\u06cc (9p; \u00ab\u0627\u0633\u06a9\u0646\u200c\u0628\u0627\u062f\u06cc \u0645\u0633\u062a\u0642\u06cc\u0645\u0627\u064b \u0631\u0648\u06cc \u062e\u0648\u062f \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0642\u0631\u0627\u0631 \u0645\u06cc\u200c\u06af\u06cc\u0631\u062f\u2026\u00bb), #\u0627\u0628\u0627\u062a\u0645\u0646\u062a umbrella. Questions: \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0632\u0627\u0648\u06cc\u0647\u200c\u062f\u0627\u0631 \u0631\u0648 \u0686\u0637\u0648\u0631 \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0646\u0645\u061f / \u0632\u0627\u0648\u06cc\u0647 \u0648 \u0627\u0631\u062a\u0641\u0627\u0639 multi unit \u0631\u0648 \u0627\u0632 \u06a9\u062c\u0627 \u0628\u0641\u0647\u0645\u0645\u061f / \u06a9\u06cc\u062a \u067e\u0644\u0646\u06cc\u0646\u06af \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0646\u062f\u0627\u0631\u0645 \u0686\u06cc\u06a9\u0627\u0631 \u06a9\u0646\u0645\u061f / \u0627\u0631\u062a\u0641\u0627\u0639 \u0644\u062b\u0647\u200c\u0627\u06cc \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0631\u0648 \u06a9\u06cc \u0627\u0633\u06a9\u0646 \u06a9\u0646\u0645\u061f. --reach REACHABLE (visible under 4 tags). --sync run (counts/article lists, tool-owned), --check OK, build_cabinet_papers --check OK. Template has no chip row."
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Brain entry meta-26 appended at absolute end (json_append, +29 lines), key set identical to meta-25; title copied from founder line (after \u00ab\u0627\u06cc\u062f\u0647\u0654 \u0628\u06cc\u0633\u062a\u200c\u0648\u0634\u0634\u0645: \u00bb), caption agent-proposed (standing acceptance), pillar implantology/prosthetic-components"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.5: pillar implantology/prosthetic-components exists in live PILLARS; capsule /pillar/implantology/ matches pillar.primary; no new subtopic"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6 pathways (pathway_place.py): STRONG implant-prosthetic -> inserted after sharehub/share-56 (index 31); STRONG fixed-pros -> inserted after sharehub/share-56 (index 74); not placed (ASK/borderline): treatment-planning, occlusion, implant-surgical, digital, esthetic. Coverage: 1.53 per item (baseline 1.38, already above before). 4.12-\u0628: 3 founder-approved MCQs written to plus/exam-questions.json byContent[metanotes/meta-26] ids r-e8b05c32, r-fc86c9f6, r-a199bb69; validate_exam_questions 0 errors (12 pre-existing warnings)."
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6-\u0628 bundles: candidates bundle-implant-parts, bundle-implant-impression (implant-prosthetic), bundle-crown-prep (fixed-pros) \u2014 all \u00ab\u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1)\u00bb: folder metanotes/ is excluded by construction"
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
      "metanotes/index.html",
      "metanotes/meta-26-1.webp",
      "metanotes/meta-26-2.webp",
      "metanotes/meta-26-3.webp",
      "metanotes/meta-26.html",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-brain.json, dentcast-hashtag-reference.json, index.html, metanotes/index.html, metanotes/meta-26-1.webp, metanotes/meta-26-2.webp, metanotes/meta-26-3.webp, metanotes/meta-26.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
