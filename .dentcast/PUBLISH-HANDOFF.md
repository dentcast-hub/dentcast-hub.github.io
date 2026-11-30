# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "notecast/episode-46"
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
    "category": "notecast",
    "content_id": "notecast/episode-46",
    "context": {
      "approvals": [
        {
          "decision": "\u062c\u0631\u06cc\u0627\u0646 \u0686\u0647\u0631\u0647 \u062f\u0631 \u0637\u0631\u0627\u062d\u06cc \u0644\u0628\u062e\u0646\u062f\u061b \u0686\u0631\u0627 \u062a\u0642\u0627\u0631\u0646 \u0645\u0637\u0644\u0642 \u0647\u0645\u06cc\u0634\u0647 \u0628\u0647\u062a\u0631\u06cc\u0646 \u0627\u0646\u062a\u062e\u0627\u0628 \u0646\u06cc\u0633\u062a\u061f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u062e\u0644\u0627\u0635\u0647\u200c\u0627\u06cc \u0627\u0632 \u062f\u0646\u062a\u200c\u06a9\u0633\u062a \u0628\u0631 \u0627\u0633\u0627\u0633 \u06af\u0632\u0627\u0631\u0634 \u0628\u0627\u0644\u06cc\u0646\u06cc Silva \u0648 \u0647\u0645\u06a9\u0627\u0631\u0627\u0646 (\u06f2\u06f0\u06f1\u06f8) \u062f\u0631 JPD\u061b \u0645\u0641\u0647\u0648\u0645 Facial Flow\u060c \u062a\u0639\u06cc\u06cc\u0646 Green Side \u0648 Red Side \u0686\u0647\u0631\u0647 \u0648 \u0627\u062b\u0631 \u062c\u0647\u062a \u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646\u06cc \u0628\u0631 \u0647\u0645\u0627\u0647\u0646\u06af\u06cc \u0644\u0628\u062e\u0646\u062f \u0628\u0627 \u0635\u0648\u0631\u062a.",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "caption",
          "status": "confirmed"
        }
      ],
      "decisions": [
        {
          "attached_paper": "yes",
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
          "answer": "crop Fig. 3 of Silva 2018 (green/red side), webp, place in notecast 46",
          "file": "notecast/episode-46.webp",
          "kind": "founder_figure_request"
        },
        {
          "doi": "10.1016/j.prosdent.2018.03.023",
          "drive_id": "1JQiUyipMIktZqlkZdajN9l2ZdldM0ijm",
          "duplicate_upload": "silva2018.pdf (1xvBbtzqszcrjSL1yz874cOSaTxgcVcJj) in cabinet root, same byte size 3318396; not moved (connector canEdit=false), reported to founder",
          "kind": "paper_already_in_cabinet",
          "paper_id": "P0880",
          "topic": "Esthetic"
        },
        {
          "answer": "\u0627\u0635\u0644\u0627\u062d \u06a9\u0646",
          "applied": "proposed rewrite copied verbatim; u28 re-measured (--build --only u28, isolated sweeper, --vote --base): MATCHES; fidelity HIGH 98 -> HIGH 100 (21/21)",
          "kind": "fidelity_founder_decision_v1",
          "units": [
            "u28"
          ]
        },
        {
          "evidence": [
            "first paragraph of notecast/episode-46.html"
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
                "C.4.13: DES v3.7 SOURCE (isolated claude -p opus, model claude-opus-5-5, spec sha256 709be964\u2026): RESEARCH THERAPY FULL_TEXT des 5 band E; des_repair 0 repairs; guard ok (1 ABSENCE_NOTE warn); FIDELITY sweeper (isolated, same model) 20/21 match HIGH 98, u28 ALTERED; --accept ok, installed; mirrored sources to episodes/episode-46 (no fidelity key)"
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
                "C.2.4: pillar esthetic / subtopic smile-design (clear single fit: Facial Flow smile-design analysis; same as parent episode-46)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related term smile-design at cap (not in --glossary-room list); 48 room terms none related; 0 linked",
                "C.4.8: 4.8: applied \u00ab\u0637\u0631\u0627\u062d\u06cc \u0644\u0628\u062e\u0646\u062f\u00bb (first body occurrence, technical) -> /glossary/smile-design.html class glossary-link; skipped borderline: \u00ab\u0642\u0633\u0645\u062a \u06f4\u06f6 \u067e\u0627\u062f\u06a9\u0633\u062a\u00bb -> episode-46 (already in \u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631), \u00ab\u0644\u0627\u0645\u06cc\u0646\u06cc\u062a\u200c\u0647\u0627\u00bb (mention only)",
                "C.4.9: 4.9: 3/5 before; added notecast/episode-28 \u00ab\u0622\u0646\u0627\u0644\u06cc\u0632 \u0644\u0628\u062e\u0646\u062f \u0648 \u0642\u0648\u0627\u0646\u06cc\u0646 \u0645\u06a9\u200c\u0644\u0627\u0631\u0646\u00bb, episodes/episode-118 \u00ab\u0622\u0646\u0627\u0644\u06cc\u0632 \u0644\u0628\u062e\u0646\u062f \u062f\u0631 Global Diagnosis\u00bb; now 5/5. Skipped (budget): insight-108, insight-46, episode-28 (twin of notecast-28)"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: questions: \u00ab\u0641\u06cc\u0634\u06cc\u0627\u0644 \u0641\u0644\u0648 \u0686\u06cc\u0647\u061f\u00bb\u060c \u00ab\u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646\u06cc \u0631\u0648 \u0628\u0627 \u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 \u0635\u0648\u0631\u062a \u062a\u0646\u0638\u06cc\u0645 \u06a9\u0646\u0645 \u06cc\u0627 \u0628\u0627 \u062c\u0647\u062a \u0628\u06cc\u0646\u06cc \u0648 \u0686\u0627\u0646\u0647\u061f\u00bb\u060c \u00ab\u0634\u06cc\u0641\u062a \u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 \u0686\u0646\u062f \u0645\u06cc\u0644\u06cc\u200c\u0645\u062a\u0631 \u062f\u06cc\u062f\u0647 \u0645\u06cc\u200c\u0634\u0647\u061f\u00bb\u060c \u00abGreen side \u0648 red side \u062f\u0631 \u0637\u0631\u0627\u062d\u06cc \u0644\u0628\u062e\u0646\u062f\u00bb\u060c \u00ab\u06a9\u06cc \u0628\u0631\u0627\u06cc \u06a9\u062c \u0628\u0648\u062f\u0646 \u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 \u0627\u0631\u062a\u0648\u062f\u0646\u0633\u06cc \u0644\u0627\u0632\u0645\u0647\u061f\u00bb. Final: #\u062e\u0644\u0627\u0635\u0647_\u0627\u067e\u06cc\u0632\u0648\u062f #\u0641\u06cc\u0634\u06cc\u0627\u0644_\u0641\u0644\u0648 #\u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 #\u0637\u0631\u0627\u062d\u06cc_\u0644\u0628\u062e\u0646\u062f #\u0632\u06cc\u0628\u0627\u06cc\u06cc (all reused, 0 minted). Decision tag #\u0645\u06cc\u062f\u0644\u0627\u06cc\u0646; specific \u226410: #\u0641\u06cc\u0634\u06cc\u0627\u0644_\u0641\u0644\u0648(1), #\u0645\u06cc\u062f\u0644\u0627\u06cc\u0646(2), #\u0637\u0631\u0627\u062d\u06cc_\u0644\u0628\u062e\u0646\u062f(8). Resolving sentences: \u0641\u06cc\u0634\u06cc\u0627\u0644_\u0641\u0644\u0648 \u00ab\u0645\u0641\u0647\u0648\u0645 Facial Flow Line \u062a\u0644\u0627\u0634 \u0645\u06cc\u200c\u06a9\u0646\u062f\u2026\u00bb; \u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 \u00ab\u0622\u0633\u062a\u0627\u0646\u0647\u0654 \u062a\u0634\u062e\u06cc\u0635 \u0634\u06cc\u0641\u062a \u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646\u06cc\u2026\u00bb; \u0637\u0631\u0627\u062d\u06cc_\u0644\u0628\u062e\u0646\u062f \u00ab\u062f\u0631 \u0645\u0631\u0627\u062d\u0644\u06cc \u0645\u062b\u0644 \u0648\u0627\u06a9\u0633\u200c\u0622\u067e \u062a\u0634\u062e\u06cc\u0635\u06cc\u2026 \u0647\u0645\u0631\u0627\u0647\u06cc \u0628\u0627 \u062c\u0631\u06cc\u0627\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0635\u0648\u0631\u062a\u2026\u00bb; \u0632\u06cc\u0628\u0627\u06cc\u06cc \u00ab\u0632\u06cc\u0628\u0627\u06cc\u06cc \u062f\u0631 \u0637\u0631\u0627\u062d\u06cc \u0644\u0628\u062e\u0646\u062f\u2026 \u0628\u0647 \u0647\u0645\u0627\u0647\u0646\u06af\u06cc \u0638\u0631\u06cc\u0641\u2026\u00bb. --reach REACHABLE (#\u0641\u06cc\u0634\u06cc\u0627\u0644_\u0641\u0644\u0648 2/2, #\u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 3/3). Paper P0880 reachable: byTag[\u0641\u06cc\u0634\u06cc\u0627\u0644 \u0641\u0644\u0648] #1, byTag[\u0637\u0631\u0627\u062d\u06cc \u0644\u0628\u062e\u0646\u062f] #7; no bridge edits"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry notecast 46 appended at absolute end (index 655), key set = notecast 45; hashtag_ref --sync, --check OK; build_cabinet_papers + --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: placed esthetic after episodes/episode-46 (twin unit, index 4); not placed (borderline, tool STRONG only via generic episode-series flag): fixed-pros, implant-prosthetic, treatment-planning, implant-surgical, removable-pros, ceramics, occlusion. 4.12-\u0628: 3 approved MCQs written (r-8e6cc010, r-70ab51b7, r-d6b9c693), validate OK; drawn by esthetic",
                "C.5.6-b: bundle-laminate (continues esthetic): \u0631\u062f \u0634\u062f (\u0646\u0627\u0645\u0637\u0645\u0626\u0646\u060c \u06af\u06cc\u062a \u06f3: \u0644\u0645\u06cc\u0646\u06cc\u062a-\u0645\u062d\u0648\u0631\u060c \u0622\u0646\u0627\u0644\u06cc\u0632 \u0644\u0628\u062e\u0646\u062f \u067e\u0648\u0634\u0634 \u0627\u0635\u0644\u06cc \u0622\u0646 \u0646\u06cc\u0633\u062a) \u0648 \u06af\u06cc\u062a \u06f5 (\u06f8 \u0642\u062f\u0645\u060c \u0628\u0639\u062f \u0627\u0632 \u062f\u0631\u062c \u06f9)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /notecast/episode-46.html"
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
          "pack.txt sha in pack.json; read top to bottom"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text yes + paper file silva2018.pdf yes -> normal publish + 4.10"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed: latest notecast id 45 (index 626), key set type,id,title,caption,hashtags,keywords,page_url,pillar; PILLARS read"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type notecast (founder: \u0646\u0648\u062a\u06a9\u0633\u062a \u06f4\u06f6)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "number 46 (founder-given; max 45+1)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "founder text: Gemini summary as corrected in chat, approved (\u00ab\u0645\u062a\u0646 \u062e\u0648\u062f\u062a\u0648\u0646 \u0645\u0648\u0627\u0641\u0642\u0645\u00bb)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5 de-AI pass: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: audio from sibling episodes/episode-46 (dentcast46.m4a); no image"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "paper attached: silva2018.pdf (DOI 10.1016/j.prosdent.2018.03.023 from PDF metadata)"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 2 RESEARCH, one source, attached paper full text"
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
          "M2: 3 MCQs approved verbatim; Pulse: agent draft (title-only)"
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
        "reason": "not LiteCast (module 03 step 0 applies to LiteCast only)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.1",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast (module 03 step 0 applies to LiteCast only)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.2",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast (module 03 step 0 applies to LiteCast only)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast (module 03 step 0 applies to LiteCast only)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast (module 03 step 0 applies to LiteCast only)",
        "status": "skipped"
      },
      {
        "evidence": [
          "template notecast/episode-45.html; git diff --quiet clean"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cloned 45->46; body = approved text of record + figure (Fig.3 Silva 2018, founder request) + nav box label; lang-btn -> dc-lang-toggle:off; presentation_lint clean"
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
          "pillar esthetic / subtopic smile-design (clear single fit: Facial Flow smile-design analysis; same as parent episode-46)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dc-related-section: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/esthetic/ (+ audio capsule per notecast pattern)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "notecast/index.html hand-maintained: appended li \u00ab\u062e\u0644\u0627\u0635\u0647\u0654 \u0627\u067e\u06cc\u0632\u0648\u062f \u0686\u0647\u0644\u200c\u0648\u0634\u0634\u0645 \u2014 <title>\u00bb"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "all dates 2026-11-30 (trustline, JSON-LD datePublished/dateModified/lastReviewed)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- notecast/episode-45.html OK"
        ],
        "id": "C.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "episodes/episode-46.html \u00ab\u0645\u062d\u062a\u0648\u0627\u06cc \u0645\u0631\u062a\u0628\u0637\u00bb: added /notecast/episode-46.html ep-related-link (same markup as episode-45)"
        ],
        "id": "C.4.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "neither side had a DES record; credit Bruno Pereira Silva -> doi 10.1016/j.prosdent.2018.03.023 added to episode-46 (.author block + CSS); DES to be scored once at C.4.13 and mirrored"
        ],
        "id": "C.4.5-b",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.4.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": "Promptologist-only step",
        "status": "skipped"
      },
      {
        "evidence": [
          "paper already filed: Drive Esthetic/ drive:1JQiUyipMIktZqlkZdajN9l2ZdldM0ijm (same size as upload); no move/upload; duplicate reported"
        ],
        "id": "C.4.10.1",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "P0880 already in catalog (DOI match): linked_episodes += notecast/episode-46, episodes/episode-46 via json_append; enrichment row exists (coverage --check)"
        ],
        "id": "C.4.10.2",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "DOI 10.1016/j.prosdent.2018.03.023 + first author Bruno Pereira Silva from PDF + cabinet authors; .author \u00ab\u0645\u0646\u0628\u0639 \u0639\u0644\u0645\u06cc\u00bb credit on notecast-46 (template convention) and episode-46"
        ],
        "id": "C.4.10.3",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "DES v3.7 SOURCE (isolated claude -p opus, model claude-opus-5-5, spec sha256 709be964\u2026): RESEARCH THERAPY FULL_TEXT des 5 band E; des_repair 0 repairs; guard ok (1 ABSENCE_NOTE warn); FIDELITY sweeper (isolated, same model) 20/21 match HIGH 98, u28 ALTERED; --accept ok, installed; mirrored sources to episodes/episode-46 (no fidelity key)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related term smile-design at cap (not in --glossary-room list); 48 room terms none related; 0 linked"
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
          "4.8: applied \u00ab\u0637\u0631\u0627\u062d\u06cc \u0644\u0628\u062e\u0646\u062f\u00bb (first body occurrence, technical) -> /glossary/smile-design.html class glossary-link; skipped borderline: \u00ab\u0642\u0633\u0645\u062a \u06f4\u06f6 \u067e\u0627\u062f\u06a9\u0633\u062a\u00bb -> episode-46 (already in \u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631), \u00ab\u0644\u0627\u0645\u06cc\u0646\u06cc\u062a\u200c\u0647\u0627\u00bb (mention only)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 3/5 before; added notecast/episode-28 \u00ab\u0622\u0646\u0627\u0644\u06cc\u0632 \u0644\u0628\u062e\u0646\u062f \u0648 \u0642\u0648\u0627\u0646\u06cc\u0646 \u0645\u06a9\u200c\u0644\u0627\u0631\u0646\u00bb, episodes/episode-118 \u00ab\u0622\u0646\u0627\u0644\u06cc\u0632 \u0644\u0628\u062e\u0646\u062f \u062f\u0631 Global Diagnosis\u00bb; now 5/5. Skipped (budget): insight-108, insight-46, episode-28 (twin of notecast-28)"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5 DefinedTerms c1-c5 (all source faq: idx 1,2,3,4,0), rewritten as concept cards; FAQ 5 (Q5 conditional) and 6 (why video) skipped as card material (decision/explanatory duplicate)"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "FAQ 7 Qs, no deixis; binary Qs 0,3,4,5 open with \u062e\u06cc\u0631/\u0628\u0644\u0647 verdicts; Qs 1,2,6 open definitions (excluded from scored bank by design); 4.12-\u0628 written at 5.6"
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
          "questions: \u00ab\u0641\u06cc\u0634\u06cc\u0627\u0644 \u0641\u0644\u0648 \u0686\u06cc\u0647\u061f\u00bb\u060c \u00ab\u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646\u06cc \u0631\u0648 \u0628\u0627 \u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 \u0635\u0648\u0631\u062a \u062a\u0646\u0638\u06cc\u0645 \u06a9\u0646\u0645 \u06cc\u0627 \u0628\u0627 \u062c\u0647\u062a \u0628\u06cc\u0646\u06cc \u0648 \u0686\u0627\u0646\u0647\u061f\u00bb\u060c \u00ab\u0634\u06cc\u0641\u062a \u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 \u0686\u0646\u062f \u0645\u06cc\u0644\u06cc\u200c\u0645\u062a\u0631 \u062f\u06cc\u062f\u0647 \u0645\u06cc\u200c\u0634\u0647\u061f\u00bb\u060c \u00abGreen side \u0648 red side \u062f\u0631 \u0637\u0631\u0627\u062d\u06cc \u0644\u0628\u062e\u0646\u062f\u00bb\u060c \u00ab\u06a9\u06cc \u0628\u0631\u0627\u06cc \u06a9\u062c \u0628\u0648\u062f\u0646 \u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 \u0627\u0631\u062a\u0648\u062f\u0646\u0633\u06cc \u0644\u0627\u0632\u0645\u0647\u061f\u00bb. Final: #\u062e\u0644\u0627\u0635\u0647_\u0627\u067e\u06cc\u0632\u0648\u062f #\u0641\u06cc\u0634\u06cc\u0627\u0644_\u0641\u0644\u0648 #\u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 #\u0637\u0631\u0627\u062d\u06cc_\u0644\u0628\u062e\u0646\u062f #\u0632\u06cc\u0628\u0627\u06cc\u06cc (all reused, 0 minted). Decision tag #\u0645\u06cc\u062f\u0644\u0627\u06cc\u0646; specific \u226410: #\u0641\u06cc\u0634\u06cc\u0627\u0644_\u0641\u0644\u0648(1), #\u0645\u06cc\u062f\u0644\u0627\u06cc\u0646(2), #\u0637\u0631\u0627\u062d\u06cc_\u0644\u0628\u062e\u0646\u062f(8). Resolving sentences: \u0641\u06cc\u0634\u06cc\u0627\u0644_\u0641\u0644\u0648 \u00ab\u0645\u0641\u0647\u0648\u0645 Facial Flow Line \u062a\u0644\u0627\u0634 \u0645\u06cc\u200c\u06a9\u0646\u062f\u2026\u00bb; \u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 \u00ab\u0622\u0633\u062a\u0627\u0646\u0647\u0654 \u062a\u0634\u062e\u06cc\u0635 \u0634\u06cc\u0641\u062a \u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646\u06cc\u2026\u00bb; \u0637\u0631\u0627\u062d\u06cc_\u0644\u0628\u062e\u0646\u062f \u00ab\u062f\u0631 \u0645\u0631\u0627\u062d\u0644\u06cc \u0645\u062b\u0644 \u0648\u0627\u06a9\u0633\u200c\u0622\u067e \u062a\u0634\u062e\u06cc\u0635\u06cc\u2026 \u0647\u0645\u0631\u0627\u0647\u06cc \u0628\u0627 \u062c\u0631\u06cc\u0627\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0635\u0648\u0631\u062a\u2026\u00bb; \u0632\u06cc\u0628\u0627\u06cc\u06cc \u00ab\u0632\u06cc\u0628\u0627\u06cc\u06cc \u062f\u0631 \u0637\u0631\u0627\u062d\u06cc \u0644\u0628\u062e\u0646\u062f\u2026 \u0628\u0647 \u0647\u0645\u0627\u0647\u0646\u06af\u06cc \u0638\u0631\u06cc\u0641\u2026\u00bb. --reach REACHABLE (#\u0641\u06cc\u0634\u06cc\u0627\u0644_\u0641\u0644\u0648 2/2, #\u0645\u06cc\u062f\u0644\u0627\u06cc\u0646 3/3). Paper P0880 reachable: byTag[\u0641\u06cc\u0634\u06cc\u0627\u0644 \u0641\u0644\u0648] #1, byTag[\u0637\u0631\u0627\u062d\u06cc \u0644\u0628\u062e\u0646\u062f] #7; no bridge edits"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry notecast 46 appended at absolute end (index 655), key set = notecast 45; hashtag_ref --sync, --check OK; build_cabinet_papers + --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar esthetic/smile-design in live PILLARS; capsule /pillar/esthetic/ matches; no new subtopic"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "placed esthetic after episodes/episode-46 (twin unit, index 4); not placed (borderline, tool STRONG only via generic episode-series flag): fixed-pros, implant-prosthetic, treatment-planning, implant-surgical, removable-pros, ceramics, occlusion. 4.12-\u0628: 3 approved MCQs written (r-8e6cc010, r-70ab51b7, r-d6b9c693), validate OK; drawn by esthetic"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundle-laminate (continues esthetic): \u0631\u062f \u0634\u062f (\u0646\u0627\u0645\u0637\u0645\u0626\u0646\u060c \u06af\u06cc\u062a \u06f3: \u0644\u0645\u06cc\u0646\u06cc\u062a-\u0645\u062d\u0648\u0631\u060c \u0622\u0646\u0627\u0644\u06cc\u0632 \u0644\u0628\u062e\u0646\u062f \u067e\u0648\u0634\u0634 \u0627\u0635\u0644\u06cc \u0622\u0646 \u0646\u06cc\u0633\u062a) \u0648 \u06af\u06cc\u062a \u06f5 (\u06f8 \u0642\u062f\u0645\u060c \u0628\u0639\u062f \u0627\u0632 \u062f\u0631\u062c \u06f9)"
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
      "dentcast_cabinet_full_catalog.json",
      "episodes/episode-46.html",
      "index.html",
      "notecast/episode-46.html",
      "notecast/episode-46.webp",
      "notecast/index.html",
      "plus/cabinet-papers.json",
      "plus/cabinet-search.json",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_full_catalog.json, episodes/episode-46.html, index.html, notecast/episode-46.html, notecast/episode-46.webp, notecast/index.html, plus/cabinet-papers.json, plus/cabinet-search.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
