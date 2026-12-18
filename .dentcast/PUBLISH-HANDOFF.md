# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "dentcast-plus/video-18"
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
    "category": "dentcast_plus",
    "content_id": "dentcast-plus/video-18",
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
          "answer": "\u0647\u0631 \u0633\u0647 \u062a\u0627\u06cc\u06cc\u062f",
          "kind": "exam_questions_m2",
          "questions": [
            "\u062f\u0631 \u062f\u0646\u0686\u0631 \u06a9\u0627\u0645\u0644 \u0628\u0627\u0644\u0627\u060c \u062a\u0631\u0627\u0634 \u0646\u0627\u062d\u06cc\u0647\u0654 \u067e\u0633\u062a \u062f\u0645 (Post Dam) \u0631\u0648\u06cc \u06a9\u0633\u062a \u062f\u0631 \u06a9\u062c\u0627 \u0627\u0646\u062c\u0627\u0645 \u0645\u06cc\u200c\u0634\u0648\u062f\u061f",
            "\u0627\u06af\u0631 \u062a\u0631\u0627\u0634 \u067e\u0648\u0633\u062a\u0631\u06cc\u0648\u0631 \u067e\u0627\u0644\u0627\u062a\u0627\u0644 \u0633\u06cc\u0644 \u0631\u0648\u06cc \u06a9\u0633\u062a \u062f\u0631 \u0646\u0627\u062d\u06cc\u0647\u0654 \u06a9\u0627\u0645 \u0633\u062e\u062a \u0627\u0646\u062c\u0627\u0645 \u0634\u0648\u062f\u060c \u0686\u0647 \u0627\u062a\u0641\u0627\u0642\u06cc \u0645\u06cc\u200c\u0627\u0641\u062a\u062f\u061f",
            "\u0628\u0631\u062c\u0633\u062a\u06af\u06cc \u067e\u0633\u062a \u062f\u0645 \u062f\u0631 \u0644\u0628\u0647\u0654 \u062e\u0644\u0641\u06cc \u062f\u0646\u0686\u0631 \u06a9\u0627\u0645\u0644 \u0628\u0627\u0644\u0627 \u0628\u0631\u0627\u06cc \u062c\u0628\u0631\u0627\u0646 \u0686\u0647 \u0686\u06cc\u0632\u06cc \u0633\u0627\u062e\u062a\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f\u061f"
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
          "readpack dentcast_plus/no paper/no challenge/commentary/isolated-call yes; pack.txt read top to bottom; manifest scratch v18/pack.json"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text (agent caption) + video media (Arvan+YouTube), no attached paper: normal publish only"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed once: 699 entries, 17 dentcast_plus, latest video-17 keyset type/video/title/caption/hashtags/keywords/page_url/pillar; template dentcast-plus/video-17.html; live PILLARS read"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dentcast_plus: founder asked to add the video to the site videos section (dentcast-plus/)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "series video-1..17 contiguous; next video-18"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text of record = title+caption proposed by agent in chat and accepted by founder (standing acceptance); bound by digest"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5 pass: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (no AI tells found)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: Arvan VOD player 2G0yV2yNzQ (founder pasted URL) + YouTube jaEbHBGmcQ0 (founder link); thumbnail/HLS from Arvan panel screenshot"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no paper attached"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 1 COMMENTARY: page cites no DOI/PubMed/references; text is DentCast's own educational explanation"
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
          "M2 sent with 3 MCQs; founder: \u00ab\u0647\u0631 \u0633\u0647 \u062a\u0627\u06cc\u06cc\u062f\u00bb (all three approved verbatim). Pulse: agent title-only line. No M1 open facts."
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
        "reason": "not LiteCast: step 0 applies only to LiteCast (module 03)",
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
          "template dentcast-plus/video-17.html (previous dentcast_plus page); checked unchanged with git diff --quiet at C.4"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cloned video-17 \u2192 video-18; swapped title/caption surfaces, URLs, Arvan 2G0yV2yNzQ media + YouTube jaEbHBGmcQ0, dates; body = text of record (5 <p>, opening paragraph first); presentation: one dc-key frame; lang-btn \u2192 dc-lang-toggle:off; presentation_lint clean"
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
          "pillar.primary=removable-pros (clear fit: complete denture posterior palatal seal), subtopic=complete-dentures (clear)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "kawsh-bishtar capsules: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 /glossary/ + \u0641\u0647\u0631\u0633\u062a \u0645\u0648\u0636\u0648\u0639\u06cc /pillar/removable-pros/; video-17's three semantic links removed from the clone (4.9 refills)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dentcast-plus/index.html hand-maintained: video-18 card inserted on top with siblings' markup (read_raw/write_raw, CRLF kept, numstat 10/0)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates: uploadDate/datePublished/dateModified 2026-12-18; no visible body date in template"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- dentcast-plus/video-17.html: success"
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
          "COMMENTARY: des_commentary_block.py \u2192 claude -p (opus, model claude-opus-5-5, tools none, empty dir) system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964\u2026; des_repair usable, 0 repairs, 0 unverified; des_score 12 band E; --des-text ok; interpretation_fa sentence 3 removed (unsupported evaluative claim); no fidelity (basket 1); stored plus/des-scores.json 56 lines"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      }
    ],
    "target_paths": [
      "dentcast-plus/index.html",
      "dentcast-plus/video-18.html",
      "plus/des-scores.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-plus/index.html, dentcast-plus/video-18.html, plus/des-scores.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
