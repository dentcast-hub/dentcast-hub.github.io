# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-76"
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
    "content_id": "chairside/chairside-76",
    "context": {
      "approvals": [
        {
          "decision": "\u067e\u0648\u0633\u06cc\u062f\u06af\u06cc \u0632\u06cc\u0631 \u0627\u0633\u062a\u062e\u0648\u0627\u0646 \u062f\u0631 \u067e\u0631\u0645\u0648\u0644\u0631 \u0627\u0648\u0644 \u0628\u0627\u0644\u0627\u061b \u06a9\u0631\u0627\u0648\u0646 \u0644\u0646\u062a\u0646\u06cc\u0646\u06af\u060c \u0627\u06a9\u0633\u062a\u0631\u0648\u0698\u0646 \u06cc\u0627 \u06a9\u0634\u06cc\u062f\u0646 \u0648 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u061f",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u067e\u0648\u0633\u06cc\u062f\u06af\u06cc \u0632\u06cc\u0631 \u062a\u0631\u0645\u06cc\u0645 \u0648\u0633\u06cc\u0639 \u067e\u0631\u0645\u0648\u0644\u0631 \u0627\u0648\u0644 \u0628\u0627\u0644\u0627 \u062a\u0627 \u0633\u0637\u062d \u0627\u0633\u062a\u062e\u0648\u0627\u0646 \u0648 \u0632\u06cc\u0631 \u0622\u0646 \u0631\u0633\u06cc\u062f\u0647 \u0627\u0633\u062a. \u0628\u0631\u062f\u0627\u0634\u062a \u0627\u0633\u062a\u062e\u0648\u0627\u0646 \u0628\u0631\u0627\u06cc \u06a9\u0631\u0627\u0648\u0646 \u0644\u0646\u062a\u0646\u06cc\u0646\u06af \u0646\u0633\u0628\u062a \u062a\u0627\u062c \u0628\u0647 \u0631\u06cc\u0634\u0647 \u0631\u0627 \u0644\u0628 \u0645\u0631\u0632\u06cc \u0645\u06cc\u200c\u06a9\u0646\u062f \u0648 \u062f\u0631 \u0646\u0627\u062d\u06cc\u0647\u200c\u06cc \u0632\u06cc\u0628\u0627\u06cc\u06cc \u0628\u0647 \u0628\u0627\u0641\u062a \u0622\u0633\u06cc\u0628 \u0645\u06cc\u200c\u0632\u0646\u062f.",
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
          "decision": "treatment-planning after chairside/chairside-21; fixed-pros after insight/insight-7; failure-troubleshooting (third) not placed; bundle-crown-prep rejected gate 1 (chairside)",
          "evidence": [
            "pathway_place.py STRONG x3; --insert x2; coverage 1.52"
          ],
          "kind": "pathway_placement_v1"
        },
        {
          "from_step": "C.2",
          "kind": "dependency_invalidation_v1",
          "reason": "founder rewrote and approved the body text and asked for an SEO title; page text changes after C.4.13, so C.2 onward is re-run",
          "superseded": {
            "approvals": [],
            "delivery": [],
            "inputs": [],
            "steps": [
              {
                "evidence": [
                  "cloned chairside-75 -> chairside-76.html via patch script with count asserts; body = text of record; toggle marker present; presentation_lint clean; one dc-key frame"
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
                  "pillar treatment-planning / subtopic extraction-vs-preservation: page decides extract+implant vs crown lengthening to keep tooth; clear single fit"
                ],
                "id": "C.2.4",
                "module": "04-taxonomy-and-navigation.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "capsules \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/treatment-planning/ (cloned semantic links of chairside-75 removed)"
                ],
                "id": "C.2.5",
                "module": "04-taxonomy-and-navigation.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "chairside/index.html hand-maintained: row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f7\u06f6 \u2014 \u2026\u00bb added on top, 1 line diff"
                ],
                "id": "C.2.6",
                "module": "04-taxonomy-and-navigation.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "dates 2026-12-13 in all meta/JSON-LD/visible fields (5 occurrences)"
                ],
                "id": "C.3",
                "module": "04-taxonomy-and-navigation.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "git diff --quiet -- chairside/chairside-75.html OK"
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
                  "COMMENTARY DES: claude -p isolated, empty dir, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9, model claude-opus-5-5; des_repair applied (item-4 note dropped); score 15 band E; verify_publish --des-text exit 0; stored plus/des-scores.json chairside/chairside-76 (56 lines); no fidelity (basket 1)"
                ],
                "id": "C.4.13",
                "module": "08-des-fidelity.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "related terms crown-lengthening, ferrule-effect, biological-width: at cap (not in --glossary-room list); no other term with room relates; 0 back-links"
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
                  "inline: \u0641\u0631\u0648\u0644 -> /glossary/ferrule-effect.html, \u06a9\u0631\u0627\u0648\u0646 \u0644\u0646\u062a\u0646\u06cc\u0646\u06af -> /glossary/crown-lengthening.html (first occurrence in prose; figcaption occurrence not linked); skipped: \u0627\u06cc\u0645\u067e\u0644\u0646\u062a generic, \u0646\u0633\u0628\u062a \u062a\u0627\u062c \u0628\u0647 \u0631\u06cc\u0634\u0647 no matching term"
                ],
                "id": "C.4.8",
                "module": "05-semantic-linking.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "3 free slots filled: episode-151 (extract vs keep), insight-7 (tooth without permanent restorability), episode-75 (DME vs CL); borderline skipped: chairside-16, chairside-30, episode-47; related_cap 5/5"
                ],
                "id": "C.4.9",
                "module": "05-semantic-linking.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "4 authored DefinedTerms #flashcards-c1..c4 in plus/faq-corpus.json (not near-copies of FAQ answers); no FAQ-derived cards"
                ],
                "id": "C.4.11",
                "module": "07-flashcards-and-quiz.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "FAQPage 3 binary questions, standalone (case conditions embedded), answers open with \u0628\u0644\u0647/\u062e\u06cc\u0631; 4.12-\u0628: written at 5.6"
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
                  "reused canonical: #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc #\u06a9\u0634\u06cc\u062f\u0646_\u062f\u0646\u062f\u0627\u0646(decision) #\u0627\u0641\u0632\u0627\u06cc\u0634_\u0637\u0648\u0644_\u062a\u0627\u062c #\u0641\u0631\u0648\u0644 #\u0646\u0633\u0628\u062a_\u062a\u0627\u062c_\u0628\u0647_\u0631\u06cc\u0634\u0647(5 pages, specific) #\u067e\u0631\u0648\u06af\u0646\u0648\u0632_\u062f\u0646\u062f\u0627\u0646; no mint (#\u0627\u06a9\u0633\u062a\u0631\u0648\u0698\u0646_\u0627\u0631\u062a\u0648\u062f\u0646\u0633\u06cc absent, no corroborating page); --reach: NOT REACHABLE, list kept; --sync done, --check OK, cabinet --check OK"
                ],
                "id": "C.5.0",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "brain entry chairside-76 appended at end, key set identical to chairside-75, 32-line diff"
                ],
                "id": "C.5",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [
                  "pillar treatment-planning/extraction-vs-preservation exists in PILLARS; capsule /pillar/treatment-planning/ matches"
                ],
                "id": "C.5.5",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [],
                "id": "C.5.6",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "started"
              },
              {
                "evidence": [],
                "id": "C.5.6-b",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.6",
                "module": "11-build-and-version.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.8",
                "module": "11-build-and-version.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.7",
                "module": "11-build-and-version.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "D",
                "module": "12-english-notify-verify.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "E",
                "module": "12-english-notify-verify.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "F",
                "module": "12-english-notify-verify.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "G",
                "module": "12-english-notify-verify.md",
                "reason": null,
                "status": "pending"
              }
            ],
            "validation": []
          }
        },
        {
          "decision": "founder: \u00ab\u0633\u0648\u0627\u0644 \u0646\u062f\u0627\u0631\u0647\u00bb = \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644; no rows written to plus/exam-questions.json",
          "evidence": [
            "founder chat reply approving text, 2026-12-13"
          ],
          "kind": "exam_questions_m2"
        },
        {
          "evidence": [
            "first paragraph of chairside/chairside-76.html"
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
                "C.4.13: re-run on approved text: claude -p isolated, empty dir, system prompt des-v3.7-knowledge.md sha256 709be964\u2026e2e9, model claude-opus-5-5; des_repair: no repairs; verify --des-text exit 0; interpretation_fa checked vs text; score 15 band E; record replaced in plus/des-scores.json"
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
                "C.2.4: pillar unchanged treatment-planning/extraction-vs-preservation"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: unchanged analysis: crown-lengthening, ferrule-effect, biological-width at cap; 0 back-links",
                "C.4.8: inline links on locked text: \u0641\u0631\u0648\u0644 -> ferrule-effect, \u06a9\u0631\u0627\u0648\u0646 \u0644\u0646\u062a\u0646\u06cc\u0646\u06af -> crown-lengthening (first prose occurrence)",
                "C.4.9: section at cap 5/5: episode-151, insight-7, episode-75"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: tags unchanged and re-checked: #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc #\u06a9\u0634\u06cc\u062f\u0646_\u062f\u0646\u062f\u0627\u0646 #\u0627\u0641\u0632\u0627\u06cc\u0634_\u0637\u0648\u0644_\u062a\u0627\u062c #\u0641\u0631\u0648\u0644 #\u0646\u0633\u0628\u062a_\u062a\u0627\u062c_\u0628\u0647_\u0631\u06cc\u0634\u0647 #\u067e\u0631\u0648\u06af\u0646\u0648\u0632_\u062f\u0646\u062f\u0627\u0646; --sync, --check OK; not reachable under its tags (all tags \u22654 pages)"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain chairside-76: title updated to approved SEO title, keywords updated; key set = chairside-75"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: pathways: treatment-planning after chairside-21, fixed-pros after insight-7; failure-troubleshooting (3rd) not placed; 4.12-\u0628: founder \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644, 0 rows",
                "C.5.6-b: bundle-crown-prep: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1, chairside)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-76.html"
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
          "readpack chairside/no/no/commentary/isolated-call yes; pack.txt 1803 lines read once"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text yes (founder case narration), paper no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed: 75 chairside entries, latest chairside-75 keys type,id,title,caption,hashtags,keywords,page_url,pillar; PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type chairside (founder named \u0686\u06cc\u0631\u0633\u0627\u06cc\u062f)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "number 76 = max 75 + 1"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text: founder case narration + answers (caries under extensive restoration to/below bone; no ortho extrusion: cost, time, embrasure problems; other office said crown lasts max 2 years); agent wrote body from it"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "de-AI pass: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "image: founder radiograph -> chairside/cs76-1.webp 1600x1036"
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
          "basket 1 COMMENTARY: founder own case reasoning, no cited source"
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
          "Pulse: agent title-only line; M2 exam questions sent, answer pending (recorded pending_questions)"
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "skipped-branch: category chairside is not LiteCast"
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
          "template chairside/chairside-75.html locked; git diff --quiet passes"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "body replaced with founder-approved rewrite (two accuracy fixes he accepted: \u0627\u06a9\u0644\u0648\u0632\u0627\u0644 direction, \u0628\u0647 \u0647\u0645\u0627\u0646 \u0627\u0646\u062f\u0627\u0632\u0647); SEO title; CL/Crown lengthening/\u0627\u0641\u0632\u0627\u06cc\u0634 \u0637\u0648\u0644 \u062a\u0627\u062c in body; lint clean"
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
          "pillar unchanged treatment-planning/extraction-vs-preservation"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "capsules unchanged"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "landing row title updated"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates 2026-12-13 unchanged"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet chairside-75 OK"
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
          "re-run on approved text: claude -p isolated, empty dir, system prompt des-v3.7-knowledge.md sha256 709be964\u2026e2e9, model claude-opus-5-5; des_repair: no repairs; verify --des-text exit 0; interpretation_fa checked vs text; score 15 band E; record replaced in plus/des-scores.json"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "unchanged analysis: crown-lengthening, ferrule-effect, biological-width at cap; 0 back-links"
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
          "inline links on locked text: \u0641\u0631\u0648\u0644 -> ferrule-effect, \u06a9\u0631\u0627\u0648\u0646 \u0644\u0646\u062a\u0646\u06cc\u0646\u06af -> crown-lengthening (first prose occurrence)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "section at cap 5/5: episode-151, insight-7, episode-75"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5 authored DefinedTerms c1..c5 (c5 added for extrusion concept of approved text)"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "3 binary FAQ, standalone, verdict-first, grounded in approved text; 4.12-\u0628: founder chose \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644"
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
          "tags unchanged and re-checked: #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc #\u06a9\u0634\u06cc\u062f\u0646_\u062f\u0646\u062f\u0627\u0646 #\u0627\u0641\u0632\u0627\u06cc\u0634_\u0637\u0648\u0644_\u062a\u0627\u062c #\u0641\u0631\u0648\u0644 #\u0646\u0633\u0628\u062a_\u062a\u0627\u062c_\u0628\u0647_\u0631\u06cc\u0634\u0647 #\u067e\u0631\u0648\u06af\u0646\u0648\u0632_\u062f\u0646\u062f\u0627\u0646; --sync, --check OK; not reachable under its tags (all tags \u22654 pages)"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain chairside-76: title updated to approved SEO title, keywords updated; key set = chairside-75"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar verified, capsule matches"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways: treatment-planning after chairside-21, fixed-pros after insight-7; failure-troubleshooting (3rd) not placed; 4.12-\u0628: founder \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644, 0 rows"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundle-crown-prep: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1, chairside)"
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
      "chairside/chairside-76.html",
      "chairside/cs76-1.webp",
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
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-76.html, chairside/cs76-1.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
