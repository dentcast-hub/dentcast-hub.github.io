# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-60"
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
    "content_id": "chairside/chairside-60",
    "context": {
      "approvals": [
        {
          "decision": "\u0631\u0648\u06a9\u0634 \u06a9\u0648\u062a\u0627\u0647\u200c\u062a\u0631 \u0627\u0632 \u0641\u06cc\u0646\u06cc\u0634\u200c\u0644\u0627\u06cc\u0646\u061b \u0639\u0627\u0645\u0644 \u0628\u0648\u06cc \u0628\u062f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0647\u0646\u06af\u0627\u0645 \u0646\u062e \u06a9\u0634\u06cc\u062f\u0646\u060c \u062f\u0631 \u0646\u0627\u062d\u06cc\u0647\u200c\u06cc \u0631\u0648\u06a9\u0634 \u0628\u0648\u06cc \u0646\u0627\u062e\u0648\u0634\u0627\u06cc\u0646\u062f\u06cc \u0627\u062d\u0633\u0627\u0633 \u0645\u06cc\u200c\u06a9\u0631\u062f. \u0631\u0627\u062f\u06cc\u0648\u06af\u0631\u0627\u0641\u06cc \u067e\u0648\u0633\u06cc\u062f\u06af\u06cc \u0646\u0634\u0627\u0646 \u0646\u0645\u06cc\u200c\u062f\u0627\u062f\u060c \u0627\u0645\u0627 \u0645\u0627\u0631\u062c\u06cc\u0646 \u0631\u0648\u06a9\u0634 \u0628\u0647 \u0641\u06cc\u0646\u06cc\u0634\u200c\u0644\u0627\u06cc\u0646 \u0646\u0645\u06cc\u200c\u0631\u0633\u06cc\u062f \u0648 \u0628\u062e\u0634\u06cc \u0627\u0632 \u0633\u0637\u062d \u062a\u0631\u0627\u0634\u200c\u062e\u0648\u0631\u062f\u0647\u200c\u06cc \u062f\u0646\u062f\u0627\u0646 \u0628\u062f\u0648\u0646 \u067e\u0648\u0634\u0634 \u0645\u0627\u0646\u062f\u0647 \u0628\u0648\u062f.",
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
          "decision": "founder approved all 3 exam questions; Q3 options edited at his request to add \u00ab\u062f\u0631 \u0622\u0646 \u0646\u0627\u062d\u06cc\u0647\u00bb (approved with that change)",
          "evidence": [
            "founder chat reply: \u062a\u0627\u06cc\u06cc\u062f \u0628\u0627 \u0627\u06cc\u0646 \u062a\u063a\u06cc\u06cc\u0631"
          ],
          "kind": "exam_questions_m2_v1",
          "status": "confirmed"
        },
        {
          "evidence": [
            "first paragraph of chairside/chairside-60.html"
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
                "C.4.13: DES COMMENTARY 15/E, FULL_TEXT, page own text via des_commentary_block.py; isolated claude -p --tools \"\" model claude-opus-5-5, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c\u2026; des_repair usable, 0 repairs, 0 unverified; verify_publish --des-text ok; item 4 from chairside/index.html declaration; fidelity [null] (basket 1)"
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
                "C.2.4: pillar fixed-pros / subtopic failures (crown margin short of finish line, remake = fixed-pros failure; competing crowns-onlays, treatment-planning/comprehensive-diagnosis: failure is the subject)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room 48 pages; 0 qualifying (microleakage, freshly-cut-dentin, dentinal-tubules borderline: not linked; subgingival-margin/deep-margin-elevation not in room list = at cap/no section)",
                "C.4.8: 4.8: 1 inline link applied: \u00ab\u0631\u0648\u06a9\u0634 \u0628\u0647 \u0645\u0648\u0642\u0639\u06cc\u062a \u0646\u0647\u0627\u06cc\u06cc \u062e\u0648\u062f \u0646\u0631\u0633\u06cc\u062f\u0647 \u0628\u0627\u0634\u062f\u00bb -> /chairside/chairside-37.html (incomplete seating, same concept). Skipped borderline: \u0633\u0645\u0627\u0646 \u06a9\u0631\u062f\u0646->glossary/dental-cement, \u062d\u0633\u0627\u0633\u06cc\u062a->dentinal-tubules, \u0631\u0627\u062f\u06cc\u0648\u06af\u0631\u0627\u0641\u06cc->insight-23, \u0633\u0648\u0646\u062f->insight-118, \u0641\u06cc\u0646\u06cc\u0634\u200c\u0644\u0627\u06cc\u0646->insight-18",
                "C.4.9: 4.9: 3 free slots filled: chairside-37 (\u062a\u0627\u0648\u0627\u0646 \u0646\u0634\u0633\u062a \u0646\u0627\u0642\u0635 \u0631\u0648\u06a9\u0634), insight-102 (\u0627\u0644\u06af\u0648\u06cc \u0633\u0645\u0627\u0646 \u0648 \u062a\u0637\u0627\u0628\u0642 \u0645\u0627\u0631\u062c\u06cc\u0646), chairside-12 (\u0641\u0627\u0635\u0644\u0647\u200c\u06cc \u0641\u06cc\u0646\u06cc\u0634\u200c\u0644\u0627\u06cc\u0646 \u0627\u0632 \u0645\u0627\u0631\u062c\u06cc\u0646 \u0631\u0648\u06a9\u0634); skipped by cap: insight-23, metanotes/meta-9, share-64; related_cap 5/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: tags (all reused, 0 minted): #\u0648\u06cc\u0632\u06cc\u062a #\u062a\u0639\u0648\u06cc\u0636_\u0631\u0648\u06a9\u0634 #\u0645\u0627\u0631\u062c\u06cc\u0646_\u0631\u0648\u06a9\u0634 #\u062a\u0637\u0627\u0628\u0642_\u0645\u0627\u0631\u062c\u06cc\u0646\u0627\u0644 #\u0646\u0634\u0633\u062a_\u0646\u0627\u0642\u0635 #\u062a\u062d\u0648\u06cc\u0644_\u0631\u0648\u06a9\u0634 #\u0641\u06cc\u0646\u06cc\u0634_\u0644\u0627\u06cc\u0646; decision tag #\u062a\u0639\u0648\u06cc\u0636_\u0631\u0648\u06a9\u0634; specific \u226410: \u062a\u0639\u0648\u06cc\u0636_\u0631\u0648\u06a9\u0634 6, \u0645\u0627\u0631\u062c\u06cc\u0646_\u0631\u0648\u06a9\u0634 8, \u062a\u0637\u0627\u0628\u0642_\u0645\u0627\u0631\u062c\u06cc\u0646\u0627\u0644 4, \u0646\u0634\u0633\u062a_\u0646\u0627\u0642\u0635 6, \u062a\u062d\u0648\u06cc\u0644_\u0631\u0648\u06a9\u0634 8; --reach NOT REACHABLE (every tag \u22654 pages, no more specific resolved concept): reported"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry chairside-60 appended at end of array, key set/order = chairside-59; hashtag_ref --sync, --check OK, build_cabinet_papers --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: placed: fixed-pros after insight/insight-58, failure-troubleshooting after insight/insight-58 (semantic: natural-tooth crown margin failure + remake); not placed: implant-prosthetic (tool STRONG but case is a natural tooth, not implant), treatment-planning/esthetic/operative/post-and-core/digital borderline; coverage 1.53/item (baseline 1.38). 4.12-\u0628: 3 approved questions written r-78a239e4 r-83e62fc8 r-ccbd5c46, validate_exam_questions 0 errors",
                "C.5.6-b: bundles continuing fixed-pros/failure-troubleshooting: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside/ folder)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-60.html"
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
          "readpack chairside/no/no/commentary/isolated sha256 2038118061f559ec"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text yes, paper no: normal publish, no 4.10 branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed: 653 entries, latest chairside chairside-59 keys type,id,title,caption,hashtags,keywords,page_url,pillar; PILLARS read"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type chairside (founder: \u00ab\u0645\u062a\u0646 \u0648\u06cc\u0632\u06cc\u062a\u0647 \u0686\u06cc\u0631\u0633\u0627\u06cc\u062f\u00bb)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number chairside-60 (max 59 + 1, no gap)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "full text supplied in founder message; title supplied: \u00ab\u0631\u0648\u06a9\u0634 \u06a9\u0648\u062a\u0627\u0647\u200c\u062a\u0631 \u0627\u0632 \u0641\u06cc\u0646\u06cc\u0634\u200c\u0644\u0627\u06cc\u0646\u061b \u0639\u0627\u0645\u0644 \u0628\u0648\u06cc \u0628\u062f\u00bb"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5 de-AI pass: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (0 rewrites)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: one clinical photo attached (121550.jpg) -> cs60-1.webp; no audio/video"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no paper file attached: 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "DES basket 1 COMMENTARY: founder own visit narration, no DOI/PubMed/references block"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (visit write-up, no question post)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "M2 answered: 3 questions approved (Q3 edited per founder); Pulse: agent title-only line; written at 5.6"
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "not LiteCast: general steps apply"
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
          "template chairside/chairside-59.html (git diff --quiet clean)"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside-60.html cloned from chairside-59 + patched (title/caption/meta/JSON-LD/dates/image/body), toggle marker kept, presentation_lint clean; 4 author headings numbered, 1 tip box (no label, heading \u0646\u06a9\u062a\u0647\u200c\u06cc \u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc above), 1 key frame"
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
          "pillar fixed-pros / subtopic failures (crown margin short of finish line, remake = fixed-pros failure; competing crowns-onlays, treatment-planning/comprehensive-diagnosis: failure is the subject)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/fixed-pros/ (cloned 4.9 links of chairside-59 removed before fill)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: added \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f6\u06f0 \u2014 \u0631\u0648\u06a9\u0634 \u06a9\u0648\u062a\u0627\u0647\u200c\u062a\u0631 \u0627\u0632 \u0641\u06cc\u0646\u06cc\u0634\u200c\u0644\u0627\u06cc\u0646\u061b \u0639\u0627\u0645\u0644 \u0628\u0648\u06cc \u0628\u062f\u00bb at top (git diff +1)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "all dates 2026-11-29 (datePublished=dateModified=lastReviewed, trustline)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-59.html OK"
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
          "DES COMMENTARY 15/E, FULL_TEXT, page own text via des_commentary_block.py; isolated claude -p --tools \"\" model claude-opus-5-5, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c\u2026; des_repair usable, 0 repairs, 0 unverified; verify_publish --des-text ok; item 4 from chairside/index.html declaration; fidelity [null] (basket 1)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room 48 pages; 0 qualifying (microleakage, freshly-cut-dentin, dentinal-tubules borderline: not linked; subgingival-margin/deep-margin-elevation not in room list = at cap/no section)"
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
          "4.8: 1 inline link applied: \u00ab\u0631\u0648\u06a9\u0634 \u0628\u0647 \u0645\u0648\u0642\u0639\u06cc\u062a \u0646\u0647\u0627\u06cc\u06cc \u062e\u0648\u062f \u0646\u0631\u0633\u06cc\u062f\u0647 \u0628\u0627\u0634\u062f\u00bb -> /chairside/chairside-37.html (incomplete seating, same concept). Skipped borderline: \u0633\u0645\u0627\u0646 \u06a9\u0631\u062f\u0646->glossary/dental-cement, \u062d\u0633\u0627\u0633\u06cc\u062a->dentinal-tubules, \u0631\u0627\u062f\u06cc\u0648\u06af\u0631\u0627\u0641\u06cc->insight-23, \u0633\u0648\u0646\u062f->insight-118, \u0641\u06cc\u0646\u06cc\u0634\u200c\u0644\u0627\u06cc\u0646->insight-18"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 3 free slots filled: chairside-37 (\u062a\u0627\u0648\u0627\u0646 \u0646\u0634\u0633\u062a \u0646\u0627\u0642\u0635 \u0631\u0648\u06a9\u0634), insight-102 (\u0627\u0644\u06af\u0648\u06cc \u0633\u0645\u0627\u0646 \u0648 \u062a\u0637\u0627\u0628\u0642 \u0645\u0627\u0631\u062c\u06cc\u0646), chairside-12 (\u0641\u0627\u0635\u0644\u0647\u200c\u06cc \u0641\u06cc\u0646\u06cc\u0634\u200c\u0644\u0627\u06cc\u0646 \u0627\u0632 \u0645\u0627\u0631\u062c\u06cc\u0646 \u0631\u0648\u06a9\u0634); skipped by cap: insight-23, metanotes/meta-9, share-64; related_cap 5/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4 authored DefinedTerms #flashcards-c1..c4 in plus/faq-corpus.json (no FAQ-derived; not near-copies of FAQ answers)"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "FAQPage 3 Q, all binary standalone (no deixis), verdicts \u062e\u06cc\u0631/\u062e\u06cc\u0631/\u0628\u0644\u0647; 4.12-\u0628: written at 5.6"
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
          "tags (all reused, 0 minted): #\u0648\u06cc\u0632\u06cc\u062a #\u062a\u0639\u0648\u06cc\u0636_\u0631\u0648\u06a9\u0634 #\u0645\u0627\u0631\u062c\u06cc\u0646_\u0631\u0648\u06a9\u0634 #\u062a\u0637\u0627\u0628\u0642_\u0645\u0627\u0631\u062c\u06cc\u0646\u0627\u0644 #\u0646\u0634\u0633\u062a_\u0646\u0627\u0642\u0635 #\u062a\u062d\u0648\u06cc\u0644_\u0631\u0648\u06a9\u0634 #\u0641\u06cc\u0646\u06cc\u0634_\u0644\u0627\u06cc\u0646; decision tag #\u062a\u0639\u0648\u06cc\u0636_\u0631\u0648\u06a9\u0634; specific \u226410: \u062a\u0639\u0648\u06cc\u0636_\u0631\u0648\u06a9\u0634 6, \u0645\u0627\u0631\u062c\u06cc\u0646_\u0631\u0648\u06a9\u0634 8, \u062a\u0637\u0627\u0628\u0642_\u0645\u0627\u0631\u062c\u06cc\u0646\u0627\u0644 4, \u0646\u0634\u0633\u062a_\u0646\u0627\u0642\u0635 6, \u062a\u062d\u0648\u06cc\u0644_\u0631\u0648\u06a9\u0634 8; --reach NOT REACHABLE (every tag \u22654 pages, no more specific resolved concept): reported"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry chairside-60 appended at end of array, key set/order = chairside-59; hashtag_ref --sync, --check OK, build_cabinet_papers --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar fixed-pros/failures (existing subtopic, no new); capsule /pillar/fixed-pros/ matches"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "placed: fixed-pros after insight/insight-58, failure-troubleshooting after insight/insight-58 (semantic: natural-tooth crown margin failure + remake); not placed: implant-prosthetic (tool STRONG but case is a natural tooth, not implant), treatment-planning/esthetic/operative/post-and-core/digital borderline; coverage 1.53/item (baseline 1.38). 4.12-\u0628: 3 approved questions written r-78a239e4 r-83e62fc8 r-ccbd5c46, validate_exam_questions 0 errors"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundles continuing fixed-pros/failure-troubleshooting: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside/ folder)"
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
      "chairside/chairside-60.html",
      "chairside/cs60-1.webp",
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
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-60.html, chairside/cs60-1.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
