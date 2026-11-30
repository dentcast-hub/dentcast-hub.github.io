# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-63"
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
    "category": "chairside",
    "content_id": "chairside/chairside-63",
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
          "content_id": "chairside/chairside-63",
          "evidence": [
            "founder reply in chat to M2: \u06a9\u0644\u0627 \u0628\u062f\u0648\u0646 \u0633\u0648\u0627\u0644 \u0645\u0646\u062a\u0634\u0631 \u0628\u0634\u0647"
          ],
          "kind": "exam_questions_founder_answer"
        },
        {
          "content_id": "chairside/chairside-63",
          "decision": "\u06af\u0632\u06cc\u0646\u0647 \u06f1 \u0628\u0627 \u0627\u06cc\u0646 \u0645\u0636\u0645\u0648\u0646: \u06cc\u0627 \u062a\u0637\u0627\u0628\u0642 \u0646\u062f\u0627\u0634\u062a\u0647 \u0648 \u062e\u0648\u0628 \u0633\u0627\u062e\u062a\u0647 \u0646\u0634\u062f\u0647\u060c \u06cc\u0627 \u0627\u06af\u0631 \u062e\u0648\u0628 \u0633\u0627\u062e\u062a\u0647 \u0634\u062f\u0647 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 \u0646\u062a\u0648\u0627\u0646\u0633\u062a\u0647 \u062e\u0648\u0628 \u062c\u0627\u06cc\u06af\u0630\u0627\u0631\u06cc \u06a9\u0646\u062f",
          "evidence": [
            "founder reply in chat"
          ],
          "kind": "founder_text_correction",
          "scope": "\u0628\u0646\u062f \u0639\u062f\u0645 \u062a\u0637\u0627\u0628\u0642 \u0645\u0646\u0627\u0633\u0628: \u062c\u0645\u0644\u0647\u200c\u06cc \u0646\u062a\u06cc\u062c\u0647\u200c\u06cc \u0633\u0645\u0627\u0646"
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
          "readpack pack.txt read once; manifest pack.json"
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
          "brain parsed once; latest chairside = chairside-61 (keys type,id,title,caption,hashtags,keywords,page_url,pillar); chairside-62 claimed by parallel branch ccr-e3305ddb-lp0joe -> this is 63; PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q1 type: chairside (founder: \u00ab\u0634\u0631\u062d \u0648\u06cc\u0632\u06cc\u062a\u00bb)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q2 number: 63 (main max 61; 62 held by parallel branch ccr-e3305ddb-lp0joe, founder warned of a concurrent visit)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3 text: founder message in chat (private input, not committed)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (no rewrites)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4 media: founder photo cropped to the two bridge segments, WebP 1200x813 -> chairside/cs63-1.webp"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper attached"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: basket 1 COMMENTARY (founder own case, no cited source)"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (visit write-up, not a question post)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q5 Pulse: agent title-only line (link text = title). Q6/M2: founder \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb (decision recorded); no exam rows"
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
        "reason": "not LiteCast: module 03 step 0 applies only to LiteCast",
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
          "template = chairside/chairside-61.html (previous same-category page); git diff --quiet passes"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cp chairside-61 -> chairside-63 + count-asserted patch: title/caption/URLs/\u0648\u06cc\u0632\u06cc\u062a \u06f6\u06f3, og/twitter/JSON-LD image cs63-1.webp 1200x813, body = founder text with approved cement-sentence fix + agent lead paragraph + figure; 3 numbered author headings, one dc-key frame, no boxes; lang toggle already marker; presentation_lint clean"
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
          "pillar fixed-pros / subtopic failures (fracture of an FPD at the connector, design and fit failure); competing treatment-planning/replacing-missing-teeth (new plan) judged secondary"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/fixed-pros/ capsules (cloned section, occlusion-specific links of 61 removed from the clone)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f6\u06f3 \u2014 \u2026\u00bb added above 61 (git diff 1 line)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "all dates (datePublished, dateModified, lastReviewed, trustline) = 2026-11-30 today"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-61.html passes"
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
          "DES COMMENTARY: block by des_commentary_block.py; claude -p isolated, empty dir, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964\u2026e2e9, modelUsage claude-opus-5-5; des_repair: 0 repairs, 0 unverified; score 12 band E; item 4 from chairside/index.html declaration with note; verify_publish --des-text passed, 4 interpretation_fa sentences checked against text, none changed; no fidelity (basket 1); stored plus/des-scores.json (56 lines)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      }
    ],
    "target_paths": [
      "chairside/chairside-63.html",
      "chairside/cs63-1.webp",
      "chairside/index.html",
      "plus/des-scores.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-63.html, chairside/cs63-1.webp, chairside/index.html, plus/des-scores.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
