# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-82"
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
    "content_id": "chairside/chairside-82",
    "context": {
      "approvals": [
        {
          "decision": "\u06cc\u06a9 \u062f\u0646\u062f\u0627\u0646 \u062a\u062e\u0631\u06cc\u0628\u200c\u0634\u062f\u0647 \u062f\u0631 \u062f\u06cc\u067e \u0628\u0627\u06cc\u062a: \u0622\u06cc\u0627 \u0628\u0627\u06cc\u062f \u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc \u0631\u0627 \u0632\u06cc\u0627\u062f \u06a9\u0631\u062f\u061f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u062f\u06cc\u067e \u0628\u0627\u06cc\u062a \u0628\u0627 \u062a\u062e\u0631\u06cc\u0628 \u06a9\u0644\u0627\u0633 \u06f4 \u062f\u0646\u062f\u0627\u0646 \u0633\u0627\u0646\u062a\u0631\u0627\u0644 \u067e\u0627\u06cc\u06cc\u0646 \u0645\u0631\u0627\u062c\u0639\u0647 \u06a9\u0631\u062f \u0648 \u067e\u06cc\u0634 \u0627\u0632 \u0627\u06cc\u0646 \u0628\u0631\u0627\u06cc \u0627\u0648 \u0627\u0641\u0632\u0627\u06cc\u0634 \u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc \u067e\u06cc\u0634\u0646\u0647\u0627\u062f \u0634\u062f\u0647 \u0628\u0648\u062f. \u0686\u0631\u0627 \u0627\u06cc\u0646 \u0637\u0631\u062d \u06a9\u0646\u0627\u0631 \u06af\u0630\u0627\u0634\u062a\u0647 \u0634\u062f \u0648 \u0641\u0636\u0627\u06cc \u0631\u0633\u062a\u0648\u0631\u06cc\u0634\u0646 \u0647\u0645\u06cc\u0646 \u06cc\u06a9 \u062f\u0646\u062f\u0627\u0646 \u0628\u062f\u0648\u0646 \u062a\u063a\u06cc\u06cc\u0631 \u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc \u0686\u0637\u0648\u0631 \u062a\u0623\u0645\u06cc\u0646 \u0645\u06cc\u200c\u0634\u0648\u062f.",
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
            "founder request message: \u00ab\u0633\u0648\u0627\u0644 \u0647\u0645 \u0646\u062f\u0627\u0631\u0647\u00bb"
          ],
          "kind": "exam_questions_m2"
        },
        {
          "evidence": [
            "first paragraph of chairside/chairside-82.html"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "founder Docs artifact c34dcefb rev 40, first paragraph"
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
                "C.4.13: DES COMMENTARY: des_commentary_block.py -> claude -p isolated (system prompt des-v3.7-knowledge.md sha256 709be964\u2026, model claude-opus-5-5) -> des_repair (0 repairs, 0 unverified) -> verify_publish --des-text ok; score 19 band E; item4 from chairside/index.html declaration; stored plus/des-scores.json (+56 lines); no fidelity (basket 1)"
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
                "C.2.4: pillar occlusion / subtopic vertical-dimension (page decides whether to raise VD; competitor occlusion/tooth-wear-dahl rejected: Dahl mentioned only as an option not chosen)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: strong terms vertical-dimension-of-occlusion, dahl-concept, post-and-core all at cap (not in --glossary-room); 0 back-links added",
                "C.4.8: 4.8 applied: \u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc->/glossary/vertical-dimension-of-occlusion.html, \u06a9\u0627\u0646\u0633\u067e\u062a \u062f\u0627\u0644->/glossary/dahl-concept.html, \u067e\u0633\u062a \u0648 \u06a9\u0648\u0631->/glossary/post-and-core.html; skipped borderline: \u00ab\u0628\u0631\u0631\u0633\u06cc \u062f\u0627\u06cc\u0646\u0627\u0645\u06cc\u06a9\u00bb->insight-66, \u00ab\u062f\u06cc\u067e \u0628\u0627\u06cc\u062a\u00bb->insight-10",
                "C.4.9: 4.9: 3 free slots filled: share-58, chairside-81, share-53; skipped (no slot/borderline): episode-154/155, insight-10, notecast Dahl 34/35, share-59"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: tags reused, no mint: #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc #\u062f\u06cc\u067e_\u0628\u0627\u06cc\u062a #\u0627\u0641\u0632\u0627\u06cc\u0634_VD #\u0641\u0636\u0627\u06cc_\u0631\u0633\u062a\u0648\u0631\u06cc\u062a\u06cc\u0648 #Dahl_Concept #\u06a9\u0644\u06cc\u0631\u0646\u0633_\u062f\u06cc\u0646\u0627\u0645\u06cc\u06a9 #\u0637\u0631\u062d_\u062f\u0631\u0645\u0627\u0646; --reach REACHABLE (#\u06a9\u0644\u06cc\u0631\u0646\u0633_\u062f\u06cc\u0646\u0627\u0645\u06cc\u06a9 rank 3/3); --sync, --check OK, build_cabinet_papers --check OK"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain chairside-82 appended at array end, key set = chairside-81 (+37 lines)"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: pathways: treatment-planning after notecast/episode-14, occlusion after notecast/episode-35 (STRONG); not placed: fixed-pros (would be 3rd), implant-prosthetic (STRONG score but no implant in case), ASK rows; coverage 1.54/item; 4.12-\u0628: founder \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb, no rows written",
                "C.5.6-b: bundle-occlusion-rehab/treatment bundles: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside folder)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-82.html"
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
          "pack:fbb23ee9c1554210 read whole"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase0: text yes (founder Docs artifact), paper file no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed; latest chairside = chairside-81 (keys type,id,title,caption,hashtags,keywords,page_url,pillar); PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type chairside (founder: \u0648\u06cc\u0632\u06cc\u062a)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number chairside-82 (max 81 +1)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text: founder Docs artifact c34dcefb rev 40"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: text natural, no AI tells; only typography: space added before two parentheses and final period after \u00ab(\u0628\u0631\u0631\u0633\u06cc \u062f\u0627\u06cc\u0646\u0627\u0645\u06cc\u06a9 \u062e\u06cc\u0644\u06cc \u0645\u0647\u0645 \u0627\u0633\u062a)\u00bb"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: 4 founder photos, cropped to teeth (face removed) -> chairside/cs82-1..4.webp"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no paper file"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 1 COMMENTARY: founder case narration, no cited source"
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
          "Pulse: agent title-only draft (standing acceptance); M2 answered by founder: \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb; no M1 facts"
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
          "template chairside/chairside-81.html; git diff --quiet clean"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside-82.html cloned+patched (count asserts); body = text of record; lead author_original; toggle marker in place; presentation: one \u0646\u062a\u06cc\u062c\u0647 box on final paragraph; 4 cropped photos; presentation_lint clean"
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
          "pillar occlusion / subtopic vertical-dimension (page decides whether to raise VD; competitor occlusion/tooth-wear-dahl rejected: Dahl mentioned only as an option not chosen)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/occlusion/ capsules"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html: row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f8\u06f2 \u2014 \u2026\u00bb added on top (read_raw/write_raw, +1 line)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates: datePublished/dateModified/lastReviewed/time = 2026-12-21 (7 surfaces)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-81.html OK"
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
          "DES COMMENTARY: des_commentary_block.py -> claude -p isolated (system prompt des-v3.7-knowledge.md sha256 709be964\u2026, model claude-opus-5-5) -> des_repair (0 repairs, 0 unverified) -> verify_publish --des-text ok; score 19 band E; item4 from chairside/index.html declaration; stored plus/des-scores.json (+56 lines); no fidelity (basket 1)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: strong terms vertical-dimension-of-occlusion, dahl-concept, post-and-core all at cap (not in --glossary-room); 0 back-links added"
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
        "reason": "not a glossary publish (cross-link scoped step runs only on glossary publish)",
        "status": "skipped"
      },
      {
        "evidence": [
          "4.8 applied: \u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc->/glossary/vertical-dimension-of-occlusion.html, \u06a9\u0627\u0646\u0633\u067e\u062a \u062f\u0627\u0644->/glossary/dahl-concept.html, \u067e\u0633\u062a \u0648 \u06a9\u0648\u0631->/glossary/post-and-core.html; skipped borderline: \u00ab\u0628\u0631\u0631\u0633\u06cc \u062f\u0627\u06cc\u0646\u0627\u0645\u06cc\u06a9\u00bb->insight-66, \u00ab\u062f\u06cc\u067e \u0628\u0627\u06cc\u062a\u00bb->insight-10"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 3 free slots filled: share-58, chairside-81, share-53; skipped (no slot/borderline): episode-154/155, insight-10, notecast Dahl 34/35, share-59"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "faq-corpus chairside/chairside-82: DefinedTermSet 4 authored terms #flashcards-c1..c4 (no FAQ near-copies)"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "FAQPage 5 Q: 4 binary (verdict-first \u062e\u06cc\u0631/\u062e\u06cc\u0631/\u062e\u06cc\u0631/\u0628\u0644\u0647), 1 open (space options), no deixis; 4.12-\u0628: founder \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb, nothing written at 5.6"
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
          "tags reused, no mint: #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc #\u062f\u06cc\u067e_\u0628\u0627\u06cc\u062a #\u0627\u0641\u0632\u0627\u06cc\u0634_VD #\u0641\u0636\u0627\u06cc_\u0631\u0633\u062a\u0648\u0631\u06cc\u062a\u06cc\u0648 #Dahl_Concept #\u06a9\u0644\u06cc\u0631\u0646\u0633_\u062f\u06cc\u0646\u0627\u0645\u06cc\u06a9 #\u0637\u0631\u062d_\u062f\u0631\u0645\u0627\u0646; --reach REACHABLE (#\u06a9\u0644\u06cc\u0631\u0646\u0633_\u062f\u06cc\u0646\u0627\u0645\u06cc\u06a9 rank 3/3); --sync, --check OK, build_cabinet_papers --check OK"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain chairside-82 appended at array end, key set = chairside-81 (+37 lines)"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar occlusion/vertical-dimension in PILLARS; capsule /pillar/occlusion/ matches; no new subtopic"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways: treatment-planning after notecast/episode-14, occlusion after notecast/episode-35 (STRONG); not placed: fixed-pros (would be 3rd), implant-prosthetic (STRONG score but no implant in case), ASK rows; coverage 1.54/item; 4.12-\u0628: founder \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb, no rows written"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundle-occlusion-rehab/treatment bundles: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside folder)"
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
      "chairside/chairside-82.html",
      "chairside/cs82-1.webp",
      "chairside/cs82-2.webp",
      "chairside/cs82-3.webp",
      "chairside/cs82-4.webp",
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
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-82.html, chairside/cs82-1.webp, chairside/cs82-2.webp, chairside/cs82-3.webp, chairside/cs82-4.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
