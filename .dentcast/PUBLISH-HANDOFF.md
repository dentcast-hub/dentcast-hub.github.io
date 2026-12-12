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
            "founder: \u00ab\u0622\u0631\u0647 \u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647\u060c \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644 \u0648 \u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631\u00bb; journal-abstract.md fixed answer"
          ],
          "kind": "founder_m2_exam_questions",
          "scope": "sharehub/share-73 exam questions"
        },
        {
          "answer": "\u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631",
          "evidence": [
            "founder: \u00ab\u0622\u0631\u0647 \u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647\u060c \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644 \u0648 \u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631\u00bb; journal-abstract.md fixed answer"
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
          "readpack (journal-abstract yes) sha256 464a86e3ab04c49cffcca3087c1a0213b136b1b6f3fd8944fbaa9c334c6ddb29, regenerated on 3e3025f byte-identical; read once"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes, no paper file (PubMed abstract PMID 43173063) -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed (685 entries); latest sharehub = id 72 (key set unchanged); template sharehub/share-72.html; next number 73; live PILLARS"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Type sharehub (journal-abstract)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Number share-73 = max 72 + 1"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Text: founder-approved locked body + title with founder-approved amendment \u00ab\u0627\u06cc\u0646 \u0645\u0637\u0627\u0644\u0639\u0647\u0654 \u06af\u0630\u0634\u062a\u0647\u200c\u0646\u06af\u0631 \u0628\u06cc\u0645\u0627\u0631\u0627\u0646\u06cc \u0631\u0627 \u06a9\u0647\u00bb (applied before build)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: no genuine AI tell; no rewrite (founder text locked)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4: no media"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: basket 2, DOI 10.1016/j.prosdent.2026.11.005, PubMed abstract ABSTRACT_ONLY; des_record_guard lookup 0"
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
          "Q5 Pulse: title-only line at C.6. Q6 M2: \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb"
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
          "Template sharehub/share-72.html (latest sharehub page)"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Cloned share-72 -> share-73 (count-asserted patch): founder title (8), caption per journal-abstract rule (4), URLs, keywords, founder body verbatim incl. \u00ab\u06af\u0630\u0634\u062a\u0647\u200c\u0646\u06af\u0631\u00bb amendment, credit Kyung-Bo Kim -> DOI + PubMed | DOI links under text (journal-abstract.md), toggle marker carried (lang-btn 0, marker 1), dentcast.org kept; no presentation layer; presentation_lint clean; template unchanged; byte-identical to the page of the abandoned run (5ddaf7d)"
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
          "Pillar implantology / subtopic peri-implant-health (papilla = peri-implant soft tissue); competitor restoration-design recorded"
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
          "sharehub/index.html top row via quick_publish.paper_row_line('share-73.html','JPD','2026-12-11',title): unnumbered dc-paper-row above share-72's paper row, no credit, counter not advanced; numstat 1 0"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "datePublished=dateModified=2026-12-12"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- sharehub/share-72.html exit 0"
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
          "DES+FIDELITY produced in this session for this exact page text (first run, save point 5ddaf7d on claude/jpd-abstract-papilla-1797070768): DES via claude -p isolated (system prompt des-v3.7-knowledge.md sha256 709be964..., no tools, opus = claude-opus-5-5), source = PubMed abstract ABSTRACT_ONLY, des_repair 0 repairs/0 UNVERIFIED, 3.7 RESEARCH THERAPY 28 band D provisional, one interpretation_fa sentence narrowed (Part 3(6)). FIDELITY: sweeper + optional judge (separate isolated opus processes, judge agreed on all 11), vote 100 HIGH (8 MATCHES, 1 NOT_ASSESSABLE, 2 NOT_A_CLAIM). Reused here mechanically: --build on this page gives a byte-identical block; --accept exit 0 (18 passed); guard check ok; --des-text ok. No ALTERED/REVERSED -> no M3b"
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
