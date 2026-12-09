# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "litecast/lite-CAST47"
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
    "content_id": "litecast/lite-CAST47",
    "context": {
      "approvals": [
        {
          "decision": "\u0622\u062e\u0631\u06cc\u0646 \u062c\u0644\u0633\u0647\u200c\u06cc \u06a9\u0646\u062a\u0631\u0644 \u062f\u0646\u062f\u0627\u0646 \u0645\u0635\u0646\u0648\u0639\u06cc: \u0686\u0631\u0627 \u0648\u0642\u062a\u06cc \u062f\u06cc\u06af\u0631 \u062f\u0631\u062f \u0646\u062f\u0627\u0631\u06cc\u062f \u0647\u0645 \u0628\u0627\u06cc\u062f \u0628\u0631\u06af\u0631\u062f\u06cc\u062f\u061f",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u062f\u0631 \u062c\u0644\u0633\u0627\u062a \u0622\u062e\u0631 \u06a9\u0646\u062a\u0631\u0644 \u062f\u0646\u062f\u0627\u0646 \u0645\u0635\u0646\u0648\u0639\u06cc\u060c \u062f\u0631\u062f \u062a\u0645\u0627\u0645 \u0634\u062f\u0647 \u0648\u0644\u06cc \u0645\u0645\u06a9\u0646 \u0627\u0633\u062a \u06cc\u06a9 \u0632\u062e\u0645 \u06a9\u0648\u0686\u06a9 \u0628\u0627\u0642\u06cc \u0645\u0627\u0646\u062f\u0647 \u0628\u0627\u0634\u062f. \u0686\u0631\u0627 \u062c\u0644\u0633\u0647\u200c\u06cc \u06a9\u0646\u062a\u0631\u0644 \u062f\u0648 \u0647\u0641\u062a\u0647 \u0628\u0639\u062f \u0627\u0632 \u0627\u0635\u0644\u0627\u062d \u0622\u062e\u0631 \u0627\u0647\u0645\u06cc\u062a \u062f\u0627\u0631\u062f\u061f",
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
          "evidence": [
            "first paragraph of litecast/lite-CAST47.html"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "agent_authored",
          "source_ref": "chat draft by agent, approved by founder (\u00ab\u062e\u0648\u0628\u0647 \u0628\u0632\u0627\u0631\u0634 \u062a\u0648\u06cc \u0644\u0627\u06cc\u062a \u06a9\u0633\u062a\u00bb)"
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
                "C.5.0: 5.0 hashtags (reuse only, no mint): questions \u00ab\u0632\u062e\u0645 \u062f\u0646\u062f\u0627\u0646 \u0645\u0635\u0646\u0648\u0639\u06cc \u062e\u0648\u0628 \u0634\u062f\u0647\u060c \u0628\u0627\u0632 \u0647\u0645 \u0628\u0627\u06cc\u062f \u0628\u0631\u0645 \u06a9\u0646\u062a\u0631\u0644\u061f\u00bb, \u00ab\u0686\u0631\u0627 \u062f\u0648 \u0647\u0641\u062a\u0647 \u0628\u0639\u062f \u06a9\u0646\u062a\u0631\u0644 \u062f\u0646\u0686\u0631\u061f\u00bb, \u00ab\u0632\u062e\u0645 \u0628\u06cc\u200c\u062f\u0631\u062f \u0632\u06cc\u0631 \u062f\u0646\u0686\u0631 \u0645\u0647\u0645\u0647\u061f\u00bb. Tags: #\u062f\u0646\u062f\u0627\u0646_\u0645\u0635\u0646\u0648\u0639\u06cc (resolves: \u00ab\u0646\u062f\u0627\u0634\u062a\u0646 \u062f\u0631\u062f \u0628\u0647 \u0627\u06cc\u0646 \u0645\u0639\u0646\u06cc \u0646\u06cc\u0633\u062a \u06a9\u0647 \u062f\u0646\u062f\u0627\u0646 \u0645\u0635\u0646\u0648\u0639\u06cc \u062f\u06cc\u06af\u0631 \u0644\u062b\u0647 \u0631\u0627 \u0627\u0630\u06cc\u062a \u0646\u0645\u06cc\u200c\u06a9\u0646\u062f\u00bb), #\u062a\u062d\u0648\u06cc\u0644_\u067e\u0631\u0648\u062a\u0632 decision tag (resolves: \u00ab\u0628\u0639\u062f \u0627\u0632 \u062a\u062d\u0648\u06cc\u0644 \u062f\u0646\u062f\u0627\u0646 \u0645\u0635\u0646\u0648\u0639\u06cc\u060c \u0645\u0639\u0645\u0648\u0644\u0627\u064b \u0686\u0646\u062f \u062c\u0644\u0633\u0647\u200c\u06cc \u06a9\u0646\u062a\u0631\u0644 ... \u0644\u0627\u0632\u0645 \u0627\u0633\u062a\u00bb), #\u067e\u0631\u0648\u062a\u0632_\u0645\u062a\u062d\u0631\u06a9 umbrella in addition, #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc series. Skipped borderline #\u0641\u06cc\u062a_\u067e\u0631\u0648\u062a\u0632. --reach REACHABLE (#\u062f\u0646\u062f\u0627\u0646_\u0645\u0635\u0646\u0648\u0639\u06cc #1, #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc #1, #\u062a\u062d\u0648\u06cc\u0644_\u067e\u0631\u0648\u062a\u0632 #3); --sync no change; --check OK; build_cabinet_papers --check OK"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain step replaced by LiteCast 0.1 (lite-glossary.json entry litecast-47); hashtags = 5.0 list"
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
          "pack.txt read top to bottom; manifest scratch/pack.json"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes, paper no -> normal publish, no paper branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "litecast/lite-glossary.json parsed: 46 entries, latest litecast-46 schema keys type,id,title,caption,hashtags,keywords,page_url; template litecast/lite-CAST46.html"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type litecast, founder: \u00ab\u0628\u0632\u0627\u0631\u0634 \u062a\u0648\u06cc \u0644\u0627\u06cc\u062a \u06a9\u0633\u062a\u00bb"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number 47 (max litecast-46 + 1) -> litecast/lite-CAST47.html"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text of record: founder-approved chat draft (\u00ab\u062e\u0648\u0628\u0647 \u0628\u0632\u0627\u0631\u0634 \u062a\u0648\u06cc \u0644\u0627\u06cc\u062a \u06a9\u0633\u062a\u00bb)"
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
          "media: no image supplied; page built without hero image per lite-CAST45 precedent (no og:image, twitter summary, no ImageObject)"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file attached -> step 4.10 documented skip"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: not asked - LiteCast canonical skip (module 08); founder-approved patient explainer"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (plain article)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Pulse: LiteCast convention - no Pulse line (precedent lite-CAST43/44/46), documented skip; Q6 exam questions/M2: not drafted for LiteCast (module 07 4.12-\u0628)"
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "LiteCast branch active (Hard Rule 10): isolated track, .ir-only"
        ],
        "id": "C.0",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "litecast/lite-glossary.json: litecast-47 appended to LightGlossary with json_append; keys identical to litecast-46; git diff +23/-0; JSON valid; no brain entry"
        ],
        "id": "C.0.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "isolation: no specialist capsules, no 4.7/4.8/4.9 links, no brain entry; only LiteCast-to-LiteCast links"
        ],
        "id": "C.0.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "clone of litecast/lite-CAST46.html (structure, LiteCast internal linking scheme); hero figure and image metadata removed per lite-CAST45 no-image precedent"
        ],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "runs: steps 1-4 against lite-CAST46, 5.0 against library; 2.4 skipped; Pulse LiteCast convention (none)"
        ],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "template lock: litecast/lite-CAST46.html; git diff --quiet clean"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "page litecast/lite-CAST47.html cloned from lite-CAST46 + count-asserted patch: body = founder-approved text verbatim, FAQ questions as h3, title x6 / caption x4 swapped, URL and dates swapped, image meta and JSON-LD ImageObject removed, twitter summary, about=Denture-related oral mucosal lesion; JSON-LD parses; presentation_lint clean"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "0.5 in-body LiteCast links: analyzed body vs 46 entries, 0 applied. Borderline skipped: \u00ab\u062f\u0646\u062f\u0627\u0646 \u0645\u0635\u0646\u0648\u0639\u06cc\u00bb -> CAST5/CAST2 (no definitional dentures page; topics are choice/looseness, not this concept); \u00ab\u062f\u0631\u062f \u0646\u062f\u0627\u0631\u062f\u00bb theme -> CAST41 (root canal, different subject)"
        ],
        "id": "C.0.5",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "0.6 \u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631 replaced with 3 LiteCast capsules: CAST37 \u062f\u0646\u062f\u0627\u0646 \u0645\u0635\u0646\u0648\u0639\u06cc \u0698\u0644\u0647\u200c\u0627\u06cc (sore dentures/soft lining), CAST2 \u0644\u0642 \u0634\u062f\u0646 \u062f\u0646\u0686\u0631 \u067e\u0627\u06cc\u06cc\u0646 (denture fit problems), CAST5 \u062f\u0646\u062f\u0627\u0646 \u0645\u0635\u0646\u0648\u0639\u06cc \u0645\u062a\u062d\u0631\u06a9 \u06cc\u0627 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062b\u0627\u0628\u062a (denture wearers); skipped borderline CAST4, CAST41"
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
          "dates: datePublished/dateModified/lastReviewed and visible trustline dates = 2026-12-09, 0 stale 2026-11-28 left"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- litecast/lite-CAST46.html: clean"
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
          "5.0 hashtags (reuse only, no mint): questions \u00ab\u0632\u062e\u0645 \u062f\u0646\u062f\u0627\u0646 \u0645\u0635\u0646\u0648\u0639\u06cc \u062e\u0648\u0628 \u0634\u062f\u0647\u060c \u0628\u0627\u0632 \u0647\u0645 \u0628\u0627\u06cc\u062f \u0628\u0631\u0645 \u06a9\u0646\u062a\u0631\u0644\u061f\u00bb, \u00ab\u0686\u0631\u0627 \u062f\u0648 \u0647\u0641\u062a\u0647 \u0628\u0639\u062f \u06a9\u0646\u062a\u0631\u0644 \u062f\u0646\u0686\u0631\u061f\u00bb, \u00ab\u0632\u062e\u0645 \u0628\u06cc\u200c\u062f\u0631\u062f \u0632\u06cc\u0631 \u062f\u0646\u0686\u0631 \u0645\u0647\u0645\u0647\u061f\u00bb. Tags: #\u062f\u0646\u062f\u0627\u0646_\u0645\u0635\u0646\u0648\u0639\u06cc (resolves: \u00ab\u0646\u062f\u0627\u0634\u062a\u0646 \u062f\u0631\u062f \u0628\u0647 \u0627\u06cc\u0646 \u0645\u0639\u0646\u06cc \u0646\u06cc\u0633\u062a \u06a9\u0647 \u062f\u0646\u062f\u0627\u0646 \u0645\u0635\u0646\u0648\u0639\u06cc \u062f\u06cc\u06af\u0631 \u0644\u062b\u0647 \u0631\u0627 \u0627\u0630\u06cc\u062a \u0646\u0645\u06cc\u200c\u06a9\u0646\u062f\u00bb), #\u062a\u062d\u0648\u06cc\u0644_\u067e\u0631\u0648\u062a\u0632 decision tag (resolves: \u00ab\u0628\u0639\u062f \u0627\u0632 \u062a\u062d\u0648\u06cc\u0644 \u062f\u0646\u062f\u0627\u0646 \u0645\u0635\u0646\u0648\u0639\u06cc\u060c \u0645\u0639\u0645\u0648\u0644\u0627\u064b \u0686\u0646\u062f \u062c\u0644\u0633\u0647\u200c\u06cc \u06a9\u0646\u062a\u0631\u0644 ... \u0644\u0627\u0632\u0645 \u0627\u0633\u062a\u00bb), #\u067e\u0631\u0648\u062a\u0632_\u0645\u062a\u062d\u0631\u06a9 umbrella in addition, #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc series. Skipped borderline #\u0641\u06cc\u062a_\u067e\u0631\u0648\u062a\u0632. --reach REACHABLE (#\u062f\u0646\u062f\u0627\u0646_\u0645\u0635\u0646\u0648\u0639\u06cc #1, #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc #1, #\u062a\u062d\u0648\u06cc\u0644_\u067e\u0631\u0648\u062a\u0632 #3); --sync no change; --check OK; build_cabinet_papers --check OK"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain step replaced by LiteCast 0.1 (lite-glossary.json entry litecast-47); hashtags = 5.0 list"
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
      "index.html",
      "litecast/index.html",
      "litecast/lite-CAST47.html",
      "litecast/lite-glossary.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: index.html, litecast/index.html, litecast/lite-CAST47.html, litecast/lite-glossary.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
