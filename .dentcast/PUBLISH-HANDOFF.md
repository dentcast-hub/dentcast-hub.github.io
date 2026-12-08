# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-71"
- Status: in_progress
- Next canonical step: "C.8"
- Blocker: null

The structured record preserves semantic decisions, approvals, scientific results, step outcomes and external actions.
Git facts are reconstructed from Git and are not duplicated in this handoff.

<!-- dentcast-publish-state-v1 -->
```json
{
  "publication": {
    "blocker": null,
    "category": "chairside",
    "content_id": "chairside/chairside-71",
    "context": {
      "approvals": [
        {
          "decision": "\u0648\u0642\u062a\u06cc \u0628\u06cc\u0645\u0627\u0631 \u0641\u0642\u0637 \u0628\u0627 \u06af\u0648\u06cc\u0634 \u062e\u0648\u062f\u0634 \u0631\u0627\u062d\u062a \u0635\u062d\u0628\u062a \u0646\u0645\u06cc\u200c\u06a9\u0646\u062f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0627 \u067e\u0631\u0648\u062a\u0632 \u062b\u0627\u0628\u062a \u0645\u062a\u06a9\u06cc \u0628\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062f\u0631 \u0641\u06a9 \u0628\u0627\u0644\u0627 \u0645\u06cc\u200c\u06af\u0641\u062a \u0628\u0647 \u0641\u0627\u0631\u0633\u06cc \u062a\u0642\u0631\u06cc\u0628\u0627\u064b \u0631\u0627\u062d\u062a \u0635\u062d\u0628\u062a \u0645\u06cc\u200c\u06a9\u0646\u062f\u060c \u0627\u0645\u0627 \u0648\u0642\u062a\u06cc \u0628\u0647 \u06af\u0648\u06cc\u0634 \u0644\u0631\u06cc \u0635\u062d\u0628\u062a \u0645\u06cc\u200c\u06a9\u0646\u062f \u0628\u06cc\u0634\u062a\u0631 \u0627\u0630\u06cc\u062a \u0645\u06cc\u200c\u0634\u0648\u062f. \u067e\u0631\u0648\u062a\u0632 \u0645\u0648\u0642\u062a \u0686\u0637\u0648\u0631 \u062c\u0647\u062a \u0627\u0635\u0644\u0627\u062d \u067e\u0631\u0648\u062a\u0632 \u0646\u0647\u0627\u06cc\u06cc \u0631\u0627 \u0646\u0634\u0627\u0646 \u062f\u0627\u062f\u061f",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "caption",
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
          "answer": "\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644",
          "evidence": [
            "founder message in chat: \u00ab\u0633\u0648\u0627\u0644 \u0647\u0645 \u0646\u062f\u0627\u0631\u0647\u00bb"
          ],
          "kind": "exam_questions_m2"
        },
        {
          "evidence": [
            "first paragraph of chairside/chairside-71.html"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "the founder's own first paragraph (intake text)"
        },
        {
          "english": {
            "evidence": [
              "no English page (Hard Rule 12)"
            ],
            "path": null,
            "status": "exempt"
          },
          "evidence": [
            "built by `close` from the ledger evidence of the steps through C.5.6-b"
          ],
          "kind": "second_cut_editorial_lock_v1",
          "scopes": [
            {
              "evidence": [
                "C.4.13: DES COMMENTARY via des_commentary_block.py; isolated claude -p, empty dir, --tools \"\", system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964...a94e2e9, model reported claude-opus-5-5; des_repair: no repairs, 0 unverified; score 15 band E provisional false; Part 3(6): interpretation_fa + checklist note \u00ab\u0627\u062f\u0628\u06cc\u0627\u062a\u00bb\u2192\u00ab\u0645\u0646\u0627\u0628\u0639 \u0639\u0644\u0645\u06cc\u00bb; des_record_guard ok; stored plus/des-scores.json chairside/chairside-71 (fidelity [null], basket 1)"
              ],
              "scope": "scientific",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.14 skipped: ordinary post, not a Challenge (Question 4.9)"
              ],
              "scope": "challenge",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "C.2.4: pillar implantology / subtopic restoration-design: palatal contour of implant-supported fixed prosthesis and its phonetic effect; competitor fixed-pros (no implant-prosthesis subtopic fits)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: glossary-room listed 45 terms with room; analyzed: no term about phonetics/palatal contour/provisionals; dental-implant, implant-supported-crown, emergence-profile reviewed: borderline/unrelated (no free room for dental-implant) -> 0 back-links",
                "C.4.8: 4.8: applied \u00ab\u067e\u0631\u0648\u062a\u0632 \u0645\u0648\u0642\u062a\u00bb (first occurrence, p \u2206\u06f3) -> /insight/insight-2.html (provisionals as reference for definitive restoration). Skipped borderline: \u00ab\u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u00bb -> glossary/dental-implant (generic mention); chairside-61 (speech complaint but non-dental cause)",
                "C.4.9: 4.9: section 2/5 before, added insight-2 \u00ab\u0645\u0648\u0642\u062a\u06cc\u200c\u0647\u0627 \u0628\u0647\u200c\u0639\u0646\u0648\u0627\u0646 \u0645\u0631\u062c\u0639 \u0628\u0627\u0632\u0633\u0627\u0632\u06cc \u0646\u0647\u0627\u06cc\u06cc\u00bb -> 3/5. Skipped borderline: chairside-61 (speech complaint, different mechanism), sharehub/share-21 (neutral zone; no phonetics content), insight-51 (full-arch digital VD)"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: questions: \u00ab\u0628\u06cc\u0645\u0627\u0631 \u0628\u0627 \u067e\u0631\u0648\u062a\u0632 \u062b\u0627\u0628\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0641\u06a9 \u0628\u0627\u0644\u0627 \u0633 \u0631\u0648 \u0628\u062f \u0645\u06cc\u06af\u0647\u00bb\u060c \u00ab\u0645\u0634\u06a9\u0644 \u0641\u0648\u0646\u062a\u06cc\u06a9 \u0628\u0639\u062f \u0627\u0632 \u067e\u0631\u0648\u062a\u0632 \u0641\u0648\u0644 \u0622\u0631\u0686\u00bb\u060c \u00ab\u06a9\u0627\u0646\u062a\u0648\u0631 \u067e\u0627\u0644\u0627\u062a\u0627\u0644 \u0642\u062f\u0627\u0645\u06cc \u0648 \u062a\u0644\u0641\u0638\u00bb\u060c \u00ab\u0627\u0632 \u0645\u0648\u0642\u062a \u0628\u0631\u0627\u06cc \u0627\u0635\u0644\u0627\u062d \u067e\u0631\u0648\u062a\u0632 \u0646\u0647\u0627\u06cc\u06cc \u0627\u0633\u062a\u0641\u0627\u062f\u0647 \u06a9\u0646\u0645\u061f\u00bb. tags reused (no mint): #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc (series), #\u0641\u0648\u0646\u062a\u06cc\u06a9 (resolves: \u00ab\u0633\u00bb \u0631\u0627 \u0645\u062d\u062a\u0645\u0644\u200c\u062a\u0631 \u062f\u0627\u0646\u0633\u062a\u0645...\u0633\u0637\u062d \u067e\u0627\u0644\u0627\u062a\u0627\u0644), #\u0645\u0648\u0642\u062a\u06cc_\u0628\u0647\u200c\u0639\u0646\u0648\u0627\u0646_\u0645\u0631\u062c\u0639 (decision: \u0645\u06cc\u200c\u062a\u0648\u0627\u0646 \u0627\u0632 \u0647\u0645\u0627\u0646 \u067e\u0631\u0648\u062a\u0632 \u0628\u0647\u200c\u0639\u0646\u0648\u0627\u0646 \u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u0627\u0635\u0644\u0627\u062d \u067e\u0631\u0648\u062a\u0632 \u0646\u0647\u0627\u06cc\u06cc \u0627\u0633\u062a\u0641\u0627\u062f\u0647 \u06a9\u0631\u062f), #\u0631\u0648\u06a9\u0634_\u0645\u0648\u0642\u062a (same), #\u0627\u06cc\u0645\u067e\u0644\u0646\u062a_\u0641\u0648\u0644_\u0622\u0631\u0686 (\u067e\u0631\u0648\u062a\u0632 \u062b\u0627\u0628\u062a \u0645\u062a\u06a9\u06cc \u0628\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062f\u0631 \u06a9\u0644 \u0641\u06a9 \u0628\u0627\u0644\u0627 ... \u0642\u0631\u0627\u0631 \u0634\u062f \u0633\u0637\u062d \u067e\u0627\u0644\u0627\u062a\u0627\u0644 ... \u0645\u0642\u0639\u0631\u062a\u0631 \u0634\u0648\u062f), #\u0634\u06a9\u0627\u06cc\u062a_\u0627\u0635\u0644\u06cc (\u0646\u0628\u0627\u06cc\u062f \u0634\u06a9\u0627\u06cc\u062a\u200c\u0647\u0627\u06cc \u063a\u06cc\u0631\u0645\u0639\u0645\u0648\u0644 \u0628\u06cc\u0645\u0627\u0631 \u0631\u0627 \u0646\u0627\u062f\u06cc\u062f\u0647 \u0628\u06af\u06cc\u0631\u06cc\u0645), #\u067e\u0631\u0648\u062a\u0632_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a (umbrella). --reach REACHABLE (#\u0641\u0648\u0646\u062a\u06cc\u06a9 2/2, #\u0645\u0648\u0642\u062a\u06cc_\u0628\u0647\u200c\u0639\u0646\u0648\u0627\u0646_\u0645\u0631\u062c\u0639 3/3, #\u0634\u06a9\u0627\u06cc\u062a_\u0627\u0635\u0644\u06cc 4/4). Template has no chip row."
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry chairside-71 appended at array end, keys identical to chairside-70; hashtag_ref --sync (counts/order) + --check OK; build_cabinet_papers --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: 5.6: pathway_place gave ASK only (top implant-prosthetic 84, fixed-pros 81); semantic decision: implant-prosthetic is the clear home (design of implant-supported full-arch fixed prosthesis) -> inserted after insight/insight-60, not milestone. fixed-pros, treatment-planning: borderline, not placed. 4.12-\u0628: no rows written, founder \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb (M2).",
                "C.5.6-b: 5.6-\u0628: candidate bundles continuing implant-prosthetic: rejected at GATE 1 (chairside folder)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-71.html"
              ],
              "scope": "pulse",
              "status": "resolved"
            },
            {
              "evidence": [
                "no English page (Hard Rule 12)"
              ],
              "scope": "english",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "pending_questions empty; founder answers recorded as decisions"
              ],
              "scope": "author_approvals",
              "status": "resolved"
            }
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
          "pack.txt read once top to bottom; manifest scratch/pack.json"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder artifact doc), paper file no -> normal publish, no paper branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed: chairside latest chairside-70, keys type,id,title,caption,hashtags,keywords,page_url,pillar; PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type chairside (founder: \u0686\u06cc\u0631\u0633\u0627\u06cc\u062f; visit write-up)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number chairside-71 (max existing 70)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text: founder artifact doc KhFX5aYMojNCjzFjTdm5UT, private input sha256 d3a6a930...c815b9 (not in repo)"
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
          "image: founder attached smile photo -> chairside/cs71-1.webp (1200x772, EXIF stripped); no audio/video"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file; step 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8 basket 1 COMMENTARY: founder own case reasoning, no retrievable identifier cited"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (not a challenge)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Pulse draft (agent, title-only): \u06cc\u06a9 \u0648\u06cc\u0632\u06cc\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab<a href=/chairside/chairside-71.html>\u0648\u0642\u062a\u06cc \u0628\u06cc\u0645\u0627\u0631 \u0641\u0642\u0637 \u0628\u0627 \u06af\u0648\u06cc\u0634 \u062e\u0648\u062f\u0634 \u0631\u0627\u062d\u062a \u0635\u062d\u0628\u062a \u0646\u0645\u06cc\u200c\u06a9\u0646\u062f</a>\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f. M2: founder said \u00ab\u0633\u0648\u0627\u0644 \u0647\u0645 \u0646\u062f\u0627\u0631\u0647\u00bb -> \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644 (no draft sent). No M1 facts."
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
          "template chairside/chairside-70.html (previous same-category page); git diff --quiet checked at C.4"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/chairside-71.html cloned from chairside-70 + patch (count-asserted); body = text of record; figure cs71-1.webp; toggle marker kept; presentation_lint clean (3 \u2206 headings, author heading numbered \u06f4, one tip box, one dc-key)"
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
          "pillar implantology / subtopic restoration-design: palatal contour of implant-supported fixed prosthesis and its phonetic effect; competitor fixed-pros (no implant-prosthesis subtopic fits)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/implantology/ capsules (clone residue links of chairside-70 removed from new page)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f7\u06f1 \u2014 \u2026\u00bb added on top (git diff 1 line)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates: datePublished/dateModified/lastReviewed/trustline all 2026-12-08; grep 2026-12-07 = 0"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-70.html passed"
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
          "DES COMMENTARY via des_commentary_block.py; isolated claude -p, empty dir, --tools \"\", system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964...a94e2e9, model reported claude-opus-5-5; des_repair: no repairs, 0 unverified; score 15 band E provisional false; Part 3(6): interpretation_fa + checklist note \u00ab\u0627\u062f\u0628\u06cc\u0627\u062a\u00bb\u2192\u00ab\u0645\u0646\u0627\u0628\u0639 \u0639\u0644\u0645\u06cc\u00bb; des_record_guard ok; stored plus/des-scores.json chairside/chairside-71 (fidelity [null], basket 1)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: glossary-room listed 45 terms with room; analyzed: no term about phonetics/palatal contour/provisionals; dental-implant, implant-supported-crown, emergence-profile reviewed: borderline/unrelated (no free room for dental-implant) -> 0 back-links"
        ],
        "id": "C.4.7",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.4.7-b",
        "module": "05-semantic-linking.md",
        "reason": "glossary-publish-only back-link step",
        "status": "skipped"
      },
      {
        "evidence": [
          "4.8: applied \u00ab\u067e\u0631\u0648\u062a\u0632 \u0645\u0648\u0642\u062a\u00bb (first occurrence, p \u2206\u06f3) -> /insight/insight-2.html (provisionals as reference for definitive restoration). Skipped borderline: \u00ab\u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u00bb -> glossary/dental-implant (generic mention); chairside-61 (speech complaint but non-dental cause)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: section 2/5 before, added insight-2 \u00ab\u0645\u0648\u0642\u062a\u06cc\u200c\u0647\u0627 \u0628\u0647\u200c\u0639\u0646\u0648\u0627\u0646 \u0645\u0631\u062c\u0639 \u0628\u0627\u0632\u0633\u0627\u0632\u06cc \u0646\u0647\u0627\u06cc\u06cc\u00bb -> 3/5. Skipped borderline: chairside-61 (speech complaint, different mechanism), sharehub/share-21 (neutral zone; no phonetics content), insight-51 (full-arch digital VD)"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: 3 DefinedTerms c1..c3 in plus/faq-corpus.json (all source faq: idx 0,2,1), rewritten as concept cards, not near-copies"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 4 questions, standalone (case conditions embedded, no deixis); binary: Q2 (\u0628\u0644\u0647) and Q4 (\u062e\u06cc\u0631) -> 2 scored; Q1,Q3 open. 4.12-\u0628: written at 5.6 (founder: \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644)"
        ],
        "id": "C.4.12",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.4.14",
        "module": "09-challenge.md",
        "reason": "ordinary post, not a Challenge (Question 4.9)",
        "status": "skipped"
      },
      {
        "evidence": [
          "questions: \u00ab\u0628\u06cc\u0645\u0627\u0631 \u0628\u0627 \u067e\u0631\u0648\u062a\u0632 \u062b\u0627\u0628\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0641\u06a9 \u0628\u0627\u0644\u0627 \u0633 \u0631\u0648 \u0628\u062f \u0645\u06cc\u06af\u0647\u00bb\u060c \u00ab\u0645\u0634\u06a9\u0644 \u0641\u0648\u0646\u062a\u06cc\u06a9 \u0628\u0639\u062f \u0627\u0632 \u067e\u0631\u0648\u062a\u0632 \u0641\u0648\u0644 \u0622\u0631\u0686\u00bb\u060c \u00ab\u06a9\u0627\u0646\u062a\u0648\u0631 \u067e\u0627\u0644\u0627\u062a\u0627\u0644 \u0642\u062f\u0627\u0645\u06cc \u0648 \u062a\u0644\u0641\u0638\u00bb\u060c \u00ab\u0627\u0632 \u0645\u0648\u0642\u062a \u0628\u0631\u0627\u06cc \u0627\u0635\u0644\u0627\u062d \u067e\u0631\u0648\u062a\u0632 \u0646\u0647\u0627\u06cc\u06cc \u0627\u0633\u062a\u0641\u0627\u062f\u0647 \u06a9\u0646\u0645\u061f\u00bb. tags reused (no mint): #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc (series), #\u0641\u0648\u0646\u062a\u06cc\u06a9 (resolves: \u00ab\u0633\u00bb \u0631\u0627 \u0645\u062d\u062a\u0645\u0644\u200c\u062a\u0631 \u062f\u0627\u0646\u0633\u062a\u0645...\u0633\u0637\u062d \u067e\u0627\u0644\u0627\u062a\u0627\u0644), #\u0645\u0648\u0642\u062a\u06cc_\u0628\u0647\u200c\u0639\u0646\u0648\u0627\u0646_\u0645\u0631\u062c\u0639 (decision: \u0645\u06cc\u200c\u062a\u0648\u0627\u0646 \u0627\u0632 \u0647\u0645\u0627\u0646 \u067e\u0631\u0648\u062a\u0632 \u0628\u0647\u200c\u0639\u0646\u0648\u0627\u0646 \u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u0627\u0635\u0644\u0627\u062d \u067e\u0631\u0648\u062a\u0632 \u0646\u0647\u0627\u06cc\u06cc \u0627\u0633\u062a\u0641\u0627\u062f\u0647 \u06a9\u0631\u062f), #\u0631\u0648\u06a9\u0634_\u0645\u0648\u0642\u062a (same), #\u0627\u06cc\u0645\u067e\u0644\u0646\u062a_\u0641\u0648\u0644_\u0622\u0631\u0686 (\u067e\u0631\u0648\u062a\u0632 \u062b\u0627\u0628\u062a \u0645\u062a\u06a9\u06cc \u0628\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062f\u0631 \u06a9\u0644 \u0641\u06a9 \u0628\u0627\u0644\u0627 ... \u0642\u0631\u0627\u0631 \u0634\u062f \u0633\u0637\u062d \u067e\u0627\u0644\u0627\u062a\u0627\u0644 ... \u0645\u0642\u0639\u0631\u062a\u0631 \u0634\u0648\u062f), #\u0634\u06a9\u0627\u06cc\u062a_\u0627\u0635\u0644\u06cc (\u0646\u0628\u0627\u06cc\u062f \u0634\u06a9\u0627\u06cc\u062a\u200c\u0647\u0627\u06cc \u063a\u06cc\u0631\u0645\u0639\u0645\u0648\u0644 \u0628\u06cc\u0645\u0627\u0631 \u0631\u0627 \u0646\u0627\u062f\u06cc\u062f\u0647 \u0628\u06af\u06cc\u0631\u06cc\u0645), #\u067e\u0631\u0648\u062a\u0632_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a (umbrella). --reach REACHABLE (#\u0641\u0648\u0646\u062a\u06cc\u06a9 2/2, #\u0645\u0648\u0642\u062a\u06cc_\u0628\u0647\u200c\u0639\u0646\u0648\u0627\u0646_\u0645\u0631\u062c\u0639 3/3, #\u0634\u06a9\u0627\u06cc\u062a_\u0627\u0635\u0644\u06cc 4/4). Template has no chip row."
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry chairside-71 appended at array end, keys identical to chairside-70; hashtag_ref --sync (counts/order) + --check OK; build_cabinet_papers --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar implantology/restoration-design exists in live PILLARS; capsule /pillar/implantology/ matches; no new subtopic"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6: pathway_place gave ASK only (top implant-prosthetic 84, fixed-pros 81); semantic decision: implant-prosthetic is the clear home (design of implant-supported full-arch fixed prosthesis) -> inserted after insight/insight-60, not milestone. fixed-pros, treatment-planning: borderline, not placed. 4.12-\u0628: no rows written, founder \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb (M2)."
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6-\u0628: candidate bundles continuing implant-prosthetic: rejected at GATE 1 (chairside folder)"
        ],
        "id": "C.5.6-b",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "C.6: Pulse line and the ten-scope lock (built by close)"
        ],
        "id": "C.6",
        "module": "11-build-and-version.md",
        "reason": null,
        "status": "completed"
      }
    ],
    "target_paths": [
      "chairside/chairside-71.html",
      "chairside/cs71-1.webp",
      "chairside/index.html",
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "index.html",
      "plus/des-scores.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-71.html, chairside/cs71-1.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
