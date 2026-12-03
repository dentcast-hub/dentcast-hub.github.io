# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "insight/insight-123"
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
    "category": "clinical",
    "content_id": "insight/insight-123",
    "context": {
      "approvals": [
        {
          "decision": "\u0641\u0631\u06cc\u0645 \u0631\u0648\u06cc \u06a9\u0633\u062a \u062b\u0627\u0628\u062a \u0627\u0633\u062a\u060c \u0627\u0645\u0627 \u062f\u0631 \u062f\u0647\u0627\u0646 \u062d\u0631\u06a9\u062a \u0645\u06cc\u200c\u06a9\u0646\u062f\u061b \u0645\u0634\u06a9\u0644 \u0627\u0632 \u06a9\u062c\u0627\u0633\u062a\u061f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0641\u0631\u06cc\u0645 \u0631\u0648\u06cc \u06a9\u0633\u062a \u062b\u0627\u0628\u062a \u0627\u0633\u062a \u0627\u0645\u0627 \u062f\u0631 \u062f\u0647\u0627\u0646 \u062d\u0631\u06a9\u062a \u0628\u0627\u06a9\u0648\u0644\u06cc\u0646\u06af\u0648\u0627\u0644\u06cc \u062f\u0627\u0631\u062f\u061b \u06cc\u0639\u0646\u06cc \u06a9\u0633\u062a \u0646\u0645\u0627\u06cc\u0646\u062f\u0647\u200c\u06cc \u062f\u0647\u0627\u0646 \u0646\u06cc\u0633\u062a. \u0639\u0644\u062a \u06cc\u0627 \u062f\u0631 \u0645\u0633\u06cc\u0631 \u0642\u0627\u0644\u0628 \u062a\u0627 \u06a9\u0633\u062a \u0627\u0633\u062a \u06cc\u0627 \u062f\u0631 \u062c\u0627\u0628\u0647\u200c\u062c\u0627\u06cc\u06cc \u062f\u0646\u062f\u0627\u0646 \u067e\u0627\u06cc\u0647 \u0628\u0639\u062f \u0627\u0632 \u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc.",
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
          "inputs": [
            {
              "ref": "artifact:claude-doc/DEjjHKfeMYgx12eUWpBFkf",
              "sha256": "7efeae3b50a1efc3397e108f355b2a5dd319adcfed16510ec26474c0466af27a"
            }
          ],
          "kind": "input_binding"
        },
        {
          "answer": "\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644",
          "evidence": [
            "founder message in this session: \u00ab\u0633\u0648\u0627\u0644 \u0646\u0645\u06cc\u062e\u0648\u0627\u062f\u00bb"
          ],
          "kind": "m2_exam_questions"
        },
        {
          "evidence": [
            "first paragraph of insight/insight-123.html"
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
                "C.4.13: DES COMMENTARY v3.7: des_commentary_block.py -> claude -p isolated (empty dir, --tools \"\", system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c, model claude-opus-5-5) -> des_repair.py usable, 0 repairs, 0 unverified; score 15 band E; checklist 4/0/3/3 (item4 from insight/index.html declaration with note); verify_publish --des-text ok; Part 3(6) 3 interpretation sentences checked, supported; fidelity omitted (basket 1 COMMENTARY); stored plus/des-scores.json insight/insight-123 (+54 lines)"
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
                "C.2.4: pillar fixed-pros / subtopic impression: the piece is about whether the cast represents the mouth (impression-to-cast chain, die movement after impression); competing: fixed-pros/crowns-onlays (framework try-in) - impression chosen as the subject is the impression/cast chain"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room listed 45 terms with room; semantic review: no glossary term with room is the concept discussed (accuracy, intraoral-scanner at cap; temporary-cement-contamination borderline: dentin contamination, not cast/mouth discrepancy) -> 0 back-links, recorded",
                "C.4.8: 4.8: applied 1: \u00ab\u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc\u00bb (first non-heading technical use, impression error) -> /notecast/episode-20.html (\u0646\u06a9\u0627\u062a \u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc \u062f\u0631 \u067e\u0631\u0648\u062a\u0632 \u062b\u0627\u0628\u062a). Skipped borderline: \u00ab\u0648\u0627\u0634\u00bb -> insight-75 (here a fit-check wash, different sense), \u00ab\u0631\u0633\u062a\u0648\u0631\u06cc\u0634\u0646 \u0645\u0648\u0642\u062a\u00bb -> dentcast-plus/video-8 (mention, not the subject), \u00ab\u0633\u0645\u0627\u0646 \u0645\u0648\u0642\u062a\u00bb -> glossary temporary-cement-contamination (different concept)",
                "C.4.9: 4.9: 3 free slots filled: dentcast-plus/video-3 (\u0631\u0648\u06a9\u0634 \u0631\u0627\u06a9\u200c\u062f\u0627\u0631\u060c \u062a\u0631\u062a\u06cc\u0628 \u0628\u0631\u0631\u0633\u06cc\u060c \u06a9\u0627\u0646\u062a\u06a9\u062a), insight/insight-75 (\u06a9\u0634 \u0622\u0645\u062f\u0646 \u0642\u0627\u0644\u0628 -> \u0642\u0627\u0644\u0628 \u0634\u06a9\u0644 \u0648\u0627\u0642\u0639\u06cc \u0631\u0627 \u062b\u0628\u062a \u0646\u0645\u06cc\u200c\u06a9\u0646\u062f), chairside/chairside-48 (\u0627\u062e\u062a\u0644\u0627\u0641 \u06a9\u0633\u062a \u0648 \u062f\u0647\u0627\u0646). Skipped (no slot / weaker): notecast/episode-20 (already inline), insight/insight-52. related_cap 5/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0: questions: \u00ab\u0641\u0631\u06cc\u0645 \u0631\u0648 \u06a9\u0633\u062a \u0645\u06cc\u0634\u06cc\u0646\u0647 \u0648\u0644\u06cc \u062a\u0648 \u062f\u0647\u0646 \u0631\u0627\u06a9 \u062f\u0627\u0631\u0647 \u0686\u0631\u0627\u061f\u00bb, \u00ab\u0641\u0631\u06cc\u0645 \u062a\u0648 \u062f\u0647\u0646 \u062a\u06a9\u0648\u0646 \u0645\u06cc\u200c\u062e\u0648\u0631\u0647 \u0628\u0627\u06cc\u062f \u062f\u0648\u0628\u0627\u0631\u0647 \u0642\u0627\u0644\u0628 \u0628\u06af\u06cc\u0631\u0645\u061f\u00bb, \u00ab\u062f\u0646\u062f\u0627\u0646 \u067e\u0627\u06cc\u0647 \u0628\u0639\u062f \u0627\u0632 \u0642\u0627\u0644\u0628 \u062c\u0627\u0628\u062c\u0627 \u0634\u062f\u0647 \u0686\u06cc\u06a9\u0627\u0631 \u06a9\u0646\u0645\u061f\u00bb, \u00abtry-in \u0641\u0631\u06cc\u0645 \u0628\u0631\u06cc\u062c \u0631\u0627\u06a9 \u0628\u0627\u06a9\u0648\u0644\u06cc\u0646\u06af\u0648\u0627\u0644\u00bb. Reused canonical: #\u0646\u06a9\u062a\u0647_\u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc (series), #\u0631\u0627\u06a9_\u0631\u0648\u06a9\u0634 (1 page; resolving: \u00ab\u0627\u06cc\u0646 \u0627\u062e\u062a\u0644\u0627\u0641 \u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u062f \u062f\u0631 \u062f\u0648 \u0645\u0631\u062d\u0644\u0647 \u0627\u06cc\u062c\u0627\u062f \u0634\u062f\u0647 \u0628\u0627\u0634\u062f\u00bb), #\u062a\u0631\u0627\u06cc_\u0627\u06cc\u0646 (1; \u00ab\u0641\u0631\u06cc\u0645 \u062f\u0631 \u0645\u0631\u062d\u0644\u0647\u200c\u06cc \u0627\u0645\u062a\u062d\u0627\u0646 ... \u062f\u0627\u062e\u0644 \u062f\u0647\u0627\u0646 \u062f\u0631 \u062c\u0647\u062a \u0628\u0627\u06a9\u0648\u0644\u06cc\u0646\u06af\u0648\u0627\u0644\u06cc \u062d\u0631\u06a9\u062a \u0645\u06cc\u200c\u06a9\u0646\u062f\u00bb + analysis), #\u062e\u0637\u0627\u06cc_\u0642\u0627\u0644\u0628\u06af\u06cc\u0631\u06cc (6, decision tag; \u00ab\u0627\u06af\u0631 \u0645\u0634\u06a9\u0644 \u062f\u0631 \u0645\u0633\u06cc\u0631 \u0642\u0627\u0644\u0628 \u062a\u0627 \u06a9\u0633\u062a \u0628\u0627\u0634\u062f\u060c \u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc \u0645\u062c\u062f\u062f \u0622\u0646 \u0631\u0627 \u062d\u0644 \u0645\u06cc\u200c\u06a9\u0646\u062f\u00bb), #\u0642\u0627\u0644\u0628\u06af\u06cc\u0631\u06cc (14, umbrella; \u00ab\u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc \u0641\u0642\u0637 \u06cc\u06a9\u06cc \u0627\u0632 \u062d\u0644\u0642\u0647\u200c\u0647\u0627\u06cc \u0632\u0646\u062c\u06cc\u0631\u0647\u200c\u0627\u06cc \u0627\u0633\u062a...\u00bb). Dropped as mentions: #\u0631\u0648\u06a9\u0634_\u0645\u0648\u0642\u062a (definition = provisional as design reference), #\u0646\u0634\u0633\u062a_\u0631\u0648\u06a9\u0634. 0 minted. --reach: REACHABLE (#\u0631\u0627\u06a9_\u0631\u0648\u06a9\u0634 #2, #\u062a\u0631\u0627\u06cc_\u0627\u06cc\u0646 #2). Template has no chip row."
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: 5: brain entry clinical-123 appended at array end (665th), key set/order = clinical-122; hashtags = 5.0 list; 8 keywords from text; pillar fixed-pros/impression. hashtag_ref --sync (counts for 5 tags) + --check OK; build_cabinet_papers --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: 5.6: pathway_place: fixed-pros STRONG (score 129, core 11/4) -> inserted after insight/insight-75 (index 30); ASK not placed: implant-prosthetic (84), treatment-planning (31), occlusion, biomimetic, digital. coverage: 1.53 per item (baseline 1.38). 4.12-\u0628: founder \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb at intake -> no rows written in plus/exam-questions.json",
                "C.5.6-b: 5.6-\u0628: candidate bundle-crown-prep (continues fixed-pros) -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: insight/ folder)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /insight/insight-123.html"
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
          "readpack manifest 9c0952e634f83747; pack.txt read top to bottom"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder Claude Doc artifact), paper file no -> normal publish, no paper branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed (664 entries); locked type clinical, latest clinical-122 key set {type,id,title,caption,hashtags,keywords,page_url,pillar}; template insight/insight-122.html; live PILLARS read"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q1 type: founder said \u0627\u06cc\u0646\u0633\u0627\u06cc\u062a -> brain type clinical, folder insight/"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q2 number: max clinical id 122 -> clinical-123, insight/insight-123.html, no gap"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3 text: founder Claude Doc artifact DEjjHKfeMYgx12eUWpBFkf (private input, sha256 7efeae3b50a1efc3397e108f355b2a5dd319adcfed16510ec26474c0466af27a, not in repo)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5 de-AI scan: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (0 rewrites)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4 media: founder doc carries no image; no audio/video for insight; page ships without figure"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file attached -> step 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: basket 1 COMMENTARY - founder own clinical reasoning (Q&A), no DOI/PubMed/\u0645\u0646\u0627\u0628\u0639 on page"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (Clinical Insight Q&A, not a \u0686\u0627\u0644\u0634)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q5 Pulse: agent title-only line (standing acceptance). Q6/M2: founder answered \u00ab\u0633\u0648\u0627\u0644 \u0646\u0645\u06cc\u062e\u0648\u0627\u062f\u00bb = \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644; no M1 (no open fact)"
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
          "template insight/insight-122.html (previous clinical page); git diff --quiet passes"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cp insight-122 -> insight-123, patch with count asserts: title x7 surfaces, caption (agent, 163 chars), dates 2026-12-03, h1 \u0646\u06a9\u062a\u0647\u0654 \u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc \u06f1\u06f2\u06f3, keywords, og/jsonld image dentcast-cover.webp (no image supplied), body = founder text verbatim (17 blocks diffed against source), presentation: 1 dc-key frame + 1 unlabeled dc-box-tip under author heading \u0646\u06a9\u062a\u0647\u200c\u06cc \u0628\u0627\u0644\u06cc\u0646\u06cc; lang toggle marker present, 0 lang-btn; presentation_lint clean; JSON-LD valid"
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
          "pillar fixed-pros / subtopic impression: the piece is about whether the cast represents the mouth (impression-to-cast chain, die movement after impression); competing: fixed-pros/crowns-onlays (framework try-in) - impression chosen as the subject is the impression/cast chain"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/fixed-pros/ capsules (2/5)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "insight/index.html hand-maintained: one <li> added at top, sibling markup, unnumbered type"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "all date surfaces 2026-12-03 (datePublished=dateModified=lastReviewed, trustline); 0 stale 2026-11 dates"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- insight/insight-122.html: pass"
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
          "DES COMMENTARY v3.7: des_commentary_block.py -> claude -p isolated (empty dir, --tools \"\", system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c, model claude-opus-5-5) -> des_repair.py usable, 0 repairs, 0 unverified; score 15 band E; checklist 4/0/3/3 (item4 from insight/index.html declaration with note); verify_publish --des-text ok; Part 3(6) 3 interpretation sentences checked, supported; fidelity omitted (basket 1 COMMENTARY); stored plus/des-scores.json insight/insight-123 (+54 lines)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room listed 45 terms with room; semantic review: no glossary term with room is the concept discussed (accuracy, intraoral-scanner at cap; temporary-cement-contamination borderline: dentin contamination, not cast/mouth discrepancy) -> 0 back-links, recorded"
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
          "4.8: applied 1: \u00ab\u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc\u00bb (first non-heading technical use, impression error) -> /notecast/episode-20.html (\u0646\u06a9\u0627\u062a \u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc \u062f\u0631 \u067e\u0631\u0648\u062a\u0632 \u062b\u0627\u0628\u062a). Skipped borderline: \u00ab\u0648\u0627\u0634\u00bb -> insight-75 (here a fit-check wash, different sense), \u00ab\u0631\u0633\u062a\u0648\u0631\u06cc\u0634\u0646 \u0645\u0648\u0642\u062a\u00bb -> dentcast-plus/video-8 (mention, not the subject), \u00ab\u0633\u0645\u0627\u0646 \u0645\u0648\u0642\u062a\u00bb -> glossary temporary-cement-contamination (different concept)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 3 free slots filled: dentcast-plus/video-3 (\u0631\u0648\u06a9\u0634 \u0631\u0627\u06a9\u200c\u062f\u0627\u0631\u060c \u062a\u0631\u062a\u06cc\u0628 \u0628\u0631\u0631\u0633\u06cc\u060c \u06a9\u0627\u0646\u062a\u06a9\u062a), insight/insight-75 (\u06a9\u0634 \u0622\u0645\u062f\u0646 \u0642\u0627\u0644\u0628 -> \u0642\u0627\u0644\u0628 \u0634\u06a9\u0644 \u0648\u0627\u0642\u0639\u06cc \u0631\u0627 \u062b\u0628\u062a \u0646\u0645\u06cc\u200c\u06a9\u0646\u062f), chairside/chairside-48 (\u0627\u062e\u062a\u0644\u0627\u0641 \u06a9\u0633\u062a \u0648 \u062f\u0647\u0627\u0646). Skipped (no slot / weaker): notecast/episode-20 (already inline), insight/insight-52. related_cap 5/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: DefinedTermSet in plus/faq-corpus.json insight/insight-123: 4 authored terms #flashcards-c1..c4 (FAQ pairs are decision/yes-no shaped, so cards authored from body, not copied from answers)"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 6 questions, standalone (no deixis, case conditions embedded); 5 binary opening with \u0622\u06cc\u0627, answers open \u0628\u0644\u0647\u061b/\u062e\u06cc\u0631\u061b (3 \u062e\u06cc\u0631, 2 \u0628\u0644\u0647); 1 open (\u0645\u0648\u0627\u0646\u0639 \u0646\u0634\u0633\u062a\u0646 \u0641\u0631\u06cc\u0645) kept as reference. 4.12-\u0628: founder \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb at intake, nothing to write at 5.6"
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
          "5.0: questions: \u00ab\u0641\u0631\u06cc\u0645 \u0631\u0648 \u06a9\u0633\u062a \u0645\u06cc\u0634\u06cc\u0646\u0647 \u0648\u0644\u06cc \u062a\u0648 \u062f\u0647\u0646 \u0631\u0627\u06a9 \u062f\u0627\u0631\u0647 \u0686\u0631\u0627\u061f\u00bb, \u00ab\u0641\u0631\u06cc\u0645 \u062a\u0648 \u062f\u0647\u0646 \u062a\u06a9\u0648\u0646 \u0645\u06cc\u200c\u062e\u0648\u0631\u0647 \u0628\u0627\u06cc\u062f \u062f\u0648\u0628\u0627\u0631\u0647 \u0642\u0627\u0644\u0628 \u0628\u06af\u06cc\u0631\u0645\u061f\u00bb, \u00ab\u062f\u0646\u062f\u0627\u0646 \u067e\u0627\u06cc\u0647 \u0628\u0639\u062f \u0627\u0632 \u0642\u0627\u0644\u0628 \u062c\u0627\u0628\u062c\u0627 \u0634\u062f\u0647 \u0686\u06cc\u06a9\u0627\u0631 \u06a9\u0646\u0645\u061f\u00bb, \u00abtry-in \u0641\u0631\u06cc\u0645 \u0628\u0631\u06cc\u062c \u0631\u0627\u06a9 \u0628\u0627\u06a9\u0648\u0644\u06cc\u0646\u06af\u0648\u0627\u0644\u00bb. Reused canonical: #\u0646\u06a9\u062a\u0647_\u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc (series), #\u0631\u0627\u06a9_\u0631\u0648\u06a9\u0634 (1 page; resolving: \u00ab\u0627\u06cc\u0646 \u0627\u062e\u062a\u0644\u0627\u0641 \u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u062f \u062f\u0631 \u062f\u0648 \u0645\u0631\u062d\u0644\u0647 \u0627\u06cc\u062c\u0627\u062f \u0634\u062f\u0647 \u0628\u0627\u0634\u062f\u00bb), #\u062a\u0631\u0627\u06cc_\u0627\u06cc\u0646 (1; \u00ab\u0641\u0631\u06cc\u0645 \u062f\u0631 \u0645\u0631\u062d\u0644\u0647\u200c\u06cc \u0627\u0645\u062a\u062d\u0627\u0646 ... \u062f\u0627\u062e\u0644 \u062f\u0647\u0627\u0646 \u062f\u0631 \u062c\u0647\u062a \u0628\u0627\u06a9\u0648\u0644\u06cc\u0646\u06af\u0648\u0627\u0644\u06cc \u062d\u0631\u06a9\u062a \u0645\u06cc\u200c\u06a9\u0646\u062f\u00bb + analysis), #\u062e\u0637\u0627\u06cc_\u0642\u0627\u0644\u0628\u06af\u06cc\u0631\u06cc (6, decision tag; \u00ab\u0627\u06af\u0631 \u0645\u0634\u06a9\u0644 \u062f\u0631 \u0645\u0633\u06cc\u0631 \u0642\u0627\u0644\u0628 \u062a\u0627 \u06a9\u0633\u062a \u0628\u0627\u0634\u062f\u060c \u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc \u0645\u062c\u062f\u062f \u0622\u0646 \u0631\u0627 \u062d\u0644 \u0645\u06cc\u200c\u06a9\u0646\u062f\u00bb), #\u0642\u0627\u0644\u0628\u06af\u06cc\u0631\u06cc (14, umbrella; \u00ab\u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc \u0641\u0642\u0637 \u06cc\u06a9\u06cc \u0627\u0632 \u062d\u0644\u0642\u0647\u200c\u0647\u0627\u06cc \u0632\u0646\u062c\u06cc\u0631\u0647\u200c\u0627\u06cc \u0627\u0633\u062a...\u00bb). Dropped as mentions: #\u0631\u0648\u06a9\u0634_\u0645\u0648\u0642\u062a (definition = provisional as design reference), #\u0646\u0634\u0633\u062a_\u0631\u0648\u06a9\u0634. 0 minted. --reach: REACHABLE (#\u0631\u0627\u06a9_\u0631\u0648\u06a9\u0634 #2, #\u062a\u0631\u0627\u06cc_\u0627\u06cc\u0646 #2). Template has no chip row."
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5: brain entry clinical-123 appended at array end (665th), key set/order = clinical-122; hashtags = 5.0 list; 8 keywords from text; pillar fixed-pros/impression. hashtag_ref --sync (counts for 5 tags) + --check OK; build_cabinet_papers --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.5: pillar fixed-pros/impression exists in live PILLARS, no new subtopic; capsule /pillar/fixed-pros/ matches"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6: pathway_place: fixed-pros STRONG (score 129, core 11/4) -> inserted after insight/insight-75 (index 30); ASK not placed: implant-prosthetic (84), treatment-planning (31), occlusion, biomimetic, digital. coverage: 1.53 per item (baseline 1.38). 4.12-\u0628: founder \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb at intake -> no rows written in plus/exam-questions.json"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6-\u0628: candidate bundle-crown-prep (continues fixed-pros) -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: insight/ folder)"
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
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "index.html",
      "insight/index.html",
      "insight/insight-123.html",
      "plus/des-scores.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-brain.json, dentcast-hashtag-reference.json, index.html, insight/index.html, insight/insight-123.html, plus/des-scores.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
