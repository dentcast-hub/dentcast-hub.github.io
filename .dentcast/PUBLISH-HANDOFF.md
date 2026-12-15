# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "litecast/lite-CAST49"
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
    "category": "litecast",
    "content_id": "litecast/lite-CAST49",
    "context": {
      "approvals": [
        {
          "decision": "\u0641\u0644\u0648\u0634\u06cc\u067e \u0632\u06cc\u0628\u0627\u06cc\u06cc \u062f\u0627\u0646\u0634\u06af\u0627\u0647 \u062c\u0646\u0648\u0627 (\u0698\u0646\u0648\u0627) \u0686\u06cc\u0633\u062a \u0648 \u0622\u06cc\u0627 \u0647\u0645\u0627\u0646 \u062a\u062e\u0635\u0635 \u0627\u0633\u062a\u061f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0641\u0644\u0648\u0634\u06cc\u067e \u0632\u06cc\u0628\u0627\u06cc\u06cc \u062f\u0627\u0646\u0634\u06af\u0627\u0647 \u062c\u0646\u0648\u0627 (\u0698\u0646\u0648\u0627) \u0627\u06cc\u062a\u0627\u0644\u06cc\u0627 \u0686\u0647 \u062f\u0648\u0631\u0647\u200c\u0627\u06cc \u0627\u0633\u062a\u060c \u0686\u0646\u062f \u0633\u0627\u0639\u062a \u0627\u0633\u062a \u0648 \u0686\u0647 \u0641\u0631\u0642\u06cc \u0628\u0627 \u062a\u062e\u0635\u0635 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc \u062f\u0627\u0631\u062f\u061f \u062a\u0648\u0636\u06cc\u062d \u0633\u0627\u062f\u0647 \u0628\u0631\u0627\u06cc \u0628\u06cc\u0645\u0627\u0631\u0627\u0646.",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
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
          "evidence": [
            "first paragraph of litecast/lite-CAST49.html"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "first paragraph of litecast/lite-CAST49.html = founder doc first paragraph"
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
                "C.4.13 skipped: LiteCast \u2014 outside the specialist DES ecosystem (Hard Rule 10, module 08)"
              ],
              "scope": "scientific",
              "status": "not_applicable"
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
                "C.2.4 skipped: LiteCast exception: no pillar/subtopic (module 03 0.4, module 04 2.4)"
              ],
              "scope": "taxonomy",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "C.4.7 skipped: LiteCast isolation (module 03 0.2): no glossary back-links",
                "C.4.8 skipped: LiteCast: counterpart 0.5 (C.0.5) applied instead",
                "C.4.9 skipped: LiteCast: counterpart 0.6 (C.0.6) applied instead"
              ],
              "scope": "links",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "C.5.0: hashtags: questions \u00ab\u0641\u0644\u0648\u0634\u06cc\u067e \u0632\u06cc\u0628\u0627\u06cc\u06cc \u0698\u0646\u0648\u0627 \u06cc\u0639\u0646\u06cc \u0645\u062a\u062e\u0635\u0635 \u0632\u06cc\u0628\u0627\u06cc\u06cc\u061f\u00bb, \u00ab\u0645\u062f\u0631\u06a9 \u0641\u0644\u0648\u0634\u06cc\u067e \u0632\u06cc\u0628\u0627\u06cc\u06cc \u062c\u0646\u0648\u0627 \u0645\u0639\u062a\u0628\u0631\u0647\u061f\u00bb, \u00ab\u0627\u0632 \u06a9\u062c\u0627 \u0628\u0641\u0647\u0645\u0645 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u0645 \u0645\u062a\u062e\u0635\u0635\u0647\u061f\u00bb. #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc (series); #\u0627\u0646\u062a\u062e\u0627\u0628_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 (decision, MINTED via .dentcast/hashtag-batches/153-litecast-49.json: decision-level, already carried by lite-CAST11; aliases choosing a dentist / dentist credentials / \u0627\u0646\u062a\u062e\u0627\u0628 \u062f\u0646\u062f\u0627\u0646\u200c\u067e\u0632\u0634\u06a9 / \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 \u062e\u0648\u0628, finglish none; bridge: no library equivalent) <- \u00ab\u0627\u06cc\u0646 \u0639\u0646\u0648\u0627\u0646 \u0628\u0647 \u062a\u0646\u0647\u0627\u06cc\u06cc \u0628\u0647 \u0645\u0639\u0646\u06cc \u0645\u062a\u062e\u0635\u0635 \u0628\u0648\u062f\u0646 \u0646\u06cc\u0633\u062a\u00bb; #\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc_\u0632\u06cc\u0628\u0627\u06cc\u06cc (2 pages, specific) <- \u00ab\u0646\u0627\u0645 \u0631\u0633\u0645\u06cc \u0622\u0646 ... \u062f\u06cc\u067e\u0644\u0645 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc \u0632\u06cc\u0628\u0627\u06cc\u06cc \u0648 \u062a\u0631\u0645\u06cc\u0645\u06cc \u067e\u06cc\u0634\u0631\u0641\u062a\u0647 \u0627\u0633\u062a\u00bb; #\u0632\u06cc\u0628\u0627\u06cc\u06cc (umbrella, in addition) <- \u00ab\u06cc\u06a9 \u062f\u0648\u0631\u0647\u200c\u06cc \u0622\u0645\u0648\u0632\u0634\u06cc \u06a9\u0648\u062a\u0627\u0647 \u062f\u0631 \u0632\u0645\u06cc\u0646\u0647\u200c\u06cc \u0632\u06cc\u0628\u0627\u06cc\u06cc \u062f\u0646\u062f\u0627\u0646 \u06af\u0630\u0631\u0627\u0646\u062f\u0647 \u0627\u0633\u062a\u00bb. --reach REACHABLE; template has no chip row"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: litecast-49 appended to LightGlossary via read_raw/json_append/write_raw; keys identical to litecast-48; json valid; git diff +24/-0; no dentcast-brain.json entry; hashtag_ref --sync/--check OK, build_cabinet_papers --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6 skipped: LiteCast: patient-facing, documented skip (module 10 5.6); no exam questions (4.12-\u0628 not drafted for LiteCast)",
                "C.5.6-b skipped: LiteCast: no full-pathway placement, no bundle candidates"
              ],
              "scope": "pathways",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "LiteCast follows its own Pulse convention"
              ],
              "scope": "pulse",
              "status": "not_applicable"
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
          "pack.txt read top to bottom: dentcast_publish_readpack.py --category litecast --attached-paper no --challenge no --des-basket research --isolated-call yes (16 sources, 171170 selected bytes)"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder artifact doc db4cd437\u2026, private input), paper file no -> normal publish, no paper branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "litecast/lite-glossary.json parsed: 48 entries, latest litecast-48 schema keys type,id,title,caption,hashtags,keywords,page_url; template litecast/lite-CAST48.html (no image, no chip row, no lang-btn)"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type litecast, named by founder (\u0644\u0627\u06cc\u062a \u06a9\u0633\u062a)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number litecast-49 (max 48 + 1), page litecast/lite-CAST49.html"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text from founder artifact doc (claude.ai artifact db4cd437\u2026, rev 9) after founder asked to apply review suggestions; title = doc H1, caption = doc \u062a\u0648\u0636\u06cc\u062d \u0645\u062a\u0627 line (founder strings, copied). Doc slug suggestion genoa-esthetic-fellowship not used: LiteCast URL pattern lite-CASTN.html"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5 de-AI scan: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (no AI tells); title/caption untouched"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: LiteCast schema has no media field; template lite-CAST48 carries no image -> nothing to collect"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file attached"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: LiteCast canonical exception (module 08): no DES basket, C.4.13 skipped"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (plain article), not a Challenge"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Pulse: LiteCast convention - no Pulse line (precedent lite-CAST43..48), documented skip; Q6 exam questions/M2: not drafted for LiteCast (module 07 4.12-\u0628); no M1 (no open facts)"
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "LiteCast branch active (Hard Rule 10): source of truth litecast/lite-glossary.json, isolated track"
        ],
        "id": "C.0",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "entry litecast-49 will be appended to LightGlossary with keys of litecast-48 (type,id,title,caption,hashtags,keywords,page_url); no brain entry"
        ],
        "id": "C.0.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "isolation: no specialist capsules, no 4.7/4.8/4.9; only LiteCast links"
        ],
        "id": "C.0.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "structure cloned from lite-CAST48 (h2 sections, dc-related-section capsules, sources as dc-disclaimer lines per lite-CAST34 precedent); no new linking scheme"
        ],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "runs: steps 1-4 against lite-CAST48, 5.0 against library; 2.4 skipped; Pulse LiteCast convention (none)"
        ],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "template litecast/lite-CAST48.html locked; git diff --quiet passes"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "page litecast/lite-CAST49.html cloned from lite-CAST48 + count-asserted patch (CRLF kept): body = text of record verbatim (founder lead + 5 h2 sections + FAQ h2 with 4 h3 Q&A + disclaimer + 3 source lines in dc-disclaimer per lite-CAST34 precedent), title x6 / caption x4 swapped, URL x5, dates x7 -> 2026-12-15, about=MedicalProcedure Esthetic and restorative dentistry; no lang-btn in template; JSON-LD parses; presentation_lint clean; no presentation boxes/chips added"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "0.5 in-body LiteCast links: analyzed body vs 48 entries, 0 applied. Borderline skipped: \u00ab\u0645\u062a\u062e\u0635\u0635 \u0628\u0648\u062f\u0646\u00bb -> CAST11 (choosing a dentist; phrase is about the specialist title, not the selection criteria the target discusses); \u00ab\u0632\u06cc\u0628\u0627\u06cc\u06cc \u062f\u0646\u062f\u0627\u0646\u00bb -> CAST7/CAST40 (generic mention)"
        ],
        "id": "C.0.5",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "0.6 \u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631 replaced with 2 LiteCast capsules: CAST11 \u0645\u0639\u06cc\u0627\u0631 \u062f\u0631\u0633\u062a \u0627\u0646\u062a\u062e\u0627\u0628 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 (titles/rankings vs real criteria when choosing a dentist), CAST40 \u0644\u0645\u06cc\u0646\u062a \u0645\u06cc\u06a9\u0631\u0648\u0645\u0648\u0631\u0641 \u0648 \u0648\u0627\u0642\u0639\u06cc\u062a \u062a\u0628\u0644\u06cc\u063a\u0627\u062a (esthetic-dentistry advertising claims); skipped borderline CAST7 (laminate choice), CAST45"
        ],
        "id": "C.0.6",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": "LiteCast exception: no pillar/subtopic (module 03 0.4, module 04 2.4)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": "LiteCast: no specialist capsules; section filled by 0.6",
        "status": "skipped"
      },
      {
        "evidence": [
          "litecast/index.html hand-maintained: one <li> added at top (newest first) matching siblings markup, label = title; git diff +1/-0"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates: datePublished/dateModified/lastReviewed and both trustline <time> = 2026-12-15; no stale date (grep 2026-12-10 = 0)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- litecast/lite-CAST48.html passes"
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
        "evidence": [],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": "LiteCast \u2014 outside the specialist DES ecosystem (Hard Rule 10, module 08)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.7",
        "module": "05-semantic-linking.md",
        "reason": "LiteCast isolation (module 03 0.2): no glossary back-links",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.7-b",
        "module": "05-semantic-linking.md",
        "reason": "4.7-\u0628: skipped \u2014 not a glossary publish",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": "LiteCast: counterpart 0.5 (C.0.5) applied instead",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": "LiteCast: counterpart 0.6 (C.0.6) applied instead",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": "LiteCast category exception (module 07 4.11)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.12",
        "module": "07-flashcards-and-quiz.md",
        "reason": "LiteCast sole category exception (module 07 4.12)",
        "status": "skipped"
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
          "hashtags: questions \u00ab\u0641\u0644\u0648\u0634\u06cc\u067e \u0632\u06cc\u0628\u0627\u06cc\u06cc \u0698\u0646\u0648\u0627 \u06cc\u0639\u0646\u06cc \u0645\u062a\u062e\u0635\u0635 \u0632\u06cc\u0628\u0627\u06cc\u06cc\u061f\u00bb, \u00ab\u0645\u062f\u0631\u06a9 \u0641\u0644\u0648\u0634\u06cc\u067e \u0632\u06cc\u0628\u0627\u06cc\u06cc \u062c\u0646\u0648\u0627 \u0645\u0639\u062a\u0628\u0631\u0647\u061f\u00bb, \u00ab\u0627\u0632 \u06a9\u062c\u0627 \u0628\u0641\u0647\u0645\u0645 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u0645 \u0645\u062a\u062e\u0635\u0635\u0647\u061f\u00bb. #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc (series); #\u0627\u0646\u062a\u062e\u0627\u0628_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 (decision, MINTED via .dentcast/hashtag-batches/153-litecast-49.json: decision-level, already carried by lite-CAST11; aliases choosing a dentist / dentist credentials / \u0627\u0646\u062a\u062e\u0627\u0628 \u062f\u0646\u062f\u0627\u0646\u200c\u067e\u0632\u0634\u06a9 / \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 \u062e\u0648\u0628, finglish none; bridge: no library equivalent) <- \u00ab\u0627\u06cc\u0646 \u0639\u0646\u0648\u0627\u0646 \u0628\u0647 \u062a\u0646\u0647\u0627\u06cc\u06cc \u0628\u0647 \u0645\u0639\u0646\u06cc \u0645\u062a\u062e\u0635\u0635 \u0628\u0648\u062f\u0646 \u0646\u06cc\u0633\u062a\u00bb; #\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc_\u0632\u06cc\u0628\u0627\u06cc\u06cc (2 pages, specific) <- \u00ab\u0646\u0627\u0645 \u0631\u0633\u0645\u06cc \u0622\u0646 ... \u062f\u06cc\u067e\u0644\u0645 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc \u0632\u06cc\u0628\u0627\u06cc\u06cc \u0648 \u062a\u0631\u0645\u06cc\u0645\u06cc \u067e\u06cc\u0634\u0631\u0641\u062a\u0647 \u0627\u0633\u062a\u00bb; #\u0632\u06cc\u0628\u0627\u06cc\u06cc (umbrella, in addition) <- \u00ab\u06cc\u06a9 \u062f\u0648\u0631\u0647\u200c\u06cc \u0622\u0645\u0648\u0632\u0634\u06cc \u06a9\u0648\u062a\u0627\u0647 \u062f\u0631 \u0632\u0645\u06cc\u0646\u0647\u200c\u06cc \u0632\u06cc\u0628\u0627\u06cc\u06cc \u062f\u0646\u062f\u0627\u0646 \u06af\u0630\u0631\u0627\u0646\u062f\u0647 \u0627\u0633\u062a\u00bb. --reach REACHABLE; template has no chip row"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "litecast-49 appended to LightGlossary via read_raw/json_append/write_raw; keys identical to litecast-48; json valid; git diff +24/-0; no dentcast-brain.json entry; hashtag_ref --sync/--check OK, build_cabinet_papers --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": "LiteCast: no pillar/subtopic recorded (step 2.4 skipped)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": "LiteCast: patient-facing, documented skip (module 10 5.6); no exam questions (4.12-\u0628 not drafted for LiteCast)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.5.6-b",
        "module": "10-brain-and-pathways.md",
        "reason": "LiteCast: no full-pathway placement, no bundle candidates",
        "status": "skipped"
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
      ".dentcast/hashtag-batches/153-litecast-49.json",
      "dentcast-hashtag-reference.json",
      "litecast/index.html",
      "litecast/lite-CAST49.html",
      "litecast/lite-glossary.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/hashtag-batches/153-litecast-49.json, dentcast-hashtag-reference.json, litecast/index.html, litecast/lite-CAST49.html, litecast/lite-glossary.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
