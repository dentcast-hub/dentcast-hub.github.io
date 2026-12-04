# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "plak-sefr/plak1-15"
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
    "category": "plak_sefr",
    "content_id": "plak-sefr/plak1-15",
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
          "decision": "founder approved all three drafted MCQs verbatim in chat (\u0633\u0648\u0627\u0644\u200c\u0647\u0627 \u062a\u0627\u06cc\u06cc\u062f)",
          "evidence": [
            "chat M2 2026-12-04; draft passes validate_exam_questions --draft-check with 0 errors 0 warnings"
          ],
          "kind": "exam_questions_m2"
        },
        {
          "decision": "C.4.6 nav wired although the ledger tool auto-skipped the row as Promptologist-only: new page prev -> plak1-14, plak1-14 next -> plak1-15 (module 04 \u00a74.6 covers \u067e\u0644\u0627\u06a9 \u0635\u0641\u0631)",
          "evidence": [
            "git diff plak-sefr/plak1-14.html: one slot span->a"
          ],
          "kind": "series_nav_wiring"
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
          "pack.txt read whole: readpack --category plak_sefr --attached-paper no --challenge no --des-basket commentary --isolated-call yes; sha manifest in scratch"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder Claude Doc artifact 9Uvxta7LzkhumLjMzX1gEA rev 15), paper no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed once: type plak_sefr, latest plak1-14 keys type,id,title,caption,hashtags,keywords,page_url,pillar; PILLARS live read (practice-infrastructure subtopics incl. site-ownership)"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type locked plak_sefr (founder: \u067e\u0644\u0627\u06a9 \u0635\u0641\u0631 \u062c\u062f\u06cc\u062f)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number plak1-15 (max plak1-14 + 1; founder doc title says \u0642\u0633\u0645\u062a \u06f1\u06f5)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text: founder Claude Doc rev 15 (after founder-approved review fixes in chat); private input, not stored in git"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (0 rewrites)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: 13 webp screenshots from founder zip plak15-images.zip, placed in plak-sefr/ by alt-text mapping; no audio/video"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no paper file attached; paper branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 1 COMMENTARY: no DOI/PubMed/references; founder own tutorial text"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc, not a \u0686\u0627\u0644\u0634"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Pulse: agent draft, title-only link line <li><a href=/plak-sefr/plak1-15.html>title</a></li> (standing acceptance). M2: 3 MCQs sent with review findings, founder approved all three; no M1 (no paper, no open fact)"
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
        "reason": "LiteCast branch inactive: category is plak_sefr",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.1",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast branch inactive: category is plak_sefr",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.2",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast branch inactive: category is plak_sefr",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast branch inactive: category is plak_sefr",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast branch inactive: category is plak_sefr",
        "status": "skipped"
      },
      {
        "evidence": [
          "template plak-sefr/plak1-14.html (previous same-category page), checked with git diff --quiet at C.4"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cloned plak1-14 -> plak1-15 via patch script (count asserts): body=founder text (13 figures, 1 figcaption from founder italic note), meta/OG/Twitter/JSON-LD/breadcrumb title+caption, badge \u0642\u0633\u0645\u062a \u06f1\u06f5, \u06f8 \u062f\u0642\u06cc\u0642\u0647, lang-btn -> dc-lang-toggle:off, chips=7 keywords, hashtag row 5 canonical tags, one dc-key frame on \u00ab\u0627\u06cc\u0646 \u062e\u0637 \u0631\u0627 \u0628\u0639\u062f \u0627\u0632 \u062a\u0623\u06cc\u06cc\u062f \u0647\u0645 \u0627\u0632 \u062f\u0641\u062a\u0631 \u067e\u0627\u06a9 \u0646\u06a9\u0646\u06cc\u062f.\u00bb; lead = founder own first paragraph; presentation_lint clean"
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
          "pillar practice-infrastructure / subtopic site-ownership: clear fit, same as every plak_sefr part"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dc-related-section with \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/practice-infrastructure/ capsules (clone section kept, cloned sibling capsules removed for 4.9)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "plak-sefr/index.html hand-maintained: row \u00ab\u0642\u0633\u0645\u062a \u06f1\u06f5 \u2014 \u0633\u0631\u0686 \u06a9\u0646\u0633\u0648\u0644\u060c \u067e\u0631\u0648\u0646\u062f\u0647\u200c\u0627\u06cc \u06a9\u0647 \u06af\u0648\u06af\u0644 \u0627\u0632 \u0633\u0627\u06cc\u062a \u0634\u0645\u0627 \u062f\u0627\u0631\u062f\u00bb appended after \u0642\u0633\u0645\u062a \u06f1\u06f4 (series order)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "datePublished=dateModified=2026-12-04; no visible body date in template; no stale 2026-11-20 left"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- plak-sefr/plak1-14.html: exit 0 (template unchanged before C.4.6)"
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
          "DES COMMENTARY: claude -p isolated empty dir, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9, tools none, model reported claude-opus-5-5; des_repair usable, 0 repairs, 0 unverified; verify_publish --des-text ok; Part 3(6) interpretation_fa 3 sentences checked, supported; score 12 band E provisional false; stored plus/des-scores.json plak-sefr/plak1-15 (56 lines added); no fidelity (basket 1)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      }
    ],
    "target_paths": [
      "plak-sefr/arvan-txt-record.webp",
      "plak-sefr/gsc-add-property.webp",
      "plak-sefr/gsc-add-website.webp",
      "plak-sefr/gsc-domain-tab.webp",
      "plak-sefr/gsc-indexing-requested.webp",
      "plak-sefr/gsc-menu.webp",
      "plak-sefr/gsc-overview.webp",
      "plak-sefr/gsc-page-indexing.webp",
      "plak-sefr/gsc-performance.webp",
      "plak-sefr/gsc-start-now.webp",
      "plak-sefr/gsc-url-not-on-google.webp",
      "plak-sefr/gsc-url-on-google.webp",
      "plak-sefr/gsc-verify-dns.webp",
      "plak-sefr/index.html",
      "plak-sefr/plak1-14.html",
      "plak-sefr/plak1-15.html",
      "plus/des-scores.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: plak-sefr/arvan-txt-record.webp, plak-sefr/gsc-add-property.webp, plak-sefr/gsc-add-website.webp, plak-sefr/gsc-domain-tab.webp, plak-sefr/gsc-indexing-requested.webp, plak-sefr/gsc-menu.webp, plak-sefr/gsc-overview.webp, plak-sefr/gsc-page-indexing.webp, plak-sefr/gsc-performance.webp, plak-sefr/gsc-start-now.webp, plak-sefr/gsc-url-not-on-google.webp, plak-sefr/gsc-url-on-google.webp, plak-sefr/gsc-verify-dns.webp, plak-sefr/index.html, plak-sefr/plak1-14.html, plak-sefr/plak1-15.html, plus/des-scores.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
