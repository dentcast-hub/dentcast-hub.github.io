# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "plak-sefr/plak1-16"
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
    "content_id": "plak-sefr/plak1-16",
    "context": {
      "approvals": [
        {
          "decision": "\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644",
          "evidence": [
            "Founder response: \u062e\u0628 \u067e\u0633 \u0648\u0642\u062a\u06cc \u0645\u0633\u06cc\u0631 \u0646\u062f\u0627\u0631\u0647 \u0633\u0648\u0627\u0644 \u0628\u0631\u0627 \u0686\u06cc\u0647; parent confirmed no pathway and no exam."
          ],
          "scope": "exam-questions",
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
          "decision": "\u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631",
          "evidence": [
            "Founder: \u062e\u0628 \u067e\u0633 \u0648\u0642\u062a\u06cc \u0645\u0633\u06cc\u0631 \u0646\u062f\u0627\u0631\u0647 \u0633\u0648\u0627\u0644 \u0628\u0631\u0627 \u0686\u06cc\u0647; prior explicit exclusion of Plak Sefr 10\u201315 for website topic."
          ],
          "kind": "founder-no-pathway"
        },
        {
          "kind": "pillar",
          "primary": "practice-infrastructure",
          "reason": "Website discoverability and ownership of dental practice site, continuing prior part.",
          "secondary": [],
          "subtopic": "site-ownership"
        },
        {
          "evidence": [
            "Canonical C.4.6 was auto-skipped by category guard; actual numbered-series navigation intentionally updated after previous template integrity check, unchanged otherwise."
          ],
          "kind": "series-navigation",
          "predecessor": "plak-sefr/plak1-15.html"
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
          "Read canonical pack /tmp/plak16-pack/pack.txt; AGENTS.md; current origin branch 233e4cc; CLI push unavailable, API branch created and exact SHA verified."
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Founder supplied final README plus seven image WebP ZIP; no paper."
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Parsed brain latest type plak_sefr id plak1-15; existing page template; next part 16; live pillar practice-infrastructure."
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Explicit Plak Sefr type, locked plak_sefr"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Explicit plak1-16; predecessor plak1-15"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Approved source .dentcast/relay/plak-sefr-16/README.md blob 32abf67c51c3984b6ef3cd13f38c6b0a628c6302"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Explicit founder text lock; style check found natural style and no edits permitted or made."
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "ZIP attached: exact seven WebP names 01-card to 07-about-after verified."
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "No accompanying paper; ZIP contains only images."
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "COMMENTARY; original authored website tutorial, no retrievable research paper."
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Ordinary tutorial; no challenge."
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "M2 founder effective decision without pathway and without question. Pulse title-only: \u0627\u0633\u06a9\u06cc\u0645\u0627\u061b \u0686\u0637\u0648\u0631 \u0628\u0647 \u06af\u0648\u06af\u0644 \u0628\u06af\u0648\u06cc\u06cc\u0645 \u0627\u06cc\u0646\u062c\u0627 \u06cc\u06a9 \u0645\u0637\u0628 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc \u0627\u0633\u062a\u061f"
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Specialist Plak Sefr; LiteCast branch not applicable."
        ],
        "id": "C.0",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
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
          "Locked predecessor plak-sefr/plak1-15.html from HEAD; verify unchanged before nav."
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Clone exact predecessor layout, seven verified WebP figure captions and image dimensions, source Markdown faithfully rendered; presentation_lint clean."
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
        "reason": "not LiteCast",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.6",
        "module": "03-litecast-and-page.md",
        "reason": "not LiteCast",
        "status": "skipped"
      },
      {
        "evidence": [
          "Live PILLARS practice-infrastructure / site-ownership; clear fit for website and its findability."
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Verified existing glossary and correct practice-infrastructure pillar capsules in template; no duplicates."
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Static landing index appended row after part 15, with part 16 label and exact title."
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Date 2026-12-24 in Article dates; title, descriptions, canonical .org and alternates checked."
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet predecessor passed prior to intentional navigation update, predecessor blob 126b1984a884a5fba826d0910d6295b06eb87a82."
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
        "reason": "not NoteCast",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.5-b",
        "module": "04-taxonomy-and-navigation.md",
        "reason": "not NoteCast",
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
          "Isolated scorer /tmp/plak16-pack/scorer-answer.json, exact spec and generated Step0 block; repaired without changes, 0 unverified quotes, 12/E COMMENTARY; des-text verified; stored plus/des-scores.json. No Fidelity because commentary."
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
      ".dentcast/pathway-exclusions.json",
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "index.html",
      "plak-sefr/index.html",
      "plak-sefr/plak1-15.html",
      "plak-sefr/plak1-16-01-card.webp",
      "plak-sefr/plak1-16-02-validator-start.webp",
      "plak-sefr/plak1-16-03-card-before.webp",
      "plak-sefr/plak1-16-04-card-after.webp",
      "plak-sefr/plak1-16-05-about-before.webp",
      "plak-sefr/plak1-16-06-about-warning.webp",
      "plak-sefr/plak1-16-07-about-after.webp",
      "plak-sefr/plak1-16.html",
      "plus/des-scores.json",
      "plus/faq-corpus.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/pathway-exclusions.json, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plak-sefr/index.html, plak-sefr/plak1-15.html, plak-sefr/plak1-16-01-card.webp, plak-sefr/plak1-16-02-validator-start.webp, plak-sefr/plak1-16-03-card-before.webp, plak-sefr/plak1-16-04-card-after.webp, plak-sefr/plak1-16-05-about-before.webp, plak-sefr/plak1-16-06-about-warning.webp, plak-sefr/plak1-16-07-about-after.webp, plak-sefr/plak1-16.html, plus/des-scores.json, plus/faq-corpus.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
