# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-69"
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
    "category": "sharehub",
    "content_id": "sharehub/share-69",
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
          "decision": "founder: \u00ab\u0633\u0648\u0627\u0644\u0627\u062a \u062a\u0627\u06cc\u06cc\u062f\u00bb -> q1-q3 approved verbatim as drafted",
          "evidence": [
            "chat 2026-12-08"
          ],
          "kind": "exam_questions_m2",
          "status": "confirmed"
        }
      ],
      "delivery": [],
      "inputs": [],
      "pending_questions": [],
      "unrelated_changes": [],
      "validation": []
    },
    "external_actions": [
      {
        "evidence": [
          "drive:1gr5lG9iRhgpZ6xRtHe6SOe4uYEeN5s-9"
        ],
        "id": "C.4.10.1:drive-upload-1",
        "status": "completed",
        "target": "drive:biomimetic/1DB9eUwakSPIY38Olvr7J6BsC3CWHbcTd paper S1"
      },
      {
        "evidence": [
          "drive:1d_-fBBh9lfLz_TYrc3N-9v3HryRk5xwb"
        ],
        "id": "C.4.10.1:drive-upload-2",
        "status": "completed",
        "target": "drive:biomimetic/1DB9eUwakSPIY38Olvr7J6BsC3CWHbcTd paper S2"
      },
      {
        "evidence": [
          "drive:1It3hMAilXEWmEzno_8etUBQzo8DV3PqG"
        ],
        "id": "C.4.10.1:drive-upload-3",
        "status": "completed",
        "target": "drive:biomimetic/1DB9eUwakSPIY38Olvr7J6BsC3CWHbcTd paper S3"
      },
      {
        "evidence": [
          "drive:1RMB6yLIZxBgckVaqiXntmSatuZhdp6m1"
        ],
        "id": "C.4.10.1:drive-upload-4",
        "status": "completed",
        "target": "drive:biomimetic/1DB9eUwakSPIY38Olvr7J6BsC3CWHbcTd paper S4"
      },
      {
        "evidence": [
          "drive:1PeAaGiotsYVQsfAA4bJR4ka3myZ0Rync"
        ],
        "id": "C.4.10.1:drive-upload-5",
        "status": "completed",
        "target": "drive:biomimetic/1DB9eUwakSPIY38Olvr7J6BsC3CWHbcTd paper S5"
      },
      {
        "evidence": [
          "drive:1gr5lG9iRhgpZ6xRtHe6SOe4uYEeN5s-9",
          "drive:1d_-fBBh9lfLz_TYrc3N-9v3HryRk5xwb",
          "drive:1It3hMAilXEWmEzno_8etUBQzo8DV3PqG",
          "drive:1RMB6yLIZxBgckVaqiXntmSatuZhdp6m1",
          "drive:1PeAaGiotsYVQsfAA4bJR4ka3myZ0Rync"
        ],
        "id": "C.4.10.1:drive-move-fiber",
        "status": "completed",
        "target": "drive:biomimetic/Fiber/1pBwqvbT6e-WBA2LHfdG2KZLQ9uROzrRN papers S1-S5 (closest subfolder)"
      }
    ],
    "status": "in_progress",
    "steps": [
      {
        "evidence": [
          "readpack sharehub/yes/no/research isolated; diff vs insight pack read (only insight conventions dropped)"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text yes (founder doc artifact 56849f6e), 5 paper PDFs -> normal publish + 4.10 x5"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain 675; latest sharehub id 68 keys type,id,title,caption,author,source,hashtags,keywords,url,pillar; PILLARS from main"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type sharehub: founder correction \u00ab\u0646\u0648\u0639 \u0645\u0642\u0627\u0644\u0647 \u0634\u06cc\u0631\u0647\u0627\u0628 \u0647\u0633\u062a \u0646\u0647 \u0646\u06a9\u062a\u0647 \u06cc \u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc\u00bb"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "share-69, brain id 69 (max 68); landing row \u0645\u0631\u0648\u0631 \u0645\u0646\u0627\u0628\u0639 \u06f1\u06f0\u06f7"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text of record: founder Claude Docs artifact 56849f6e rev 96"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: natural; 3 pending in-doc suggestions adopted as style rewrites (raw note \u00ab(\u0642\u0627\u06cc\u062f \u062f\u0631\u0645\u0642\u0627\u06cc\u0633\u0647\u2026)\u00bb -> clean sentence; \u00ab\u067e\u0627\u0633\u062e \u06a9\u0648\u062a\u0627\u0647 \u0633\u0648\u0627\u0644 \u0639\u0646\u0648\u0627\u0646\u00bb -> \u00ab\u067e\u0627\u0633\u062e \u06a9\u0648\u062a\u0627\u0647 \u0628\u0647 \u0633\u0624\u0627\u0644 \u0639\u0646\u0648\u0627\u0646\u00bb; \u00ab\u0627\u0645\u0627 \u0645\u0632\u06cc\u062a\u06cc \u0647\u0646\u0648\u0632 \u062f\u0631 \u0645\u0637\u0627\u0644\u0639\u0627\u062a \u0628\u0627\u0644\u06cc\u0646\u06cc \u0631\u0648\u06cc \u0628\u06cc\u0645\u0627\u0631\u0627\u0646\u00bb -> \u00ab\u0627\u0645\u0627 \u0645\u0632\u06cc\u062a \u0628\u0627\u0644\u06cc\u0646\u06cc \u0622\u0646 \u0647\u0646\u0648\u0632 \u062f\u0631 \u0645\u0637\u0627\u0644\u0639\u0627\u062a \u0631\u0648\u06cc \u0628\u06cc\u0645\u0627\u0631\u0627\u0646\u00bb; \u00ab\u062f\u0631 \u062f\u0633\u062a\u06af\u0627\u0647 \u060c \u0622\u0646\u200c\u0642\u062f\u0631\u00bb spacing)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: Fig1 Mohamed 2025 and Fig1 Metwaly 2024 (CC BY) with founder captions"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5 PDFs attached -> 4.10 x5"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 2 RESEARCH, 5 DOIs verified from PDFs"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "M2 answered: 3 exam questions approved (\u00ab\u0633\u0648\u0627\u0644\u0627\u062a \u062a\u0627\u06cc\u06cc\u062f\u00bb); Pulse: agent title-only line (standing acceptance)"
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
        "reason": "LiteCast branch only; category sharehub starts at step 1",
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
          "template sharehub/share-68.html (latest sharehub page), unchanged: git diff --quiet"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cloned share-68 -> share-69 via assert-count patch (title x8, caption x4, url x11, dates x2, keywords, body, toggle -> dc-lang-toggle:off); presentation_lint clean; 2 figures share69-fig1/2.webp"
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
          "pillar operative / subtopic direct-restorations (fiber reinforcement under direct composite restorations; one clear fit; competing bonding/clinical rejected: topic is restoration design not adhesion)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "capsules \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/operative/ in cloned dc-related-section"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "sharehub/index.html hand-maintained: row \u00ab\u0645\u0631\u0648\u0631 \u0645\u0646\u0627\u0628\u0639 \u06f1\u06f0\u06f7 \u2014 <title> (\u0645\u0637\u0644\u0628\u06cc \u0627\u0632 \u062f\u06a9\u062a\u0631 \u0641\u0648\u0627\u062f \u0634\u0647\u0627\u0628\u06cc\u0627\u0646)\u00bb added on top (git diff 1 line)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "datePublished=dateModified=2026-12-08 (only date fields in template)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- sharehub/share-68.html OK"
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
        "evidence": [
          "5 PDFs uploaded to Drive biomimetic folder; external actions drive-upload-1..5 completed"
        ],
        "id": "C.4.10.1",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "catalog P2975-P2979 (topic biomimetic, topic_path biomimetic/Fiber, Drive biomimetic/Fiber), DOIs 10.3389/fdmed.2025.1733879, 10.1016/j.dentre.2026.100422, 10.1186/s12903-024-05009-8, 10.1186/s12903-025-05521-5, 10.1186/s12903-026-08403-6; total_papers 2139->2144 (below 2200: claim unchanged); step 9 enrichment Sonnet propose + Opus judge, published, coverage --check green; build_cabinet_papers --check OK; reachability deferred to 5.0"
        ],
        "id": "C.4.10.2",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "five first-author->DOI anchors in the sh-refs list (S1 Alvarado-Orozco, S2 Bourgi, S3 Metwaly, S4 Mohamed, S5 Mohammed), share-22 precedent; .author-note site credit kept"
        ],
        "id": "C.4.10.3",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "DES v3.7 SOURCE x5 FULL_TEXT (claude -p --model opus, tool-less, empty dir; model claude-opus-5-5; system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9): S1 100 A, S2 77 B, S3 65 B, S4 65 B, S5 65 B; des_repair no repairs, record_guard ok, --des-text ok; markers [1]..[5] declared; Fidelity one Opus sweeper per source, --vote, --accept 86 passed: src0 100 HIGH, src1 97 HIGH (u65 ALTERED), src2 100 HIGH, src3 88 HIGH (u64 ALTERED), src4 88 HIGH (u64 ALTERED); stored plus/des-scores.json; M3b owed for u64, u65"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.4.7",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "started"
      }
    ],
    "target_paths": [
      ".dentcast/cabinet-enrichment/results.jsonl",
      ".dentcast/des-source-markers.json",
      ".dentcast/hashtag-batches/share-69-polyethylene-fiber.json",
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "dentcast_cabinet_enrichment.json",
      "dentcast_cabinet_full_catalog.json",
      "plus/cabinet-bridge.json",
      "plus/cabinet-papers.json",
      "plus/cabinet-search.json",
      "plus/des-scores.json",
      "sharehub/index.html",
      "sharehub/share-69.html",
      "sharehub/share69-fig1.webp",
      "sharehub/share69-fig2.webp"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/cabinet-enrichment/results.jsonl, .dentcast/des-source-markers.json, .dentcast/hashtag-batches/share-69-polyethylene-fiber.json, dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_enrichment.json, dentcast_cabinet_full_catalog.json, plus/cabinet-bridge.json, plus/cabinet-papers.json, plus/cabinet-search.json, plus/des-scores.json, sharehub/index.html, sharehub/share-69.html, sharehub/share69-fig1.webp, sharehub/share69-fig2.webp"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
