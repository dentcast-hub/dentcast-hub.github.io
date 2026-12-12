# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-72"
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
    "content_id": "sharehub/share-72",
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
            "founder reply relayed by coordinator: \u00ab\u0622\u0631\u0647 \u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647\u060c \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644 \u0648 \u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631\u00bb"
          ],
          "kind": "founder_m2_exam_questions",
          "scope": "sharehub/share-72 exam questions (module 07 4.12-\u0628)"
        },
        {
          "answer": "\u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631",
          "evidence": [
            "founder reply relayed by coordinator: \u00ab\u0622\u0631\u0647 \u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647\u060c \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644 \u0648 \u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631\u00bb"
          ],
          "kind": "founder_standing_answer",
          "scope": "C.5.6 pathway placement for sharehub/share-72"
        },
        {
          "evidence": [
            "founder: \u00ab\u0686\u06cc\u0632\u06cc \u0647\u0645 \u06a9\u0647 \u0628\u0647 \u0639\u0646\u0648\u0627\u0646 \u06a9\u067e\u0634\u0646 \u0645\u06cc\u200c\u0646\u0648\u06cc\u0633\u06cc \u0647\u0645\u06cc\u0634\u0647 \u062e\u06cc\u0644\u06cc \u0633\u0627\u062f\u0647 \u0648 \u0627\u0634\u0627\u0631\u0647 \u062f\u0627\u0634\u062a\u0647 \u0628\u0627\u0634\u0647 \u0628\u0647 \u06cc\u0647 \u0645\u0642\u0627\u0644\u0647 \u062c\u062f\u06cc\u062f \u0627\u0632 \u0645\u062b\u0644\u0627\u064b \u062c\u06cc \u067e\u06cc \u062f\u06cc ... \u06a9\u0644 \u062f\u0627\u0633\u062a\u0627\u0646 \u0631\u0648 \u0646\u06af\u0647\u00bb"
          ],
          "kind": "founder_caption_rule",
          "rule": "very simple pointer to a new JPD paper and its topic, no findings",
          "scope": "caption/description of JPD paper-abstract items"
        }
      ],
      "delivery": [],
      "inputs": [],
      "pending_questions": [
        {
          "answered": false,
          "message": "M3b",
          "question": "Fidelity ALTERED u11 (HEDGE_REMOVED) and u13 (POPULATION_OR_CONDITION_CHANGED) on sharehub/share-72: founder answer per sentence (\u0627\u0635\u0644\u0627\u062d \u06a9\u0646 / \u062e\u0648\u062f\u0645 \u0645\u06cc\u200c\u0646\u0648\u06cc\u0633\u0645 / \u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647)",
          "step": "C.6"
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
          "readpack pack.txt sha256 d84cd4d52f3552ad798f18d5acd05a4c14cb941e5d14e5e8a83b91763fe8b0f0 (sharehub, attached-paper no, challenge no, des-basket research, isolated-call yes, sources one), read once top to bottom"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder-approved body), paper file no (PubMed abstract PMID 43173061 only, no PDF) -> normal publish, no 4.10 branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed (684 entries); latest sharehub = id 71 keys [type,id,title,caption,author,source,hashtags,keywords,url,pillar]; template sharehub/share-71.html; next number 72; live PILLARS read from tools/build_pillar.py at origin/main ce869ad"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Type locked: sharehub (founder brief: Share Hub paper-abstract item)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Number: share-72 (max sharehub id 71 + 1; brain and sharehub/ dir agree)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Text: founder-approved, text-locked body + title supplied in the brief (private input, not in repo)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: scanned; no genuine AI tell (plain clinical prose). No rewrite applied; founder text is explicitly text-locked (Hard Rule 16). Text of record = founder text verbatim"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4 media: latest sharehub entry and template carry no media field (og:image is the site cover); none needed"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file attached (abstract via PubMed only); step 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: basket 2 RESEARCH, one determinate source DOI 10.1016/j.prosdent.2026.10.015 (PMID 43173061), source_text = PubMed abstract (ABSTRACT_ONLY); des_record_guard lookup found 0 records; not in cabinet"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc, not a \u0686\u0627\u0644\u0634 (founder brief)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q5 Pulse: agent title-only line, drafted at C.6 (standing acceptance). Q6 M2: founder answered \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb; pending cleared; no exam rows will be written"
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
        "reason": "not LiteCast (module 03 step 0 applies only to LiteCast)",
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
          "Template: sharehub/share-71.html (latest sharehub page); must stay byte-unchanged (git diff --quiet at C.4)"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Cloned sharehub/share-71.html -> sharehub/share-72.html with count-asserted patch: founder title (8 surfaces), caption (4), URLs, keywords, founder body verbatim (3 <p>, opens with prose), credit Sidhartha Tomar -> doi 10.1016/j.prosdent.2026.10.015, lang-btn -> <!-- dc-lang-toggle:off --> (lang-btn 0, marker 1), domain dentcast.org kept, GA/preconnect carried; presentation layer: none added (3-paragraph body, no heading/box needed); presentation_lint clean; template git diff --quiet OK"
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
          "Pillar implantology (clear single fit: implant placement accuracy), subtopic surgical-planning (guided/navigated/robotic placement; same as share-68 on CAIS). Standing acceptance"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "kavosh-bishtar section: capsules /glossary/ + /pillar/implantology/ (cloned section reset to the two capsules; template's three semantic links belonged to share-71)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "sharehub/index.html (hand-maintained): new top row built by quick_publish.paper_row_line('share-72.html','JPD','2026-12-11',title): unnumbered dc-paper-row, no credit, counter not advanced (founder decision for journal-abstract items, overrides module 04 numbered-row pattern). git diff numstat 1 0"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Dates: JSON-LD datePublished = dateModified = 2026-12-12 (today); no other visible/meta date in template"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- sharehub/share-71.html: exit 0"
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
          "DES: DOI 10.1016/j.prosdent.2026.10.015, source_text = PubMed abstract (MCP get_article_metadata; not in cabinet; des_record_guard lookup 0 records -> scored once), ABSTRACT_ONLY. SOURCE call: claude -p isolated empty dir, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964..., --tools '' --model opus (reported claude-opus-5-5). des_repair: usable, 0 repairs, 0 UNVERIFIED. Result 3.7 RESEARCH THERAPY 55 band C provisional. des_record_guard check ok; verify_publish --des-text ok; Part 3(6) one interpretation_fa sentence narrowed. FIDELITY: des_fidelity_units --build 14 units SOURCE; sweeper claude -p opus; optional judge claude -p opus (agreed on all 14); --vote 92 HIGH, ALTERED u11 (HEDGE_REMOVED), u13 (POPULATION_OR_CONDITION_CHANGED); --accept exit 0 (18 passed). Stored plus/des-scores.json[sharehub/share-72]. M3b pending"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      }
    ],
    "target_paths": [
      "plus/des-scores.json",
      "sharehub/index.html",
      "sharehub/share-72.html"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: plus/des-scores.json, sharehub/index.html, sharehub/share-72.html"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
