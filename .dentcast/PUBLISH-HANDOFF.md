# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "notecast/episode-46"
- Status: in_progress
- Next canonical step: "C.4.7"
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
      "approvals": [],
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
        }
      ],
      "delivery": [],
      "inputs": [],
      "pending_questions": [
        {
          "answered": false,
          "message": "M3b",
          "question": "u28 ALTERED (POPULATION_OR_CONDITION_CHANGED): \u0627\u0635\u0644\u0627\u062d \u06a9\u0646 / \u062e\u0648\u062f\u0645 \u0645\u06cc\u200c\u0646\u0648\u06cc\u0633\u0645 / \u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647",
          "step": "C.4.13"
        }
      ],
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
      }
    ],
    "target_paths": [
      "dentcast_cabinet_full_catalog.json",
      "episodes/episode-46.html",
      "notecast/episode-46.html",
      "notecast/episode-46.webp",
      "notecast/index.html",
      "plus/des-scores.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast_cabinet_full_catalog.json, episodes/episode-46.html, notecast/episode-46.html, notecast/episode-46.webp, notecast/index.html, plus/des-scores.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
