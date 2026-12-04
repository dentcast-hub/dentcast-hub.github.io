# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "metanotes/meta-26"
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
    "category": "meta",
    "content_id": "metanotes/meta-26",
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
          "evidence": [
            "founder chat message 2026-12-04: \u0647\u0631 \u0633\u0647 \u062a\u0627\u06cc\u06cc\u062f"
          ],
          "kind": "m2_exam_questions_v1",
          "scope": "three drafted MCQ questions for metanotes/meta-26, verbatim as shown in chat"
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
          "pack.txt read once (readpack meta/no/no/commentary, manifest sha in scratch)"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder artifact 1Wvd7pcqHVtnuzCMitfpB3 rev 2), no paper file -> normal publish, no paper branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed once; category meta, latest meta-25 key set [type,id,title,caption,hashtags,keywords,page_url,pillar]; PILLARS read live from main"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Type locked: meta (obvious: founder title \u00ab\u0627\u06cc\u062f\u0647\u0654 \u0628\u06cc\u0633\u062a\u200c\u0648\u0634\u0634\u0645\u00bb, metanotes series)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Number: meta-26 (max meta-25 + 1, no gap)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Text: founder artifact 1Wvd7pcqHVtnuzCMitfpB3 rev 2 (identical to article.txt in founder zip idea-26.zip)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5 de-AI pass: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (no rewrites)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Media: 3 images from founder zip (01-angles.jpg, 02-direction.jpg, 03-exocad.jpg) with founder captions; to be converted to webp metanotes/meta-26-{1,2,3}.webp"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file attached -> step 4.10 branch inactive (documented skip)"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: basket 1 COMMENTARY - founder's own clinical workflow, no DOI/PubMed id/references; source_text = page body"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (not a \u0686\u0627\u0644\u0634) - plain idea article"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q5 Pulse: agent title-only line (standing acceptance): <li><a href=/metanotes/meta-26.html>\u0627\u0646\u062a\u062e\u0627\u0628 \u0645\u0648\u0644\u062a\u06cc\u200c\u06cc\u0648\u0646\u06cc\u062a \u0627\u0628\u0627\u062a\u0645\u0646\u062a\u061b \u0632\u0627\u0648\u06cc\u0647 \u0648 \u0627\u0631\u062a\u0641\u0627\u0639 \u0631\u0627 \u0686\u0637\u0648\u0631 \u062a\u0639\u06cc\u06cc\u0646 \u06a9\u0646\u06cc\u0645\u061f</a></li>. Q6 M2: 3 MCQ drafted, --draft-check 0 errors 0 warnings, founder answer \u00ab\u0647\u0631 \u0633\u0647 \u062a\u0627\u06cc\u06cc\u062f\u00bb (all three approved verbatim)"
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
        "reason": "LiteCast branch: locked category is meta, not LiteCast (module 03 step 0)",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.1",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only; category meta",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.2",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only; category meta",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only; category meta",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only; category meta",
        "status": "skipped"
      },
      {
        "evidence": [
          "Template: metanotes/meta-25.html (latest meta page), must stay byte-unchanged (git diff --quiet at C.4)"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Page metanotes/meta-26.html cloned from meta-25 via patch script with count asserts: body = founder text (artifact rev 2 / article.txt) 15 blocks, 3 figures (meta-26-{1,2,3}.webp, founder captions), title/meta/JSON-LD/canonical swapped, lang-btn -> <!-- dc-lang-toggle:off -->, template semantic links dropped. Presentation (standing acceptance): one dc-key frame on \u00ab\u062f\u0631 \u0646\u0647\u0627\u06cc\u062a \u0628\u0647 \u0631\u0648\u0634 \u062f\u06cc\u06af\u0631\u06cc \u0631\u0633\u06cc\u062f\u0645\u2026\u00bb, one \u0646\u06a9\u062a\u0647\u200c\u06cc \u0628\u0627\u0644\u06cc\u0646\u06cc box on the \u00ab\u062f\u0648\u0645\u060c \u0627\u0646\u062a\u062e\u0627\u0628 \u0627\u0631\u062a\u0641\u0627\u0639 \u0644\u062b\u0647\u200c\u0627\u06cc\u2026\u00bb paragraph; presentation_lint clean. Lead = founder's own first paragraph. No chip row in template."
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
          "Pillar (standing acceptance, clear fit): primary=implantology, subtopic=prosthetic-components (\u00ab\u0627\u062c\u0632\u0627\u060c \u0627\u0628\u0627\u062a\u0645\u0646\u062a\u060c \u0627\u062a\u0635\u0627\u0644\u0627\u062a \u0648 \u067e\u06cc\u0686\u200c\u0647\u0627\u00bb) \u2014 the piece is about choosing multi-unit abutment angle/height/orientation. Competing: digital/digital-workflow (scan workflow is the method, not the subject) \u2014 not chosen."
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u00ab\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631\u00bb section: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 /glossary/ + \u0641\u0647\u0631\u0633\u062a \u0645\u0648\u0636\u0648\u0639\u06cc /pillar/implantology/ (canonical root); template's meta-25 semantic links removed from the clone"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "metanotes/index.html hand-maintained: appended <li> \u00ab\u0627\u06cc\u062f\u0647\u0654 \u0628\u06cc\u0633\u062a\u200c\u0648\u0634\u0634\u0645: \u2026\u00bb after meta-25 and ItemList ListItem position 26 (same method as queue_apply.metanote_itemlist); git diff +7 lines"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Dates: datePublished/dateModified/lastReviewed and visible trustline times = 2026-12-04 (today), inherited from clone and verified"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- metanotes/meta-25.html: clean (template unchanged)"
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
          "DES COMMENTARY: block tools/des_commentary_block.py (FULL_TEXT, section metanotes/); run: cd $(mktemp -d) && claude -p --system-prompt-file .dentcast/des-v3.7-knowledge.md (sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9) --tools '' --model opus --no-session-persistence; modelUsage claude-opus-5-5; des_repair: usable, 0 repairs, 0 unverified; verify_publish --des-text ok; Part 3(6) interpretation_fa sentences checked, no change. Score 15 band E. Checklist: reasoning 4, evidence-relation 0, scope 3, labeled 3 (section declaration metanotes/index.html, note present). Fidelity [null]: COMMENTARY, des_fidelity_units zero SOURCE units. Stored plus/des-scores.json key metanotes/meta-26 (json_append, +59 lines)."
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      }
    ],
    "target_paths": [
      "metanotes/index.html",
      "metanotes/meta-26-1.webp",
      "metanotes/meta-26-2.webp",
      "metanotes/meta-26-3.webp",
      "metanotes/meta-26.html",
      "plus/des-scores.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: metanotes/index.html, metanotes/meta-26-1.webp, metanotes/meta-26-2.webp, metanotes/meta-26-3.webp, metanotes/meta-26.html, plus/des-scores.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
