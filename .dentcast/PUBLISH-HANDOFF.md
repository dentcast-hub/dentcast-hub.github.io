# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-65"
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
    "content_id": "chairside/chairside-65",
    "context": {
      "approvals": [
        {
          "decision": "\u0645\u0631\u06cc\u0644\u0646\u062f \u0628\u0631\u06cc\u062c \u06f1\u06f5 \u0633\u0627\u0644\u0647\u060c \u062f\u0645\u0627\u0633\u0646\u062c \u0646\u06cc\u0631\u0648 \u0648 \u0641\u0627\u0646\u06a9\u0634\u0646",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0627 \u062f\u0631\u062e\u0648\u0627\u0633\u062a \u062f\u0631\u0645\u0627\u0646 \u0632\u06cc\u0628\u0627\u06cc\u06cc \u0648\u0633\u06cc\u0639 \u062f\u0631 \u0646\u0627\u062d\u06cc\u0647\u200c\u06cc \u0642\u062f\u0627\u0645\u06cc \u0641\u06a9 \u0628\u0627\u0644\u0627 \u0645\u0631\u0627\u062c\u0639\u0647 \u06a9\u0631\u062f \u0648 \u06cc\u06a9 \u0645\u0631\u06cc\u0644\u0646\u062f \u0628\u0631\u06cc\u062c \u06f1\u06f5 \u0633\u0627\u0644\u0647 \u0631\u0648\u06cc \u062f\u0648 \u067e\u0627\u06cc\u0647\u200c\u06cc \u062f\u0631\u0645\u0627\u0646 \u0631\u06cc\u0634\u0647\u200c\u0634\u062f\u0647 \u062f\u0627\u0634\u062a. \u0627\u06cc\u0646 \u0628\u0631\u06cc\u062c \u062f\u0631\u0628\u0627\u0631\u0647\u200c\u06cc \u0646\u06cc\u0631\u0648\u0647\u0627 \u0648 \u0641\u0627\u0646\u06a9\u0634\u0646 \u0646\u0627\u062d\u06cc\u0647 \u0686\u0647 \u0645\u06cc\u200c\u06af\u0641\u062a\u061f",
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
          "decision": "\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644",
          "evidence": [
            "founder chat reply: \u00ab\u0628\u062f\u0648\u0646 \u0633\u0648\u0627\u0644 \u0628\u0627\u0634\u0647 \u0628\u0631\u0648 \u062a\u0627 \u062a\u0647\u00bb"
          ],
          "kind": "exam_questions_m2"
        },
        {
          "evidence": [
            "first paragraph of chairside/chairside-65.html"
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
                "C.4.13: COMMENTARY: source_text=page body (des_commentary_block.py); claude -p isolated, empty dir, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964\u2026e2e9, model claude-opus-5-5; des_repair: usable, 0 repairs, 0 unverified; score 12 band E; item 4 from chairside/index.html declaration; verify_publish --des-text ok; interpretation_fa checked against text, no change; no fidelity (basket 1)"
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
                "C.2.4: pillar treatment-planning / subtopic replacing-missing-teeth (closest semantic: page is about deciding how to replace a missing anterior tooth; competing fixed-pros/failures rejected: bridge has not failed)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: related_cap --glossary-room reviewed; candidates: adhesive-resin-cements (borderline: page does not discuss cement), dental-implant (generic mention) -> 0 applied",
                "C.4.8: 1 inline link: \u00ab\u0645\u0631\u06cc\u0644\u0646\u062f \u0628\u0631\u06cc\u062c\u00bb (first occurrence) -> /dentai/dentai-7.html (anterior RBFDP); skipped: \u00ab\u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u00bb -> glossary dental-implant (generic)",
                "C.4.9: 3 free slots filled: dentai-7, chairside-56, episode-119-1; skipped borderline meta-14 (adhesive survival, tangential); related_cap 5/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: questions: \u00ab\u0645\u0631\u06cc\u0644\u0646\u062f \u0628\u0631\u06cc\u062c \u0686\u0642\u062f\u0631 \u062f\u0648\u0627\u0645 \u062f\u0627\u0631\u0647\u061f\u00bb\u060c \u00ab\u062c\u0627\u06cc \u062e\u0627\u0644\u06cc \u062f\u0646\u062f\u0627\u0646 \u062c\u0644\u0648 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06cc\u0627 \u0645\u0631\u06cc\u0644\u0646\u062f\u061f\u00bb\u060c \u00ab\u0628\u0631\u06cc\u062c\u06cc \u06a9\u0647 \u0633\u0627\u0644\u200c\u0647\u0627 \u0646\u06cc\u0641\u062a\u0627\u062f\u0647 \u0686\u06cc \u0645\u06cc\u200c\u06af\u0647\u061f\u00bb\u061b reused canonical: #\u0648\u06cc\u0632\u06cc\u062a #RBFDP #\u062c\u0627\u06cc\u06af\u0632\u06cc\u0646\u06cc_\u062f\u0646\u062f\u0627\u0646 #\u0627\u06cc\u0645\u067e\u0644\u0646\u062a_\u0642\u062f\u0627\u0645\u06cc #\u0628\u0642\u0627\u06cc_\u0631\u0633\u062a\u0648\u0631\u06cc\u0634\u0646 #\u0627\u0631\u062c\u0627\u0639_\u062a\u062e\u0635\u0635\u06cc; no mint; dropped as mentions: #\u062f\u0646\u062f\u0627\u0646_\u0627\u0646\u062f\u0648\u0634\u062f\u0647 #\u0632\u06cc\u0628\u0627\u06cc\u06cc_\u0642\u062f\u0627\u0645\u06cc; composition OK; --reach NOT REACHABLE (all tags \u22654 pages) kept; --sync, --check OK, cabinet --check OK"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry chairside-65 appended at end, keys identical to chairside-64"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: pathway_place: STRONG fixed-pros, treatment-planning -> inserted after sharehub/share-48 in both; ASK others not placed (esthetic, implant-prosthetic, occlusion, biomimetic, ceramics, implant-surgical); coverage: content in 2 full pathways; 4.12-\u0628: founder \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb at M2, no rows written",
                "C.5.6-b: bundle candidates: bundle-crown-prep (continues fixed-pros) -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside folder)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-65.html"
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
          "pack.txt read once; manifest pack.json"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder Claude Doc), paper no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed: latest chairside = chairside-64; template chairside/chairside-64.html; PILLARS read"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type chairside (founder: \u0686\u06cc\u0631 \u0633\u0627\u06cc\u062f)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number chairside-65 (max 64 +1)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text: founder Claude Doc \u00ab\u0645\u0631\u06cc\u0644\u0646\u062f \u0628\u0631\u06cc\u062c \u06f1\u06f5 \u0633\u0627\u0644\u0647\u060c \u062f\u0645\u0627\u0633\u0646\u062c \u0646\u06cc\u0631\u0648 \u0648 \u0641\u0627\u0646\u06a9\u0634\u0646\u00bb (artifact SrntW4F6R97bppzfP4mAht, rev 25)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "de-AI pass: text reads natural, no rewrite; only leading/trailing spaces trimmed"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "image: one periapical radiograph from founder -> chairside/cs65-1.webp (1200x639); no names on image"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no paper attached -> step 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 1 COMMENTARY: founder's own visit, no retrievable identifier"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc, not a challenge"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q5 Pulse: agent title-only line (standing acceptance); Q6 M2 sent, founder answered \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb"
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "not LiteCast -> general steps"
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
          "template chairside/chairside-64.html locked (git diff --quiet clean)"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "clone+patch chairside-65.html: body=text of record, meta/OG/JSON-LD/breadcrumb/title, image cs65-1.webp, toggle marker already present; presentation layer: 1 dc-box-tip (\u0646\u06a9\u062a\u0647\u200c\u06cc \u0628\u0627\u0644\u06cc\u0646\u06cc) on thermometer paragraph, 1 dc-key on the separate-reconstruction sentence, no headings (short body); presentation_lint clean"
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
          "pillar treatment-planning / subtopic replacing-missing-teeth (closest semantic: page is about deciding how to replace a missing anterior tooth; competing fixed-pros/failures rejected: bridge has not failed)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631 capsules: /glossary/ + /pillar/treatment-planning/"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f6\u06f5 \u2014 \u2026\u00bb added newest first"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "all dates 2026-12-01 (datePublished=dateModified=lastReviewed, visible trustline)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-64.html OK"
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
          "COMMENTARY: source_text=page body (des_commentary_block.py); claude -p isolated, empty dir, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964\u2026e2e9, model claude-opus-5-5; des_repair: usable, 0 repairs, 0 unverified; score 12 band E; item 4 from chairside/index.html declaration; verify_publish --des-text ok; interpretation_fa checked against text, no change; no fidelity (basket 1)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "related_cap --glossary-room reviewed; candidates: adhesive-resin-cements (borderline: page does not discuss cement), dental-implant (generic mention) -> 0 applied"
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
          "1 inline link: \u00ab\u0645\u0631\u06cc\u0644\u0646\u062f \u0628\u0631\u06cc\u062c\u00bb (first occurrence) -> /dentai/dentai-7.html (anterior RBFDP); skipped: \u00ab\u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u00bb -> glossary dental-implant (generic)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "3 free slots filled: dentai-7, chairside-56, episode-119-1; skipped borderline meta-14 (adhesive survival, tangential); related_cap 5/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "2 DefinedTerms authored (#flashcards-c1 \u0645\u0646\u0628\u0639 \u06af\u06cc\u0631, c2 \u0634\u0627\u062e\u0635 \u0646\u06cc\u0631\u0648); FAQ q3 skipped as decision-shaped; no near-copy of FAQ answers"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "FAQPage 3 questions, standalone (no deixis); q1 \u062e\u06cc\u0631, q2 \u0628\u0644\u0647 -> 2 binary in scored bank; q3 open/hedged (excluded by design); 4.12-\u0628: written at 5.6"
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
          "questions: \u00ab\u0645\u0631\u06cc\u0644\u0646\u062f \u0628\u0631\u06cc\u062c \u0686\u0642\u062f\u0631 \u062f\u0648\u0627\u0645 \u062f\u0627\u0631\u0647\u061f\u00bb\u060c \u00ab\u062c\u0627\u06cc \u062e\u0627\u0644\u06cc \u062f\u0646\u062f\u0627\u0646 \u062c\u0644\u0648 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06cc\u0627 \u0645\u0631\u06cc\u0644\u0646\u062f\u061f\u00bb\u060c \u00ab\u0628\u0631\u06cc\u062c\u06cc \u06a9\u0647 \u0633\u0627\u0644\u200c\u0647\u0627 \u0646\u06cc\u0641\u062a\u0627\u062f\u0647 \u0686\u06cc \u0645\u06cc\u200c\u06af\u0647\u061f\u00bb\u061b reused canonical: #\u0648\u06cc\u0632\u06cc\u062a #RBFDP #\u062c\u0627\u06cc\u06af\u0632\u06cc\u0646\u06cc_\u062f\u0646\u062f\u0627\u0646 #\u0627\u06cc\u0645\u067e\u0644\u0646\u062a_\u0642\u062f\u0627\u0645\u06cc #\u0628\u0642\u0627\u06cc_\u0631\u0633\u062a\u0648\u0631\u06cc\u0634\u0646 #\u0627\u0631\u062c\u0627\u0639_\u062a\u062e\u0635\u0635\u06cc; no mint; dropped as mentions: #\u062f\u0646\u062f\u0627\u0646_\u0627\u0646\u062f\u0648\u0634\u062f\u0647 #\u0632\u06cc\u0628\u0627\u06cc\u06cc_\u0642\u062f\u0627\u0645\u06cc; composition OK; --reach NOT REACHABLE (all tags \u22654 pages) kept; --sync, --check OK, cabinet --check OK"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry chairside-65 appended at end, keys identical to chairside-64"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar treatment-planning/replacing-missing-teeth valid in PILLARS; capsule /pillar/treatment-planning/ matches"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathway_place: STRONG fixed-pros, treatment-planning -> inserted after sharehub/share-48 in both; ASK others not placed (esthetic, implant-prosthetic, occlusion, biomimetic, ceramics, implant-surgical); coverage: content in 2 full pathways; 4.12-\u0628: founder \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb at M2, no rows written"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundle candidates: bundle-crown-prep (continues fixed-pros) -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside folder)"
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
      "chairside/chairside-65.html",
      "chairside/cs65-1.webp",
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
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-65.html, chairside/cs65-1.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
