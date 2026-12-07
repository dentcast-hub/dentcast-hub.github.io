# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-69"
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
    "content_id": "chairside/chairside-69",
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
          "decision": "founder rejected first draft (q1 duplicate, q2 off-target); approved one revised question verbatim: stem \u00ab\u062f\u0631 \u0628\u06cc\u0645\u0627\u0631\u06cc \u06a9\u0647 \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646 \u0628\u06cc\u200c\u062f\u0646\u062f\u0627\u0646 \u062f\u0627\u0631\u062f \u0648 \u0641\u06a9 \u0628\u0627\u0644\u0627\u06cc \u0627\u0648 \u0628\u0627 \u067e\u0631\u0648\u062a\u0632 \u062b\u0627\u0628\u062a \u0628\u0627\u0632\u0633\u0627\u0632\u06cc \u0634\u062f\u0647\u060c \u062f\u0646\u0686\u0631 \u0645\u0639\u0645\u0648\u0644\u06cc \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646 \u0628\u062f\u0648\u0646 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0627\u0632 \u0646\u0638\u0631 \u067e\u0627\u06cc\u062f\u0627\u0631\u06cc \u0648 \u062a\u062d\u0645\u0644 \u0646\u06cc\u0631\u0648 \u0686\u0647 \u0648\u0636\u0639\u06cc\u062a\u06cc \u062f\u0627\u0631\u062f\u061f\u00bb, key index 2",
          "evidence": [
            "founder chat reply: \u062a\u0627\u06cc\u06cc\u062f\u060c \u0645\u0646\u062a\u0634\u0631 \u06a9\u0646"
          ],
          "kind": "m2_exam_questions"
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
          "readpack chairside/no-paper/no-challenge/commentary/isolated: pack.txt read once in full (1803 lines)"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (artifact doc 4pgEkesictsUGcDJYPstDH), paper no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed; latest chairside entry chairside-68 (keys type,id,title,caption,hashtags,keywords,page_url,pillar); next number 69; PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type chairside (visit series \u0648\u06cc\u0632\u06cc\u062a; previous visit chairside-68)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "number 69 = max chairside 68 + 1"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text: founder artifact doc 4pgEkesictsUGcDJYPstDH rev 2, title fixed by founder"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (no AI tells found)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: one image, founder panoramic photo cropped (timestamp + imaging-center name removed) -> chairside/cs69-1.webp 1200x911"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file attached; step 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8 basket 1 COMMENTARY: page carries no DOI/PubMed id/references; studies mentioned in prose without identifier (meta-14 precedent); author own clinical reasoning"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (visit write-up, not a challenge)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q5 Pulse: agent title-only line (standing acceptance); Q6 M2: 1 exam question approved by founder (revised), written at 5.6"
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
        "reason": "not LiteCast; module 03 step 0 applies only to LiteCast",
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
          "template lock: chairside/chairside-68.html (latest chairside page), checked with git diff --quiet"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/chairside-69.html cloned from chairside-68 with patch script (count asserts); body = founder text of record + image cs69-1.webp; presentation layer: 5 numbered author headings, 2 key-sentence frames, 1 tip box; toggle marker in place; presentation_lint clean"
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
          "pillar removable-pros / subtopic implant-overdentures: page decides implant number under a mandibular overdenture opposing a fixed maxilla (clear single fit; treatment-planning/replacing-missing-teeth considered, less specific)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631 capsules: /glossary/ + /pillar/removable-pros/ (2 of 5)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f6\u06f9 \u2014 \u2026\u00bb added on top (1 line diff)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates: datePublished/dateModified/lastReviewed and visible trustline = 2026-12-07 (today)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "integrity: git diff --quiet chairside/chairside-68.html passes"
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
          "DES COMMENTARY: block by des_commentary_block.py; isolated claude -p, empty dir, --tools \"\", model claude-opus-5-5, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9; des_repair: 1 repair (item-4 note dropped), 0 unverified; score 19 band E; verify_publish --des-text ok; Part 3(6) 4 sentences checked, all supported; fidelity [null] (basket 1)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      }
    ],
    "target_paths": [
      "chairside/chairside-69.html",
      "chairside/cs69-1.webp",
      "chairside/index.html",
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "index.html",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-69.html, chairside/cs69-1.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
