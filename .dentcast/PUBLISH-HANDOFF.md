# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-61"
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
    "content_id": "chairside/chairside-61",
    "context": {
      "approvals": [
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631\u06cc \u06a9\u0647 \u0641\u0642\u0637 \u0645\u0648\u0642\u0639 \u0635\u062d\u0628\u062a \u06a9\u0631\u062f\u0646 \u0641\u06a9\u0634 \u0631\u0648\u06cc \u0647\u0645 \u0642\u0641\u0644 \u0645\u06cc\u200c\u0634\u062f",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0641\u06a9\u0634 \u0631\u0627 \u062f\u0631 \u062d\u0627\u0644\u062a \u0639\u0627\u062f\u06cc \u0628\u062f\u0648\u0646 \u062f\u0631\u062f \u0628\u0627\u0632 \u0648 \u0628\u0633\u062a\u0647 \u0645\u06cc\u200c\u06a9\u0631\u062f\u060c \u0627\u0645\u0627 \u0647\u0646\u06af\u0627\u0645 \u0635\u062d\u0628\u062a \u06a9\u0631\u062f\u0646 \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627\u06cc\u0634 \u0646\u0627\u062e\u0648\u062f\u0622\u06af\u0627\u0647 \u0631\u0648\u06cc \u0647\u0645 \u0641\u0634\u0631\u062f\u0647 \u0645\u06cc\u200c\u0634\u062f. \u0645\u0639\u0627\u06cc\u0646\u0647\u200c\u06cc \u062f\u0646\u062f\u0627\u0646\u06cc \u0648 \u0639\u0636\u0644\u0627\u0646\u06cc \u0637\u0628\u06cc\u0639\u06cc \u0628\u0648\u062f \u0648 \u0639\u0627\u0645\u0644 \u062f\u0646\u062f\u0627\u0646\u06cc \u0628\u0631\u0627\u06cc \u0627\u06cc\u0646 \u0645\u0634\u06a9\u0644 \u067e\u06cc\u062f\u0627 \u0646\u0634\u062f.",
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
          "decision": "founder approved all three drafted MCQs verbatim (\u00ab\u0647\u0631 \u0633\u0647 \u0633\u0648\u0627\u0644 \u062a\u0627\u06cc\u06cc\u062f\u00bb)",
          "evidence": [
            "chat M2 reply 2026-11-30"
          ],
          "kind": "exam_questions_m2",
          "status": "confirmed"
        },
        {
          "evidence": [
            "first paragraph of chairside/chairside-61.html"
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
                "C.4.13: DES COMMENTARY: isolated claude -p (empty dir, --tools '', model reported claude-opus-5-5), system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964\u2026e2e9; block via des_commentary_block.py (FULL_TEXT, section chairside/); des_repair: 0 repairs, 0 unverified; verify_publish --des-text OK; score 15 band E; item 4 from chairside/index.html declaration with note; fidelity omitted (basket 1); stored plus/des-scores.json (56 lines)"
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
                "C.2.4: pillar occlusion / subtopic tmd-orofacial-pain (closest semantic: jaw-closing on speech, TMD/orofacial differential; no other pillar fits); standing acceptance"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room lists 48 term pages with room; none semantically related (adhesion/ceramics/caries). Related terms tmd, bruxism, occlusal-splint not listed -> at cap, not opened. 0 back-links",
                "C.4.8: 4.8: candidates = all glossary terms + brain pages. Borderline, skipped: \u00ab\u06cc\u06a9 \u06af\u0627\u0631\u062f\u00bb -> glossary/occlusal-splint (the guard here is an awareness reminder, not an occlusal splint therapy); \u00ab\u0639\u0636\u0644\u0627\u062a \u062c\u0648\u0646\u062f\u0647\u00bb -> episode-85 (exam finding, not the masticatory-disorder concept; used in 4.9 instead). 0 inline links applied",
                "C.4.9: 4.9: free 3 after capsules; added episode-85 \u00ab\u0627\u0641\u062a\u0631\u0627\u0642 \u062f\u0631\u062f\u0647\u0627\u06cc \u0639\u0636\u0644\u0627\u062a \u0645\u0627\u0636\u063a\u0647\u00bb (differential the visit excluded) and dentai-23 \u00ab\u0628\u0631\u0627\u06a9\u0633\u06cc\u0633\u0645: \u0628\u06cc\u0645\u0627\u0631\u06cc \u06cc\u0627 \u0631\u0641\u062a\u0627\u0631\u061f\u00bb (clenching/awake bruxism differential). Borderline skipped: episode-145 splint therapy, insight-45 subtraction logic. 4/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0: questions: \u00ab\u0628\u06cc\u0645\u0627\u0631 \u0645\u0648\u0642\u0639 \u062d\u0631\u0641 \u0632\u062f\u0646 \u0641\u06a9\u0634 \u0642\u0641\u0644 \u0645\u06cc\u0634\u0647 \u0639\u0644\u062a\u0634 \u0686\u06cc\u0647\u061f\u00bb, \u00ab\u06a9\u06cc \u0628\u06cc\u0645\u0627\u0631 \u0641\u06a9\u06cc \u0631\u0648 \u0628\u0647 \u0646\u0648\u0631\u0648\u0644\u0648\u0698\u06cc\u0633\u062a \u0627\u0631\u062c\u0627\u0639 \u0628\u062f\u0645\u061f\u00bb, \u00ab\u06af\u0627\u0631\u062f \u0628\u0631\u0627\u06cc \u0628\u0633\u062a\u0647 \u0634\u062f\u0646 \u0641\u06a9 \u0645\u0648\u0642\u0639 \u0635\u062d\u0628\u062a \u06a9\u0645\u06a9 \u0645\u06cc\u200c\u06a9\u0646\u0647\u061f\u00bb, \u00ab\u062a\u0634\u062e\u06cc\u0635 \u0627\u0641\u062a\u0631\u0627\u0642\u06cc \u0628\u0633\u062a\u0647 \u0634\u062f\u0646 \u0641\u06a9 \u0628\u062f\u0648\u0646 \u062f\u0631\u062f\u00bb. Reused canonical: #\u0648\u06cc\u0632\u06cc\u062a (series), #\u0627\u0631\u062c\u0627\u0639_\u062a\u062e\u0635\u0635\u06cc (decision, 5 pages; \u00ab\u0628\u06cc\u0645\u0627\u0631 \u0631\u0627 \u0628\u0631\u0627\u06cc \u0627\u0631\u0632\u06cc\u0627\u0628\u06cc \u0628\u0647 \u0646\u0648\u0631\u0648\u0644\u0648\u0698\u06cc\u0633\u062a\u060c \u0631\u0648\u0627\u0646\u067e\u0632\u0634\u06a9 \u0648 \u06af\u0641\u062a\u0627\u0631 \u062f\u0631\u0645\u0627\u0646 \u0627\u0631\u062c\u0627\u0639 \u062f\u0627\u062f\u0645\u00bb), #\u062a\u0634\u062e\u06cc\u0635_\u0627\u0641\u062a\u0631\u0627\u0642\u06cc (umbrella 23; \u00ab\u06cc\u06a9\u06cc \u0627\u0632 \u0627\u062d\u062a\u0645\u0627\u0644\u0627\u062a \u06cc\u06a9 \u0627\u062e\u062a\u0644\u0627\u0644 \u062d\u0631\u06a9\u062a\u06cc \u0627\u0633\u062a\u2026 \u0627\u062d\u062a\u0645\u0627\u0644 \u062f\u06cc\u06af\u0631\u2026\u00bb), #\u0627\u0633\u067e\u0644\u06cc\u0646\u062a (specific 4; \u00ab\u06af\u0627\u0631\u062f \u0631\u0627 \u0641\u0642\u0637 \u0628\u0647\u200c\u0639\u0646\u0648\u0627\u0646 \u06cc\u06a9 \u06cc\u0627\u062f\u0622\u0648\u0631 \u0633\u0627\u062e\u062a\u0645\u2026\u00bb). Dropped as ruled-out mentions: #TMD, #\u0639\u0636\u0644\u0627\u062a_\u0645\u0627\u0636\u063a\u0647, #\u062f\u0631\u062f_\u063a\u06cc\u0631\u062f\u0646\u062f\u0627\u0646\u06cc. No mint (dystonia has no corroborating page; to keywords). --reach: NOT REACHABLE (all tags \u22654 pages) -> reported"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry chairside-61 appended at end of array, key set identical to chairside-60 (26 lines); hashtags = 5.0 list; pillar occlusion/tmd-orofacial-pain; hashtag_ref --sync run, --check OK, build_cabinet_papers --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: pathway: placed in occlusion (TMD/disorders block) --after sharehub/share-42 (index 50, before dentai-23 milestone) \u2014 standing acceptance: semantic home for a jaw-function disorder differential; tool's STRONG fixed-pros was a lexical artefact (splinting teeth \u2260 guard), not placed; treatment-planning borderline, not placed. coverage 1.53 per item. 4.12-\u0628: 3 founder-approved MCQs written to plus/exam-questions.json (r- ids sha1(content_id|publish-n)); validate_exam_questions 0 errors",
                "C.5.6-b: bundle: candidate bundle-occlusion-rehab -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside folder)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-61.html"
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
          "pack.txt read once (16 sources, manifest pack.json)"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder-approved visit text in chat), paper file no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed once; latest chairside = chairside-60 (keys type,id,title,caption,hashtags,keywords,page_url,pillar); next id chairside-61; PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type chairside (founder: \u0634\u0631\u062d \u0648\u06cc\u0632\u06cc\u062a)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number chairside-61 (max 60 + 1, no gap)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text: founder-approved visit text in chat (with \u0639\u0645\u0644\u06a9\u0631\u062f\u06cc -> \u0641\u0627\u0646\u06a9\u0634\u0646\u0627\u0644 (Functional) per founder)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: one tell rewritten: \u00ab\u062c\u0627\u0644\u0628 \u0627\u06cc\u0646\u062c\u0627\u0633\u062a \u06a9\u0647 \u0628\u06cc\u0645\u0627\u0631 \u0628\u0639\u062f\u0647\u0627 \u0645\u0631\u0627\u062c\u0639\u0647 \u06a9\u0631\u062f \u0648 \u06af\u0641\u062a\u00bb -> \u00ab\u0628\u06cc\u0645\u0627\u0631 \u0628\u0639\u062f\u0647\u0627 \u0645\u0631\u0627\u062c\u0639\u0647 \u06a9\u0631\u062f \u0648 \u06af\u0641\u062a\u00bb (filler opener); rest natural"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: no clinical image supplied; the video shows only the dentist and is not hosted; page ships without figure, og:image = site default dentcast-cover.webp (agent proposal)"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no paper file attached; step 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 1 COMMENTARY: founder's own visit narration, no retrievable identifier cited"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (not a Challenge)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Pulse: agent title-only line <li><a href=/chairside/chairside-61.html>TITLE</a></li>; M2 sent, founder approved 3/3 questions verbatim; no M1 (no open facts)"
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
          "template chairside/chairside-60.html locked; git diff --quiet passes"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cloned chairside-60 -> chairside-61 via cp+patch with count asserts; body = text of record; toggle marker already present (dc-lang-toggle:off, no lang-btn); no figure (no image); og:image dentcast-cover.webp 1600x1066; presentation_lint clean (3 numbered headings, 1 dc-key, 1 dc-box-bottom no label under \u0646\u062a\u06cc\u062c\u0647 heading)"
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
          "pillar occlusion / subtopic tmd-orofacial-pain (closest semantic: jaw-closing on speech, TMD/orofacial differential; no other pillar fits); standing acceptance"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dc-related-section with \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/occlusion/ capsules (2/5)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: added row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f6\u06f1 \u2014 \u2026\u00bb at top (git diff 1 line)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "all dates 2026-11-30 (datePublished=dateModified=lastReviewed, visible times); none 2026-11-29 left"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-60.html OK"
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
          "DES COMMENTARY: isolated claude -p (empty dir, --tools '', model reported claude-opus-5-5), system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964\u2026e2e9; block via des_commentary_block.py (FULL_TEXT, section chairside/); des_repair: 0 repairs, 0 unverified; verify_publish --des-text OK; score 15 band E; item 4 from chairside/index.html declaration with note; fidelity omitted (basket 1); stored plus/des-scores.json (56 lines)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room lists 48 term pages with room; none semantically related (adhesion/ceramics/caries). Related terms tmd, bruxism, occlusal-splint not listed -> at cap, not opened. 0 back-links"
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
          "4.8: candidates = all glossary terms + brain pages. Borderline, skipped: \u00ab\u06cc\u06a9 \u06af\u0627\u0631\u062f\u00bb -> glossary/occlusal-splint (the guard here is an awareness reminder, not an occlusal splint therapy); \u00ab\u0639\u0636\u0644\u0627\u062a \u062c\u0648\u0646\u062f\u0647\u00bb -> episode-85 (exam finding, not the masticatory-disorder concept; used in 4.9 instead). 0 inline links applied"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: free 3 after capsules; added episode-85 \u00ab\u0627\u0641\u062a\u0631\u0627\u0642 \u062f\u0631\u062f\u0647\u0627\u06cc \u0639\u0636\u0644\u0627\u062a \u0645\u0627\u0636\u063a\u0647\u00bb (differential the visit excluded) and dentai-23 \u00ab\u0628\u0631\u0627\u06a9\u0633\u06cc\u0633\u0645: \u0628\u06cc\u0645\u0627\u0631\u06cc \u06cc\u0627 \u0631\u0641\u062a\u0627\u0631\u061f\u00bb (clenching/awake bruxism differential). Borderline skipped: episode-145 splint therapy, insight-45 subtraction logic. 4/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "flashcards: 3 authored DefinedTerms #flashcards-c1..c3 in plus/faq-corpus.json (sensory trick; clinical pattern of speech-induced jaw-closing OMD; non-dental possibilities); none near-copies of FAQ answers"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "FAQ: 3 binary questions, standalone (case conditions embedded, no deixis), each answer opens \u00ab\u062e\u06cc\u0631.\u00bb; 3 contribute to the scored bank. 4.12-\u0628: written at 5.6"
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
          "5.0: questions: \u00ab\u0628\u06cc\u0645\u0627\u0631 \u0645\u0648\u0642\u0639 \u062d\u0631\u0641 \u0632\u062f\u0646 \u0641\u06a9\u0634 \u0642\u0641\u0644 \u0645\u06cc\u0634\u0647 \u0639\u0644\u062a\u0634 \u0686\u06cc\u0647\u061f\u00bb, \u00ab\u06a9\u06cc \u0628\u06cc\u0645\u0627\u0631 \u0641\u06a9\u06cc \u0631\u0648 \u0628\u0647 \u0646\u0648\u0631\u0648\u0644\u0648\u0698\u06cc\u0633\u062a \u0627\u0631\u062c\u0627\u0639 \u0628\u062f\u0645\u061f\u00bb, \u00ab\u06af\u0627\u0631\u062f \u0628\u0631\u0627\u06cc \u0628\u0633\u062a\u0647 \u0634\u062f\u0646 \u0641\u06a9 \u0645\u0648\u0642\u0639 \u0635\u062d\u0628\u062a \u06a9\u0645\u06a9 \u0645\u06cc\u200c\u06a9\u0646\u0647\u061f\u00bb, \u00ab\u062a\u0634\u062e\u06cc\u0635 \u0627\u0641\u062a\u0631\u0627\u0642\u06cc \u0628\u0633\u062a\u0647 \u0634\u062f\u0646 \u0641\u06a9 \u0628\u062f\u0648\u0646 \u062f\u0631\u062f\u00bb. Reused canonical: #\u0648\u06cc\u0632\u06cc\u062a (series), #\u0627\u0631\u062c\u0627\u0639_\u062a\u062e\u0635\u0635\u06cc (decision, 5 pages; \u00ab\u0628\u06cc\u0645\u0627\u0631 \u0631\u0627 \u0628\u0631\u0627\u06cc \u0627\u0631\u0632\u06cc\u0627\u0628\u06cc \u0628\u0647 \u0646\u0648\u0631\u0648\u0644\u0648\u0698\u06cc\u0633\u062a\u060c \u0631\u0648\u0627\u0646\u067e\u0632\u0634\u06a9 \u0648 \u06af\u0641\u062a\u0627\u0631 \u062f\u0631\u0645\u0627\u0646 \u0627\u0631\u062c\u0627\u0639 \u062f\u0627\u062f\u0645\u00bb), #\u062a\u0634\u062e\u06cc\u0635_\u0627\u0641\u062a\u0631\u0627\u0642\u06cc (umbrella 23; \u00ab\u06cc\u06a9\u06cc \u0627\u0632 \u0627\u062d\u062a\u0645\u0627\u0644\u0627\u062a \u06cc\u06a9 \u0627\u062e\u062a\u0644\u0627\u0644 \u062d\u0631\u06a9\u062a\u06cc \u0627\u0633\u062a\u2026 \u0627\u062d\u062a\u0645\u0627\u0644 \u062f\u06cc\u06af\u0631\u2026\u00bb), #\u0627\u0633\u067e\u0644\u06cc\u0646\u062a (specific 4; \u00ab\u06af\u0627\u0631\u062f \u0631\u0627 \u0641\u0642\u0637 \u0628\u0647\u200c\u0639\u0646\u0648\u0627\u0646 \u06cc\u06a9 \u06cc\u0627\u062f\u0622\u0648\u0631 \u0633\u0627\u062e\u062a\u0645\u2026\u00bb). Dropped as ruled-out mentions: #TMD, #\u0639\u0636\u0644\u0627\u062a_\u0645\u0627\u0636\u063a\u0647, #\u062f\u0631\u062f_\u063a\u06cc\u0631\u062f\u0646\u062f\u0627\u0646\u06cc. No mint (dystonia has no corroborating page; to keywords). --reach: NOT REACHABLE (all tags \u22654 pages) -> reported"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry chairside-61 appended at end of array, key set identical to chairside-60 (26 lines); hashtags = 5.0 list; pillar occlusion/tmd-orofacial-pain; hashtag_ref --sync run, --check OK, build_cabinet_papers --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar occlusion/tmd-orofacial-pain matches live PILLARS; capsule /pillar/occlusion/ matches; no new subtopic"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathway: placed in occlusion (TMD/disorders block) --after sharehub/share-42 (index 50, before dentai-23 milestone) \u2014 standing acceptance: semantic home for a jaw-function disorder differential; tool's STRONG fixed-pros was a lexical artefact (splinting teeth \u2260 guard), not placed; treatment-planning borderline, not placed. coverage 1.53 per item. 4.12-\u0628: 3 founder-approved MCQs written to plus/exam-questions.json (r- ids sha1(content_id|publish-n)); validate_exam_questions 0 errors"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundle: candidate bundle-occlusion-rehab -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside folder)"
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
      "chairside/chairside-61.html",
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
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-61.html, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
