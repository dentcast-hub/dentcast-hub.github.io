# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-73"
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
    "content_id": "sharehub/share-73",
    "context": {
      "approvals": [],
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
          "answer": "\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644",
          "evidence": [
            "founder: \u00ab\u0622\u0631\u0647 \u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647\u060c \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644 \u0648 \u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631\u00bb; journal-abstract.md: fixed answer"
          ],
          "kind": "founder_m2_exam_questions",
          "scope": "sharehub/share-73 exam questions"
        },
        {
          "answer": "\u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631",
          "evidence": [
            "founder: \u00ab\u0622\u0631\u0647 \u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647\u060c \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644 \u0648 \u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631\u00bb; journal-abstract.md: fixed answer"
          ],
          "kind": "founder_standing_answer",
          "scope": "C.5.6 pathway for sharehub/share-73"
        },
        {
          "after": "\u0627\u06cc\u0646 \u0645\u0637\u0627\u0644\u0639\u0647\u0654 \u06af\u0630\u0634\u062a\u0647\u200c\u0646\u06af\u0631 \u0628\u06cc\u0645\u0627\u0631\u0627\u0646\u06cc \u0631\u0627 \u06a9\u0647",
          "before": "\u0627\u06cc\u0646 \u0645\u0637\u0627\u0644\u0639\u0647 \u0628\u06cc\u0645\u0627\u0631\u0627\u0646\u06cc \u0631\u0627 \u06a9\u0647",
          "evidence": [
            "founder approval relayed by coordinator (study type always stated in plain words)"
          ],
          "kind": "founder_text_amendment",
          "scope": "sharehub/share-73 body paragraph 1"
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
          "readpack pack.txt sha256 464a86e3ab04c49cffcca3087c1a0213b136b1b6f3fd8944fbaa9c334c6ddb29 (sharehub, attached-paper no, challenge no, des-basket research, isolated-call yes, sources one, journal-abstract yes); identical to the item-1 pack (read once in full) except the appended .dentcast/workflows/journal-abstract.md, read whole"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder-approved body), paper file no (PubMed abstract PMID 43173063) -> normal publish, no 4.10"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed; latest sharehub on origin/main ee0ea54 = id 71 (same key set); template sharehub/share-71.html; live PILLARS read. share-72 is in flight on branch claude/jpd-abstract-robot-implant-1797066550 (Push 2 41f99d7), so this item takes share-73"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Type sharehub (journal-abstract item)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Number share-73: share-72 is reserved by the in-flight item-1 publication (coordinator brief); recorded, not a gap guess"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Text: founder-approved locked body + title, with founder-approved amendment \u00ab\u0627\u06cc\u0646 \u0645\u0637\u0627\u0644\u0639\u0647 \u0628\u06cc\u0645\u0627\u0631\u0627\u0646\u06cc \u0631\u0627 \u06a9\u0647\u00bb -> \u00ab\u0627\u06cc\u0646 \u0645\u0637\u0627\u0644\u0639\u0647\u0654 \u06af\u0630\u0634\u062a\u0647\u200c\u0646\u06af\u0631 \u0628\u06cc\u0645\u0627\u0631\u0627\u0646\u06cc \u0631\u0627 \u06a9\u0647\u00bb (study type in plain words, journal-abstract rule), applied before page build"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: no genuine AI tell; no rewrite (founder text locked, Hard Rule 16)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4 media: none (template has no media field)"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file; 4.10 inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: basket 2 RESEARCH, DOI 10.1016/j.prosdent.2026.11.005 (PMID 43173063), PubMed abstract ABSTRACT_ONLY; lookup 0 records; not in cabinet"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q5 Pulse: title-only line at C.6. Q6 M2: \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb (founder; journal-abstract fixed answer)"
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
        "reason": "not LiteCast",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.1",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.2",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast",
        "status": "skipped"
      },
      {
        "evidence": [
          "Template sharehub/share-71.html (latest sharehub on main)"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Cloned share-71 -> share-73 with count-asserted patch: founder title (8 surfaces), caption (journal-abstract rule), URLs, keywords, founder body verbatim incl. approved \u00ab\u06af\u0630\u0634\u062a\u0647\u200c\u0646\u06af\u0631\u00bb amendment, credit Kyung-Bo Kim -> DOI plus PubMed and DOI links under the text (journal-abstract.md), lang toggle -> marker (0/1), domain kept; no presentation layer; presentation_lint clean; template unchanged"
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
          "Pillar implantology; subtopic peri-implant-health (soft tissue/papilla around implant), competing restoration-design (timing of definitive prosthesis) recorded; closest match peri-implant-health"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Capsules /glossary/ + /pillar/implantology/"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "sharehub/index.html: top row via quick_publish.paper_row_line('share-73.html','JPD','2026-12-11',title): unnumbered dc-paper-row, no credit, counter not advanced (journal-abstract.md). numstat 1 0"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "datePublished=dateModified=2026-12-12 (today)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- sharehub/share-71.html exit 0"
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
          "DES: DOI 10.1016/j.prosdent.2026.11.005, PubMed abstract (MCP), ABSTRACT_ONLY; lookup 0 -> scored once; claude -p isolated, system prompt des-v3.7-knowledge.md sha256 709be964..., no tools, opus (claude-opus-5-5); des_repair usable 0 repairs 0 UNVERIFIED; 3.7 RESEARCH THERAPY 28 band D provisional; guard check ok; --des-text ok; Part 3(6) one interpretation_fa sentence narrowed. FIDELITY: 11 units SOURCE; sweeper + optional judge (agreed all 11), --vote 100 HIGH (8 MATCHES, 1 NOT_ASSESSABLE u8, 2 NOT_A_CLAIM), no ALTERED/REVERSED -> no M3b; --accept exit 0 (18 passed). Stored plus/des-scores.json[sharehub/share-73]"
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
      "plus/des-scores.json",
      "sharehub/index.html",
      "sharehub/share-73.html"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: plus/des-scores.json, sharehub/index.html, sharehub/share-73.html"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
