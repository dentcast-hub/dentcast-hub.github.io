# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "litecast/lite-CAST46"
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
    "content_id": "litecast/lite-CAST46",
    "context": {
      "approvals": [
        {
          "decision": "\u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u0642\u0628\u0644 \u0627\u0632 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u061b \u0686\u0631\u0627 \u0628\u0627\u06cc\u062f \u06a9\u0627\u0631 \u062f\u06a9\u062a\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0634\u0645\u0627 \u0628\u0627\u0634\u062f\u061f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0627\u06af\u0631 \u0642\u0631\u0627\u0631 \u0627\u0633\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0628\u06af\u0630\u0627\u0631\u06cc\u062f\u060c \u0627\u06cc\u0646\u06a9\u0647 \u062f\u0646\u062f\u0627\u0646 \u0631\u0627 \u0686\u0647 \u06a9\u0633\u06cc \u0628\u06a9\u0634\u062f \u0645\u0647\u0645 \u0627\u0633\u062a. \u06a9\u0634\u06cc\u062f\u0646 \u0628\u06cc\u200c\u062f\u0642\u062a \u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u062f \u0628\u0647 \u0627\u0633\u062a\u062e\u0648\u0627\u0646 \u0648 \u0644\u062b\u0647 \u0622\u0633\u06cc\u0628 \u0628\u0632\u0646\u062f \u0648 \u062f\u0631\u0645\u0627\u0646 \u0631\u0627 \u06af\u0631\u0627\u0646\u200c\u062a\u0631 \u06a9\u0646\u062f.",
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
          "inputs": [
            {
              "ref": "artifact:6X9auYaWxvwCo1qhmVecV6#rev3",
              "sha256": "87b6cea7d8bfc4ca73de3a209226725b7bf879ef782a5344743c81429d5d69f0"
            },
            {
              "ref": "upload:121371.jpg",
              "sha256": "76df27f7b8efe380b3090ca04e79cf01bc52246e2c7222afb6763650cb55663f"
            }
          ],
          "kind": "intake_input_binding_v1"
        },
        {
          "evidence": [
            "first paragraph of litecast/lite-CAST46.html"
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
                "C.5.0: 5.0 hashtags (reuse only, no mint): questions \u2014 \u00ab\u0642\u0628\u0644 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062f\u0646\u062f\u0648\u0646 \u0631\u0648 \u06a9\u062c\u0627 \u0628\u06a9\u0634\u0645\u061f\u00bb, \u00ab\u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0648\u0646 \u0631\u0648 \u0627\u0633\u062a\u062e\u0648\u0627\u0646 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0627\u062b\u0631 \u062f\u0627\u0631\u0647\u061f\u00bb, \u00ab\u0686\u0631\u0627 \u0644\u062b\u0647 \u062f\u0648\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062c\u0644\u0648 \u0631\u0641\u062a\u0647 \u0639\u0642\u0628\u061f\u00bb, \u00ab\u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u067e\u06cc\u0634 \u062f\u06a9\u062a\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06af\u0631\u0648\u0646\u200c\u062a\u0631\u0647\u061f\u00bb. Tags: #\u06a9\u0634\u06cc\u062f\u0646_\u062f\u0646\u062f\u0627\u0646 (decision; \u00ab\u0648\u0642\u062a\u06cc \u0642\u0631\u0627\u0631 \u0627\u0633\u062a \u0628\u0639\u062f \u0627\u0632 \u06a9\u0634\u06cc\u062f\u0646\u060c \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06af\u0630\u0627\u0634\u062a\u0647 \u0634\u0648\u062f\u060c \u0634\u06cc\u0648\u0647\u200c\u06cc \u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u0631\u0648\u06cc \u0646\u062a\u06cc\u062c\u0647\u200c\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0627\u062b\u0631 \u0645\u0633\u062a\u0642\u06cc\u0645 \u062f\u0627\u0631\u062f\u00bb), #\u062a\u062d\u0644\u06cc\u0644_\u0627\u0633\u062a\u062e\u0648\u0627\u0646 (\u00ab\u0627\u06af\u0631 \u062f\u0646\u062f\u0627\u0646 \u0628\u0627 \u0641\u0634\u0627\u0631 \u0632\u06cc\u0627\u062f \u06cc\u0627 \u062a\u06a9\u0627\u0646\u200c\u0647\u0627\u06cc \u0634\u062f\u06cc\u062f \u06a9\u0634\u06cc\u062f\u0647 \u0634\u0648\u062f\u060c \u0627\u06cc\u0646 \u062f\u06cc\u0648\u0627\u0631\u0647 \u0645\u0645\u06a9\u0646 \u0627\u0633\u062a \u0628\u0634\u06a9\u0646\u062f \u06cc\u0627 \u0627\u0632 \u0628\u06cc\u0646 \u0628\u0631\u0648\u062f\u00bb), #\u0632\u06cc\u0628\u0627\u06cc\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a (specific, 1 page; \u00ab...\u0631\u0648\u06cc \u0632\u06cc\u0628\u0627\u06cc\u06cc \u0627\u062b\u0631 \u062c\u062f\u06cc \u062f\u0627\u0631\u062f\u00bb), #\u0627\u06cc\u0645\u067e\u0644\u0646\u062a (umbrella), #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc (LiteCast series-style tag, precedent). Skipped: #\u062d\u0641\u0638_\u0631\u06cc\u062c (defined as root submergence, not this), #\u06a9\u0627\u0634\u062a_\u0641\u0648\u0631\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a (mentioned only). --reach REACHABLE (#\u0632\u06cc\u0628\u0627\u06cc\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a #2, #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc #1); --sync no reference change; --check OK; build_cabinet_papers --check OK"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain step replaced by LiteCast 0.1 (lite-glossary.json entry litecast-46); hashtags = 5.0 list"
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
          "pack.txt read fully; manifest 3082e9da6b450660"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (artifact doc), paper file no \u2192 normal publish, no paper branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: LiteCast source of truth litecast/lite-glossary.json (45 entries, last litecast-45 keys type,id,title,caption,hashtags,keywords,page_url); template litecast/lite-CAST45.html; hero precedent litecast/lite-CAST43.html"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type litecast (founder: \u00ab\u0628\u0647 \u0639\u0646\u0648\u0627\u0646 \u0644\u0627\u06cc\u062a \u06a9\u0633\u062a \u0645\u0646\u062a\u0634\u0631\u0634 \u06a9\u0646\u00bb)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "number litecast-46 = max 45 + 1, page litecast/lite-CAST46.html"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text: founder artifact doc 6X9auYaWxvwCo1qhmVecV6 rev 3 (private input, digest-bound, not in repo)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (no AI tells; plain patient-facing prose, founder register kept byte-identical)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: hero image supplied by founder (upload 121371.jpg) \u2192 converted to litecast/tooth-extraction-before-implant.webp 1600x893 with dentcast.ir watermark at founder request"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file attached \u2192 step 4.10 documented skip"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: not asked \u2014 LiteCast canonical skip (module 08); founder's own unsourced patient explainer"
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
          "Pulse: LiteCast convention \u2014 no Pulse line (precedent lite-CAST43/44 completion reports), documented skip; Q6 exam questions/M2: not drafted for LiteCast (module 07 \u00a74.12-\u0628)"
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
          "litecast/lite-glossary.json: litecast-46 appended to LightGlossary with json_append; keys identical to litecast-45; git diff +20/-0; JSON valid; no brain entry"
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
          "clone of litecast/lite-CAST45.html (structure, LiteCast internal linking scheme); hero figure markup per lite-CAST43 precedent (figure.hero CSS already in template)"
        ],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "runs: steps 1-4 against lite-CAST45, 5.0 against library; 2.4 skipped; Pulse LiteCast convention (none)"
        ],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "template lock: litecast/lite-CAST45.html; git diff --quiet clean"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "page litecast/lite-CAST46.html cloned from lite-CAST45 + count-asserted patch: body = founder text verbatim (title/caption byte-equal to doc export), FAQ questions as h3, hero figure after intro paragraph (webp 1600x893, alt/title/figcaption from founder), og:image+dims+alt, twitter summary_large_image+image, MedicalWebPage primaryImageOfPage + ImageObject (creditText/copyrightNotice DentCast), .ir canonical kept, no hreflang, no lang-btn in template (nothing to replace), GA+preconnect via clone, opening <p> before list; presentation_lint clean; JSON-LD parses; CRLF preserved"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "0.5 in-body LiteCast links applied: \u00ab\u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u00bb (first para of \u00ab\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0628\u0647 \u0627\u0633\u062a\u062e\u0648\u0627\u0646 \u0646\u06cc\u0627\u0632 \u062f\u0627\u0631\u062f\u00bb) -> lite-CAST12 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0686\u06cc\u0633\u062a\u061f; \u00ab\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0631\u0627 \u062f\u0631 \u0647\u0645\u0627\u0646 \u062c\u0644\u0633\u0647 \u0628\u06af\u0630\u0627\u0631\u062f\u00bb -> lite-CAST15 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0641\u0648\u0631\u06cc. Skipped borderline: \u0647\u0632\u06cc\u0646\u0647 -> CAST29, \u0686\u0646\u062f \u0645\u0627\u0647 \u0627\u0646\u062a\u0638\u0627\u0631 -> CAST8 (kept for 0.6)"
        ],
        "id": "C.0.5",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "0.6 \u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631 replaced with 4 LiteCast capsules: CAST38 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06cc\u06a9 \u0631\u0648\u0632\u0647/\u0641\u0648\u0631\u06cc, CAST3 \u062c\u0627\u06cc\u06af\u0632\u06cc\u0646 \u0646\u06a9\u0631\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 (bone loss), CAST8 \u0645\u0631\u0627\u062d\u0644 \u0648 \u0645\u062f\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a, CAST29 \u0647\u0632\u06cc\u0646\u0647 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a; cap 5 respected; section holds only LiteCast links"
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
          "litecast/index.html hand-maintained: one <li> added at top (newest first) matching siblings' markup, label = title; git diff +1/-0"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates: datePublished/dateModified/lastReviewed and visible trustline dates = 2026-11-28 (7 replacements, 0 stale 2026-11-24 left)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- litecast/lite-CAST45.html: clean"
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
          "5.0 hashtags (reuse only, no mint): questions \u2014 \u00ab\u0642\u0628\u0644 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062f\u0646\u062f\u0648\u0646 \u0631\u0648 \u06a9\u062c\u0627 \u0628\u06a9\u0634\u0645\u061f\u00bb, \u00ab\u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0648\u0646 \u0631\u0648 \u0627\u0633\u062a\u062e\u0648\u0627\u0646 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0627\u062b\u0631 \u062f\u0627\u0631\u0647\u061f\u00bb, \u00ab\u0686\u0631\u0627 \u0644\u062b\u0647 \u062f\u0648\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062c\u0644\u0648 \u0631\u0641\u062a\u0647 \u0639\u0642\u0628\u061f\u00bb, \u00ab\u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u067e\u06cc\u0634 \u062f\u06a9\u062a\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06af\u0631\u0648\u0646\u200c\u062a\u0631\u0647\u061f\u00bb. Tags: #\u06a9\u0634\u06cc\u062f\u0646_\u062f\u0646\u062f\u0627\u0646 (decision; \u00ab\u0648\u0642\u062a\u06cc \u0642\u0631\u0627\u0631 \u0627\u0633\u062a \u0628\u0639\u062f \u0627\u0632 \u06a9\u0634\u06cc\u062f\u0646\u060c \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06af\u0630\u0627\u0634\u062a\u0647 \u0634\u0648\u062f\u060c \u0634\u06cc\u0648\u0647\u200c\u06cc \u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u0631\u0648\u06cc \u0646\u062a\u06cc\u062c\u0647\u200c\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0627\u062b\u0631 \u0645\u0633\u062a\u0642\u06cc\u0645 \u062f\u0627\u0631\u062f\u00bb), #\u062a\u062d\u0644\u06cc\u0644_\u0627\u0633\u062a\u062e\u0648\u0627\u0646 (\u00ab\u0627\u06af\u0631 \u062f\u0646\u062f\u0627\u0646 \u0628\u0627 \u0641\u0634\u0627\u0631 \u0632\u06cc\u0627\u062f \u06cc\u0627 \u062a\u06a9\u0627\u0646\u200c\u0647\u0627\u06cc \u0634\u062f\u06cc\u062f \u06a9\u0634\u06cc\u062f\u0647 \u0634\u0648\u062f\u060c \u0627\u06cc\u0646 \u062f\u06cc\u0648\u0627\u0631\u0647 \u0645\u0645\u06a9\u0646 \u0627\u0633\u062a \u0628\u0634\u06a9\u0646\u062f \u06cc\u0627 \u0627\u0632 \u0628\u06cc\u0646 \u0628\u0631\u0648\u062f\u00bb), #\u0632\u06cc\u0628\u0627\u06cc\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a (specific, 1 page; \u00ab...\u0631\u0648\u06cc \u0632\u06cc\u0628\u0627\u06cc\u06cc \u0627\u062b\u0631 \u062c\u062f\u06cc \u062f\u0627\u0631\u062f\u00bb), #\u0627\u06cc\u0645\u067e\u0644\u0646\u062a (umbrella), #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc (LiteCast series-style tag, precedent). Skipped: #\u062d\u0641\u0638_\u0631\u06cc\u062c (defined as root submergence, not this), #\u06a9\u0627\u0634\u062a_\u0641\u0648\u0631\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a (mentioned only). --reach REACHABLE (#\u0632\u06cc\u0628\u0627\u06cc\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a #2, #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc #1); --sync no reference change; --check OK; build_cabinet_papers --check OK"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain step replaced by LiteCast 0.1 (lite-glossary.json entry litecast-46); hashtags = 5.0 list"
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
      "index.html",
      "litecast/index.html",
      "litecast/lite-CAST46.html",
      "litecast/lite-glossary.json",
      "litecast/tooth-extraction-before-implant.webp",
      "tools/dentcast_publish_shortcuts.py"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-hashtag-reference.json, index.html, litecast/index.html, litecast/lite-CAST46.html, litecast/lite-glossary.json, litecast/tooth-extraction-before-implant.webp, tools/dentcast_publish_shortcuts.py"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
