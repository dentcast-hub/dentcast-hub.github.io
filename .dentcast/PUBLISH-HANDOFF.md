# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "litecast/lite-CAST50"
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
    "content_id": "litecast/lite-CAST50",
    "context": {
      "approvals": [
        {
          "decision": "\u0641\u0644\u0648\u0634\u06cc\u067e ICOI \u0686\u06cc\u0633\u062a \u0648 \u0686\u0647 \u062a\u0641\u0627\u0648\u062a\u06cc \u0628\u0627 \u062a\u062e\u0635\u0635 \u062f\u0627\u0631\u062f\u061f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0641\u0644\u0648\u0634\u06cc\u067e ICOI \u0639\u0646\u0648\u0627\u0646\u06cc \u0627\u0633\u062a \u06a9\u0647 \u06cc\u06a9 \u0627\u0646\u062c\u0645\u0646 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0628\u0647 \u0627\u0639\u0636\u0627\u06cc \u062e\u0648\u062f \u0645\u06cc\u200c\u062f\u0647\u062f. \u062f\u0631 \u0627\u06cc\u0646 \u0645\u062a\u0646 \u0645\u06cc\u200c\u062e\u0648\u0627\u0646\u06cc\u062f \u0627\u06cc\u0646 \u0639\u0646\u0648\u0627\u0646 \u0686\u0637\u0648\u0631 \u06af\u0631\u0641\u062a\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f\u060c \u0686\u0647 \u062a\u0641\u0627\u0648\u062a\u06cc \u0628\u0627 \u062a\u062e\u0635\u0635 \u062f\u0627\u0631\u062f \u0648 \u0686\u0631\u0627 \u0647\u0645\u06cc\u0634\u06af\u06cc \u0646\u06cc\u0633\u062a.",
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
            "first paragraph of litecast/lite-CAST50.html"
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
                "C.5.0: hashtags: questions \u00ab\u0641\u0644\u0648\u0634\u06cc\u067e ICOI \u06cc\u0639\u0646\u06cc \u0645\u062a\u062e\u0635\u0635 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u061f\u00bb, \u00ab\u0645\u062f\u0631\u06a9 \u0641\u0644\u0648\u0634\u06cc\u067e ICOI \u0645\u0639\u062a\u0628\u0631\u0647\u061f\u00bb, \u00ab\u0641\u0644\u0648\u0634\u06cc\u067e \u0628\u0627 \u062a\u062e\u0635\u0635 \u0686\u0647 \u0641\u0631\u0642\u06cc \u062f\u0627\u0631\u0647\u061f\u00bb. #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc (series); #\u0627\u0646\u062a\u062e\u0627\u0628_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 (decision, reused) <- \u00ab\u0627\u06cc\u0646 \u0639\u0646\u0648\u0627\u0646 \u062a\u062e\u0635\u0635 \u0646\u06cc\u0633\u062a\u060c \u0645\u062f\u0631\u06a9 \u062f\u0627\u0646\u0634\u06af\u0627\u0647\u06cc \u0646\u06cc\u0633\u062a \u0648 \u0641\u0642\u0637 \u062a\u0627 \u0648\u0642\u062a\u06cc \u0645\u0639\u062a\u0628\u0631 \u0627\u0633\u062a \u06a9\u0647 \u0639\u0636\u0648\u06cc\u062a \u062a\u0645\u062f\u06cc\u062f \u0634\u0648\u062f\u00bb; #\u0641\u0644\u0648\u0634\u06cc\u067e_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc (specific, MINTED via .dentcast/hashtag-batches/154-litecast-50.json: no existing concept, corroborated by lite-CAST49 which was retagged in lite-glossary.json; aliases dental fellowship / \u0641\u0644\u0648\u0634\u06cc\u0628 / \u0645\u062f\u0631\u06a9 \u0641\u0644\u0648\u0634\u06cc\u067e, finglish none; bridge: no library equivalent) <- \u00ab\u0641\u0644\u0648\u0634\u06cc\u067e ICOI \u0639\u0646\u0648\u0627\u0646\u06cc \u0627\u0633\u062a \u06a9\u0647 \u06cc\u06a9 \u0627\u0646\u062c\u0645\u0646 \u0628\u0647 \u0639\u0636\u0648 \u062e\u0648\u062f \u0645\u06cc\u200c\u062f\u0647\u062f ... \u0627\u06cc\u0646 \u0639\u0646\u0648\u0627\u0646 \u0645\u062f\u0631\u06a9 \u062f\u0627\u0646\u0634\u06af\u0627\u0647\u06cc \u06cc\u0627 \u0645\u0642\u0637\u0639 \u062a\u062d\u0635\u06cc\u0644\u06cc \u0646\u06cc\u0633\u062a\u00bb; #\u0627\u06cc\u0645\u067e\u0644\u0646\u062a (umbrella, in addition) <- \u00ab\u06cc\u06a9 \u0627\u0646\u062c\u0645\u0646 \u062d\u0631\u0641\u0647\u200c\u0627\u06cc \u062f\u0631 \u0632\u0645\u06cc\u0646\u0647\u200c\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062f\u0646\u062f\u0627\u0646\u06cc \u0627\u0633\u062a\u00bb. --sync ok, --check OK, build_cabinet_papers --check OK, --reach REACHABLE; template has no chip row"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: litecast-50 appended to LightGlossary via read_raw/json_append/write_raw; keys identical to litecast-49; litecast-49 hashtags gained #\u0641\u0644\u0648\u0634\u06cc\u067e_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc via json_replace_value; json valid; git diff +24/-0; no dentcast-brain.json entry (Hard Rule 10)"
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
          "reading pack read once top to bottom (tools/dentcast_publish_readpack.py --category litecast --attached-paper no --challenge no --des-basket research --isolated-call yes --sources one)"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder artifact doc 99718394\u2026, private input), paper file no -> normal publish, no paper branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "litecast/lite-glossary.json parsed: 49 entries, latest litecast-49 schema keys type,id,title,caption,hashtags,keywords,page_url; template litecast/lite-CAST49.html (no image, no chip row, no lang-btn)"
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
          "next number litecast-50 (max 49 + 1), page litecast/lite-CAST50.html"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text from founder artifact doc (claude.ai artifact 99718394\u2026, rev 1); title = doc H1, caption = doc \u062a\u0648\u0636\u06cc\u062d \u0645\u062a\u0627 line (founder strings, copied). Doc slug suggestion icoi-fellowship not used: LiteCast URL pattern lite-CASTN.html"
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
          "media: LiteCast schema has no media field; template lite-CAST49 carries no image -> nothing to collect"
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
          "Pulse: LiteCast convention - no Pulse line (precedent lite-CAST43..49), documented skip; Q6 exam questions/M2: not drafted for LiteCast (module 07 4.12-\u0628); no M1 (no open facts)"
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
          "entry litecast-50 will be appended to LightGlossary with keys of litecast-49 (type,id,title,caption,hashtags,keywords,page_url); no brain entry"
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
          "structure cloned from lite-CAST49 (h2 sections, ul lists, dc-related-section capsules, source as dc-disclaimer line per lite-CAST49 precedent); no new linking scheme"
        ],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "runs: steps 1-4 against lite-CAST49, 5.0 against library; 2.4 skipped; Pulse LiteCast convention (none)"
        ],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "template litecast/lite-CAST49.html locked; git diff --quiet passes"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "page litecast/lite-CAST50.html cloned from lite-CAST49 + count-asserted patch (CRLF kept): body = text of record verbatim (founder lead + 6 h2 sections incl. 2 ul lists + \u062e\u0644\u0627\u0635\u0647 + disclaimer + 1 source line in dc-disclaimer with link to icoi.org), title x6 / caption x4 swapped, URL x5, dates x7 -> 2026-12-16, about=MedicalProcedure Dental implant; no lang-btn in template; JSON-LD parses; presentation_lint clean; no presentation boxes/chips added (standing acceptance: short patient page, author headings already structure it)"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "0.5 in-body LiteCast links: analyzed body vs 49 entries, 0 applied. Borderline skipped: \u00ab\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062f\u0646\u062f\u0627\u0646\u06cc\u00bb -> CAST12 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0686\u06cc\u0633\u062a (field named as context, not explained); \u00ab\u062a\u062e\u0635\u0635\u00bb -> CAST49 (the body does not refer to the Genoa course); \u00ab\u0645\u062f\u0631\u06a9 \u062f\u0627\u0646\u0634\u06af\u0627\u0647\u06cc\u00bb -> CAST11 (selection criteria not discussed at that spot)"
        ],
        "id": "C.0.5",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "0.6 \u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631 replaced with 2 LiteCast capsules: CAST49 \u0641\u0644\u0648\u0634\u06cc\u067e \u0632\u06cc\u0628\u0627\u06cc\u06cc \u062c\u0646\u0648\u0627 \u0648 \u062a\u0641\u0627\u0648\u062a \u0622\u0646 \u0628\u0627 \u062a\u062e\u0635\u0635 (same question: a fellowship title vs specialty), CAST11 \u0645\u0639\u06cc\u0627\u0631 \u062f\u0631\u0633\u062a \u0627\u0646\u062a\u062e\u0627\u0628 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 (reading titles when choosing a dentist); skipped borderline CAST12 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0686\u06cc\u0633\u062a, CAST46 \u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u0642\u0628\u0644 \u0627\u0632 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a (implant topic, not the credential question); related_cap count 2"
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
          "dates: datePublished/dateModified/lastReviewed and both trustline <time> = 2026-12-16; no stale date (grep 2026-12-15 = 0)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- litecast/lite-CAST49.html passes (template bytes unchanged; its glossary entry hashtags changed in lite-glossary.json only)"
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
          "hashtags: questions \u00ab\u0641\u0644\u0648\u0634\u06cc\u067e ICOI \u06cc\u0639\u0646\u06cc \u0645\u062a\u062e\u0635\u0635 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u061f\u00bb, \u00ab\u0645\u062f\u0631\u06a9 \u0641\u0644\u0648\u0634\u06cc\u067e ICOI \u0645\u0639\u062a\u0628\u0631\u0647\u061f\u00bb, \u00ab\u0641\u0644\u0648\u0634\u06cc\u067e \u0628\u0627 \u062a\u062e\u0635\u0635 \u0686\u0647 \u0641\u0631\u0642\u06cc \u062f\u0627\u0631\u0647\u061f\u00bb. #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc (series); #\u0627\u0646\u062a\u062e\u0627\u0628_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 (decision, reused) <- \u00ab\u0627\u06cc\u0646 \u0639\u0646\u0648\u0627\u0646 \u062a\u062e\u0635\u0635 \u0646\u06cc\u0633\u062a\u060c \u0645\u062f\u0631\u06a9 \u062f\u0627\u0646\u0634\u06af\u0627\u0647\u06cc \u0646\u06cc\u0633\u062a \u0648 \u0641\u0642\u0637 \u062a\u0627 \u0648\u0642\u062a\u06cc \u0645\u0639\u062a\u0628\u0631 \u0627\u0633\u062a \u06a9\u0647 \u0639\u0636\u0648\u06cc\u062a \u062a\u0645\u062f\u06cc\u062f \u0634\u0648\u062f\u00bb; #\u0641\u0644\u0648\u0634\u06cc\u067e_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc (specific, MINTED via .dentcast/hashtag-batches/154-litecast-50.json: no existing concept, corroborated by lite-CAST49 which was retagged in lite-glossary.json; aliases dental fellowship / \u0641\u0644\u0648\u0634\u06cc\u0628 / \u0645\u062f\u0631\u06a9 \u0641\u0644\u0648\u0634\u06cc\u067e, finglish none; bridge: no library equivalent) <- \u00ab\u0641\u0644\u0648\u0634\u06cc\u067e ICOI \u0639\u0646\u0648\u0627\u0646\u06cc \u0627\u0633\u062a \u06a9\u0647 \u06cc\u06a9 \u0627\u0646\u062c\u0645\u0646 \u0628\u0647 \u0639\u0636\u0648 \u062e\u0648\u062f \u0645\u06cc\u200c\u062f\u0647\u062f ... \u0627\u06cc\u0646 \u0639\u0646\u0648\u0627\u0646 \u0645\u062f\u0631\u06a9 \u062f\u0627\u0646\u0634\u06af\u0627\u0647\u06cc \u06cc\u0627 \u0645\u0642\u0637\u0639 \u062a\u062d\u0635\u06cc\u0644\u06cc \u0646\u06cc\u0633\u062a\u00bb; #\u0627\u06cc\u0645\u067e\u0644\u0646\u062a (umbrella, in addition) <- \u00ab\u06cc\u06a9 \u0627\u0646\u062c\u0645\u0646 \u062d\u0631\u0641\u0647\u200c\u0627\u06cc \u062f\u0631 \u0632\u0645\u06cc\u0646\u0647\u200c\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062f\u0646\u062f\u0627\u0646\u06cc \u0627\u0633\u062a\u00bb. --sync ok, --check OK, build_cabinet_papers --check OK, --reach REACHABLE; template has no chip row"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "litecast-50 appended to LightGlossary via read_raw/json_append/write_raw; keys identical to litecast-49; litecast-49 hashtags gained #\u0641\u0644\u0648\u0634\u06cc\u067e_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc via json_replace_value; json valid; git diff +24/-0; no dentcast-brain.json entry (Hard Rule 10)"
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
      ".dentcast/hashtag-batches/154-litecast-50.json",
      "dentcast-hashtag-reference.json",
      "litecast/index.html",
      "litecast/lite-CAST50.html",
      "litecast/lite-glossary.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/hashtag-batches/154-litecast-50.json, dentcast-hashtag-reference.json, litecast/index.html, litecast/lite-CAST50.html, litecast/lite-glossary.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
