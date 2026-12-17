# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "litecast/lite-CAST51"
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
    "content_id": "litecast/lite-CAST51",
    "context": {
      "approvals": [
        {
          "decision": "\u0627\u0633\u062a\u0639\u0644\u0627\u0645 \u062f\u0646\u062f\u0627\u0646\u200c\u067e\u0632\u0634\u06a9 \u0627\u0632 \u0646\u0638\u0627\u0645 \u067e\u0632\u0634\u06a9\u06cc: \u0686\u0637\u0648\u0631 \u0628\u0641\u0647\u0645\u06cc\u0645 \u062f\u0646\u062f\u0627\u0646\u200c\u067e\u0632\u0634\u06a9 \u0645\u062c\u0648\u0632 \u062f\u0627\u0631\u062f\u061f",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u0627 \u0633\u0627\u06cc\u062a \u062c\u0633\u062a\u062c\u0648\u06cc \u0627\u0639\u0636\u0627\u06cc \u0646\u0638\u0627\u0645 \u067e\u0632\u0634\u06a9\u06cc \u062f\u0631 \u0686\u0646\u062f \u062f\u0642\u06cc\u0642\u0647 \u0628\u0628\u06cc\u0646\u06cc\u062f \u062f\u0646\u062f\u0627\u0646\u200c\u067e\u0632\u0634\u06a9\u06cc \u06a9\u0647 \u062f\u0631 \u0627\u06cc\u0646\u0633\u062a\u0627\u06af\u0631\u0627\u0645 \u067e\u06cc\u062f\u0627 \u06a9\u0631\u062f\u0647\u200c\u0627\u06cc\u062f \u0639\u0636\u0648 \u0646\u0638\u0627\u0645 \u067e\u0632\u0634\u06a9\u06cc \u0627\u0633\u062a \u06cc\u0627 \u0646\u0647\u061b \u0645\u0631\u0627\u062d\u0644 \u0627\u0633\u062a\u0639\u0644\u0627\u0645\u060c \u0646\u062a\u06cc\u062c\u0647\u200c\u0647\u0627 \u0648 \u0627\u06af\u0631 \u0646\u0627\u0645\u06cc \u067e\u06cc\u062f\u0627 \u0646\u0634\u062f.",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "caption",
          "status": "confirmed"
        },
        {
          "decision": "agent-authored lead kept",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "authored-intro",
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
          "from_step": "C.4.7",
          "kind": "dependency_invalidation_v1",
          "reason": "C.4.7 was skipped with a placeholder reason \"x\" by a mistyped call; reopening to record the canonical LiteCast exception",
          "superseded": {
            "approvals": [],
            "delivery": [],
            "inputs": [],
            "steps": [
              {
                "evidence": [],
                "id": "C.4.7",
                "module": "05-semantic-linking.md",
                "reason": "x",
                "status": "skipped"
              },
              {
                "evidence": [],
                "id": "C.4.7-b",
                "module": "05-semantic-linking.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.8",
                "module": "05-semantic-linking.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.9",
                "module": "05-semantic-linking.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.11",
                "module": "07-flashcards-and-quiz.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.12",
                "module": "07-flashcards-and-quiz.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.14",
                "module": "09-challenge.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.5.0",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.5",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.5.5",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.5.6",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.5.6-b",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.6",
                "module": "11-build-and-version.md",
                "reason": null,
                "status": "pending"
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
            "first paragraph of litecast/lite-CAST51.html"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "agent_authored",
          "source_ref": "first paragraph of litecast/lite-CAST51.html"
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
                "C.5.0: hashtags: questions \u00ab\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc \u06a9\u0647 \u0627\u0632 \u0627\u06cc\u0646\u0633\u062a\u0627 \u067e\u06cc\u062f\u0627 \u06a9\u0631\u062f\u0645 \u0645\u062c\u0648\u0632 \u062f\u0627\u0631\u0647\u061f\u00bb, \u00ab\u0686\u0637\u0648\u0631 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 \u0631\u0648 \u062a\u0648 \u0633\u0627\u06cc\u062a \u0646\u0638\u0627\u0645 \u067e\u0632\u0634\u06a9\u06cc \u0627\u0633\u062a\u0639\u0644\u0627\u0645 \u06a9\u0646\u0645\u061f\u00bb, \u00ab\u0627\u0633\u0645 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 \u062a\u0648 \u0646\u0638\u0627\u0645 \u067e\u0632\u0634\u06a9\u06cc \u0646\u06cc\u0648\u0645\u062f \u06cc\u0639\u0646\u06cc \u0686\u06cc\u061f\u00bb. #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc (series); #\u0627\u0646\u062a\u062e\u0627\u0628_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 (decision, reused) <- \u00ab\u067e\u06cc\u0634 \u0627\u0632 \u0627\u0646\u062a\u062e\u0627\u0628 \u062f\u0646\u062f\u0627\u0646\u200c\u067e\u0632\u0634\u06a9\u06cc \u06a9\u0647 \u062f\u0631 \u0641\u0636\u0627\u06cc \u0645\u062c\u0627\u0632\u06cc \u067e\u06cc\u062f\u0627 \u06a9\u0631\u062f\u0647\u200c\u0627\u06cc\u062f\u060c \u0646\u0627\u0645 \u0627\u0648 \u0631\u0627 \u062f\u0631 \u0633\u0627\u06cc\u062a \u062c\u0633\u062a\u062c\u0648\u06cc \u0627\u0639\u0636\u0627\u06cc \u0646\u0638\u0627\u0645 \u067e\u0632\u0634\u06a9\u06cc \u0648\u0627\u0631\u062f \u06a9\u0646\u06cc\u062f.\u00bb; #\u0627\u06cc\u0646\u0633\u062a\u0627\u06af\u0631\u0627\u0645 (specific, 2 pages, reused) <- \u00ab\u0635\u0641\u062d\u0647\u200c\u06cc \u0634\u06cc\u06a9\u060c \u0648\u06cc\u062f\u06cc\u0648\u0647\u0627\u06cc \u0632\u06cc\u0627\u062f \u0648 \u0639\u0646\u0648\u0627\u0646\u200c\u0647\u0627\u06cc\u06cc \u06a9\u0647 \u062f\u0631 \u0628\u06cc\u0648 \u0646\u0648\u0634\u062a\u0647 \u0634\u062f\u0647 \u0686\u06cc\u0632\u06cc \u062f\u0631\u0628\u0627\u0631\u0647\u200c\u06cc \u0645\u062c\u0648\u0632 \u06a9\u0627\u0631 \u0622\u0646 \u0641\u0631\u062f \u0646\u0645\u06cc\u200c\u06af\u0648\u06cc\u062f.\u00bb; #\u0627\u06cc\u0645\u0646\u06cc_\u0628\u06cc\u0645\u0627\u0631 (specific, 2 pages, reused) <- \u00ab\u0627\u06af\u0631 \u0628\u0627 \u0634\u0645\u0627\u0631\u0647 \u0647\u0645 \u06a9\u0633\u06cc \u067e\u06cc\u062f\u0627 \u0646\u0634\u062f\u060c \u0628\u0647\u062a\u0631 \u0627\u0633\u062a \u067e\u06cc\u0634 \u0627\u0632 \u0634\u0631\u0648\u0639 \u062f\u0631\u0645\u0627\u0646 \u062f\u0648\u0628\u0627\u0631\u0647 \u0641\u06a9\u0631 \u06a9\u0646\u06cc\u062f.\u00bb; no mint (\u0646\u0638\u0627\u0645 \u067e\u0632\u0634\u06a9\u06cc/\u0627\u0633\u062a\u0639\u0644\u0627\u0645 have no library concept and no second resolving page -> keywords); --reach REACHABLE (#1 under #\u0627\u0646\u062a\u062e\u0627\u0628_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9); --sync no diff; --check OK; build_cabinet_papers --check OK"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: litecast-51 appended to LightGlossary via read_raw/json_append/write_raw; keys identical to litecast-50; json valid; git diff +23/-0; no dentcast-brain.json entry (Hard Rule 10)"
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
          "readpack pack.txt 1535 lines, prepared_not_approved, sources per pack.json"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text to publish yes (agent-authored from founder request + founder screenshots/recording), paper file no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: category litecast; source of truth litecast/lite-glossary.json (50 entries, latest litecast-50 lite-CAST50.html); template lite-CAST50.html; no brain entry, no pillar"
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
          "next number litecast-51 (max 50 + 1), page litecast/lite-CAST51.html"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "founder request in chat: simple high-SEO LiteCast explainer on checking a dentist on the Medical Council member search, using the founder own screenshots/screen recording, without the joke name; body, title and caption agent-authored under standing acceptance; facts limited to what the founder screenshots show (form fields, site notes, result columns, no-result message)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5 de-AI pass on agent text: no formulaic openers/cliches kept; \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: 2 images from the founder screen recording (private input, not committed): empty search form frame ~6.8s, and the results page cropped below the query box (no names shown, no Google/avatar part); saved as litecast/litecast51-*.webp"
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
          "Pulse: LiteCast convention - no Pulse line (precedent lite-CAST43..50), documented skip; Q6 exam questions/M2: not drafted for LiteCast (module 07 4.12-\u0628); no M1 (no open facts)"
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
          "entry litecast-51 will be appended to LightGlossary with keys of litecast-50 (type,id,title,caption,hashtags,keywords,page_url); no brain entry"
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
          "structure cloned from lite-CAST50 (h2 sections, ul/ol lists, dc-related-section capsules, source as dc-disclaimer line); figure.hero image markup and og:image/JSON-LD image per lite-CAST44 precedent; no new linking scheme"
        ],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "runs: steps 1-4 against lite-CAST50, 5.0 against library; 2.4 skipped; Pulse LiteCast convention (none)"
        ],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "template litecast/lite-CAST50.html locked; git diff --quiet passes"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "page litecast/lite-CAST51.html cloned from lite-CAST50 + count-asserted patch (CRLF kept): agent-authored body (lead p + 7 h2 sections, 1 ol, 2 figure.hero images from founder recording without names/avatar, \u062e\u0644\u0627\u0635\u0647, disclaimer, source line membersearch.irimc.org); title x6/caption x4/URL/dates replaced; og:image + twitter summary_large_image + JSON-LD primaryImageOfPage/image per lite-CAST44; about -> Thing \"Choosing a licensed dentist\"; no lang-btn in template (none to replace); presentation_lint clean; JSON-LD parses; rendered in Chromium, both images load"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "0.5 in-body LiteCast links: 1 applied \u00ab\u0641\u0644\u0648\u0634\u06cc\u067e\u200c\u0647\u0627\u06cc\u06cc\u00bb -> /litecast/lite-CAST50.html (body says bio fellowships must be checked separately; CAST50 explains a fellowship title). Borderline skipped: \u00ab\u0627\u0646\u062a\u062e\u0627\u0628 \u062f\u0646\u062f\u0627\u0646\u200c\u067e\u0632\u0634\u06a9\u06cc\u00bb -> CAST11 (kept for capsule only)"
        ],
        "id": "C.0.5",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "0.6 \u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631 replaced with 3 LiteCast capsules: CAST11 \u0645\u0639\u06cc\u0627\u0631 \u062f\u0631\u0633\u062a \u0627\u0646\u062a\u062e\u0627\u0628 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 (choosing a dentist), CAST50 \u0641\u0644\u0648\u0634\u06cc\u067e ICOI (reading bio titles), CAST49 \u0641\u0644\u0648\u0634\u06cc\u067e \u0632\u06cc\u0628\u0627\u06cc\u06cc \u062c\u0646\u0648\u0627 (reading bio titles); no specialist capsules"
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
          "dates: datePublished/dateModified/lastReviewed and both trustline <time> = 2026-12-17; no stale date (grep 2026-12-16 = 0)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- litecast/lite-CAST50.html passes (template bytes unchanged)"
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
          "hashtags: questions \u00ab\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc \u06a9\u0647 \u0627\u0632 \u0627\u06cc\u0646\u0633\u062a\u0627 \u067e\u06cc\u062f\u0627 \u06a9\u0631\u062f\u0645 \u0645\u062c\u0648\u0632 \u062f\u0627\u0631\u0647\u061f\u00bb, \u00ab\u0686\u0637\u0648\u0631 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 \u0631\u0648 \u062a\u0648 \u0633\u0627\u06cc\u062a \u0646\u0638\u0627\u0645 \u067e\u0632\u0634\u06a9\u06cc \u0627\u0633\u062a\u0639\u0644\u0627\u0645 \u06a9\u0646\u0645\u061f\u00bb, \u00ab\u0627\u0633\u0645 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 \u062a\u0648 \u0646\u0638\u0627\u0645 \u067e\u0632\u0634\u06a9\u06cc \u0646\u06cc\u0648\u0645\u062f \u06cc\u0639\u0646\u06cc \u0686\u06cc\u061f\u00bb. #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc (series); #\u0627\u0646\u062a\u062e\u0627\u0628_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 (decision, reused) <- \u00ab\u067e\u06cc\u0634 \u0627\u0632 \u0627\u0646\u062a\u062e\u0627\u0628 \u062f\u0646\u062f\u0627\u0646\u200c\u067e\u0632\u0634\u06a9\u06cc \u06a9\u0647 \u062f\u0631 \u0641\u0636\u0627\u06cc \u0645\u062c\u0627\u0632\u06cc \u067e\u06cc\u062f\u0627 \u06a9\u0631\u062f\u0647\u200c\u0627\u06cc\u062f\u060c \u0646\u0627\u0645 \u0627\u0648 \u0631\u0627 \u062f\u0631 \u0633\u0627\u06cc\u062a \u062c\u0633\u062a\u062c\u0648\u06cc \u0627\u0639\u0636\u0627\u06cc \u0646\u0638\u0627\u0645 \u067e\u0632\u0634\u06a9\u06cc \u0648\u0627\u0631\u062f \u06a9\u0646\u06cc\u062f.\u00bb; #\u0627\u06cc\u0646\u0633\u062a\u0627\u06af\u0631\u0627\u0645 (specific, 2 pages, reused) <- \u00ab\u0635\u0641\u062d\u0647\u200c\u06cc \u0634\u06cc\u06a9\u060c \u0648\u06cc\u062f\u06cc\u0648\u0647\u0627\u06cc \u0632\u06cc\u0627\u062f \u0648 \u0639\u0646\u0648\u0627\u0646\u200c\u0647\u0627\u06cc\u06cc \u06a9\u0647 \u062f\u0631 \u0628\u06cc\u0648 \u0646\u0648\u0634\u062a\u0647 \u0634\u062f\u0647 \u0686\u06cc\u0632\u06cc \u062f\u0631\u0628\u0627\u0631\u0647\u200c\u06cc \u0645\u062c\u0648\u0632 \u06a9\u0627\u0631 \u0622\u0646 \u0641\u0631\u062f \u0646\u0645\u06cc\u200c\u06af\u0648\u06cc\u062f.\u00bb; #\u0627\u06cc\u0645\u0646\u06cc_\u0628\u06cc\u0645\u0627\u0631 (specific, 2 pages, reused) <- \u00ab\u0627\u06af\u0631 \u0628\u0627 \u0634\u0645\u0627\u0631\u0647 \u0647\u0645 \u06a9\u0633\u06cc \u067e\u06cc\u062f\u0627 \u0646\u0634\u062f\u060c \u0628\u0647\u062a\u0631 \u0627\u0633\u062a \u067e\u06cc\u0634 \u0627\u0632 \u0634\u0631\u0648\u0639 \u062f\u0631\u0645\u0627\u0646 \u062f\u0648\u0628\u0627\u0631\u0647 \u0641\u06a9\u0631 \u06a9\u0646\u06cc\u062f.\u00bb; no mint (\u0646\u0638\u0627\u0645 \u067e\u0632\u0634\u06a9\u06cc/\u0627\u0633\u062a\u0639\u0644\u0627\u0645 have no library concept and no second resolving page -> keywords); --reach REACHABLE (#1 under #\u0627\u0646\u062a\u062e\u0627\u0628_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9); --sync no diff; --check OK; build_cabinet_papers --check OK"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "litecast-51 appended to LightGlossary via read_raw/json_append/write_raw; keys identical to litecast-50; json valid; git diff +23/-0; no dentcast-brain.json entry (Hard Rule 10)"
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
      "dentcast-hashtag-reference.json",
      "litecast/index.html",
      "litecast/lite-CAST51.html",
      "litecast/lite-glossary.json",
      "litecast/litecast51-irimc-no-result.webp",
      "litecast/litecast51-irimc-search-form.webp"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-hashtag-reference.json, litecast/index.html, litecast/lite-CAST51.html, litecast/lite-glossary.json, litecast/litecast51-irimc-no-result.webp, litecast/litecast51-irimc-search-form.webp"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
