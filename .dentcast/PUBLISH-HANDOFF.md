# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-77"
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
    "content_id": "chairside/chairside-77",
    "context": {
      "approvals": [
        {
          "decision": "\u06af\u06cc\u0631 \u063a\u0630\u0627\u06cc\u06cc \u062f\u0627\u06cc\u0646\u0627\u0645\u06cc\u06a9 (Dynamic Food Impaction) \u0628\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646 \u06f7 \u0648 \u0639\u0642\u0644\u061b \u0686\u0631\u0627 \u0628\u0633\u062a\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a \u062c\u0648\u0627\u0628 \u0646\u0645\u06cc\u200c\u062f\u0647\u062f\u061f",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u063a\u0630\u0627 \u0645\u0648\u0642\u0639 \u062c\u0648\u06cc\u062f\u0646 \u0628\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646 \u06f7 \u0648 \u062f\u0646\u062f\u0627\u0646 \u0639\u0642\u0644 \u067e\u0627\u06cc\u06cc\u0646 \u06af\u06cc\u0631 \u0645\u06cc\u200c\u06a9\u0631\u062f \u0648 \u0644\u062b\u0647 \u0631\u0627 \u0645\u0644\u062a\u0647\u0628 \u06a9\u0631\u062f\u0647 \u0628\u0648\u062f. \u062f\u0646\u062f\u0627\u0646 \u0639\u0642\u0644 \u067e\u0627\u06cc\u06cc\u0646 \u0622\u0646\u062a\u0627\u06af\u0648\u0646\u06cc\u0633\u062a \u0646\u062f\u0627\u0631\u062f \u0648 \u062f\u0646\u062f\u0627\u0646 \u0628\u0627\u0644\u0627 \u0645\u062b\u0644 \u0648\u062c \u0622\u0646 \u0631\u0627 \u06a9\u0646\u0627\u0631 \u0645\u06cc\u200c\u0632\u0646\u062f\u060c \u0628\u0631\u0627\u06cc \u0647\u0645\u06cc\u0646 \u0628\u0633\u062a\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a \u0628\u0627 \u062a\u0631\u0645\u06cc\u0645 \u062c\u0648\u0627\u0628 \u0646\u0645\u06cc\u200c\u062f\u0647\u062f.",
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
            "founder chat reply to M2"
          ],
          "founder_words": "\u0646\u06cc\u0627\u0632 \u0628\u0647 \u0633\u0648\u0627\u0644 \u0646\u062f\u0627\u0631\u0647 \u0645\u0646\u062a\u0634\u0631\u0634 \u06a9\u0646",
          "kind": "exam_questions_founder_answer_v1"
        },
        {
          "evidence": [
            "first paragraph of chairside/chairside-77.html"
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
                "C.4.13: COMMENTARY DES: des_commentary_block.py -> claude -p isolated empty dir, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9, model claude-opus-5-5; des_repair 0 repairs 0 unverified; score 15 band E; verify --des-text ok; record_guard ok; Part3(6) interpretation sentence 1 narrowed; no fidelity (basket 1)"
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
                "C.2.4: pillar treatment-planning / subtopic comprehensive-diagnosis (finding the real pain source and root cause behind failed treatments); competitor extraction-vs-preservation rejected: extraction is consequence, not the question"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room listed 43 terms with room; none semantically related to food impaction/contacts/third molar; 0 linked",
                "C.4.8: 4.8: strong: \u00abFood Impaction\u00bb (technical, first occurrence) -> /episodes/episode-163.html; skipped borderline: \u06a9\u0627\u0646\u062a\u06a9\u062a -> episode-121-1 (generic contact management), insight-73 (crown contact, not this mechanism); no glossary term fits",
                "C.4.9: 4.9: 3 free slots filled: episode-163 (food impaction with closed contact), episode-164 (its part 2, other causes), chairside-62 (food impaction visit); skipped: insight-73, meta-25 (contact opening mid-arch), episode-121-1; related_cap 5/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0: questions: \u063a\u0630\u0627 \u0628\u06cc\u0646 \u06f7 \u0648 \u0639\u0642\u0644 \u06af\u06cc\u0631 \u0645\u06cc\u200c\u06a9\u0646\u0647 \u0686\u06cc\u06a9\u0627\u0631 \u06a9\u0646\u0645 / \u0686\u0631\u0627 \u0628\u0627 \u0628\u0633\u062a\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a \u0628\u0627\u0632 food impaction \u062f\u0627\u0631\u0647 / \u0639\u0642\u0644 \u067e\u0627\u06cc\u06cc\u0646 \u0628\u062f\u0648\u0646 \u0622\u0646\u062a\u0627\u06af\u0648\u0646\u06cc\u0633\u062a \u0631\u0648 \u0628\u06a9\u0634\u0645 / \u062f\u0631\u062f \u0644\u062b\u0647 \u067e\u0634\u062a \u06f7 \u0627\u0632 \u06a9\u062c\u0627\u0633\u062a. reused canonical: #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc (series) #\u06af\u06cc\u0631_\u063a\u0630\u0627\u06cc\u06cc (\u00ab\u063a\u0630\u0627 \u0645\u0648\u0642\u0639 \u062c\u0648\u06cc\u062f\u0646 ... \u06af\u06cc\u0631 \u0645\u06cc\u200c\u06a9\u0631\u062f\u00bb) #\u0645\u0648\u0644\u0631_\u0633\u0648\u0645 (\u00ab\u062f\u0646\u062f\u0627\u0646 \u0639\u0642\u0644 \u067e\u0627\u06cc\u06cc\u0646 \u0627\u06a9\u0644\u0648\u0698\u0646 \u0646\u062f\u0627\u0631\u062f...\u00bb) #\u06a9\u0627\u0646\u062a\u06a9\u062a_\u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644 (\u00ab\u0628\u0633\u062a\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a \u062c\u0648\u0627\u0628 \u0646\u0645\u06cc\u200c\u062f\u0647\u062f\u00bb) #\u06a9\u0634\u06cc\u062f\u0646_\u062f\u0646\u062f\u0627\u0646 (\u00ab\u067e\u06cc\u0634\u0646\u0647\u0627\u062f \u0645\u0646 \u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u0639\u0642\u0644 \u067e\u0627\u06cc\u06cc\u0646 \u0628\u0648\u062f\u00bb) #\u062a\u0634\u062e\u06cc\u0635_\u0627\u0641\u062a\u0631\u0627\u0642\u06cc (\u00ab\u062f\u0631\u062f \u0628\u06cc\u0645\u0627\u0631 \u0627\u0632 \u0644\u062b\u0647 \u0628\u0648\u062f \u0648 \u0628\u0647 \u067e\u0648\u0633\u06cc\u062f\u06af\u06cc \u0631\u0628\u0637\u06cc \u0646\u062f\u0627\u0634\u062a\u00bb); 0 minted; composition ok; reach REACHABLE via #\u0645\u0648\u0644\u0631_\u0633\u0648\u0645 rank 4/4; --sync, --check OK, cabinet --check OK; template has no chip row"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry chairside-77 appended at array end, key set/order identical to chairside-76; diff 36 lines"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: 5.6: placed STRONG in treatment-planning and fixed-pros after episodes/episode-164 (food impaction series run end), no milestone; failure-troubleshooting STRONG but would be 3rd full pathway -> not placed (reported); coverage 1.53/item (baseline 1.38). 4.12-\u0628: 0 rows written, founder answered \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644 at M2",
                "C.5.6-b: 5.6-\u0628: candidate bundle-crown-prep -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside folder)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-77.html"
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
          "readpack pack.txt 1803 lines read once; manifest pack.json"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder artifact doc), paper no -> normal publish, no paper branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed: 690 entries, 76 chairside, latest chairside-76 key set type/id/title/caption/hashtags/keywords/page_url/pillar"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q1 type: chairside (\u0648\u06cc\u0632\u06cc\u062a), founder said \u00ab\u06cc\u0647 \u0648\u06cc\u0632\u06cc\u062a\u00bb"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q2 number: chairside-77 (max 76 + 1)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3 text: founder Claude Doc artifact 85c91b7c (rev 3), 6 blocks + headings"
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
          "Q4 media: 3 founder images (2 intraoral photos, 1 panoramic crop), no names visible; to cs77-1..3.webp"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper attached"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: basket 1 COMMENTARY, founder own case, no identifier cited"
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
          "M2: founder answered \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb (\u0646\u06cc\u0627\u0632 \u0628\u0647 \u0633\u0648\u0627\u0644 \u0646\u062f\u0627\u0631\u0647 \u0645\u0646\u062a\u0634\u0631\u0634 \u06a9\u0646); no M1 (no open facts)"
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
        "reason": "LiteCast branch only; category chairside",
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
          "template chairside/chairside-76.html (previous chairside page), must stay byte-unchanged"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside-77.html cloned from chairside-76 via assert-count patch; body = founder text verbatim, 3 figures, 1 dc-key, 1 unlabeled dc-box under author heading; presentation_lint clean; lang toggle marker present"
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
          "pillar treatment-planning / subtopic comprehensive-diagnosis (finding the real pain source and root cause behind failed treatments); competitor extraction-vs-preservation rejected: extraction is consequence, not the question"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dc-related-section with \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/treatment-planning/ capsules (2 of 5)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f7\u06f7 \u2014 \u2026\u00bb added on top, git diff 1 line"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "all dates 2026-12-14: datePublished/dateModified/lastReviewed + visible trustline"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-76.html passes"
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
          "COMMENTARY DES: des_commentary_block.py -> claude -p isolated empty dir, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9, model claude-opus-5-5; des_repair 0 repairs 0 unverified; score 15 band E; verify --des-text ok; record_guard ok; Part3(6) interpretation sentence 1 narrowed; no fidelity (basket 1)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room listed 43 terms with room; none semantically related to food impaction/contacts/third molar; 0 linked"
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
          "4.8: strong: \u00abFood Impaction\u00bb (technical, first occurrence) -> /episodes/episode-163.html; skipped borderline: \u06a9\u0627\u0646\u062a\u06a9\u062a -> episode-121-1 (generic contact management), insight-73 (crown contact, not this mechanism); no glossary term fits"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 3 free slots filled: episode-163 (food impaction with closed contact), episode-164 (its part 2, other causes), chairside-62 (food impaction visit); skipped: insight-73, meta-25 (contact opening mid-arch), episode-121-1; related_cap 5/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: 3 authored DefinedTerms #flashcards-c1..c3 (dynamic food impaction, role of opposing occlusion, pain source), not near-copies of FAQ answers"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 3 binary Qs, standalone (no deixis), answers open \u062e\u06cc\u0631/\u0628\u0644\u0647/\u0628\u0644\u0647; 3 scored. 4.12-\u0628: written at 5.6 (founder: \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644)"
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
          "5.0: questions: \u063a\u0630\u0627 \u0628\u06cc\u0646 \u06f7 \u0648 \u0639\u0642\u0644 \u06af\u06cc\u0631 \u0645\u06cc\u200c\u06a9\u0646\u0647 \u0686\u06cc\u06a9\u0627\u0631 \u06a9\u0646\u0645 / \u0686\u0631\u0627 \u0628\u0627 \u0628\u0633\u062a\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a \u0628\u0627\u0632 food impaction \u062f\u0627\u0631\u0647 / \u0639\u0642\u0644 \u067e\u0627\u06cc\u06cc\u0646 \u0628\u062f\u0648\u0646 \u0622\u0646\u062a\u0627\u06af\u0648\u0646\u06cc\u0633\u062a \u0631\u0648 \u0628\u06a9\u0634\u0645 / \u062f\u0631\u062f \u0644\u062b\u0647 \u067e\u0634\u062a \u06f7 \u0627\u0632 \u06a9\u062c\u0627\u0633\u062a. reused canonical: #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc (series) #\u06af\u06cc\u0631_\u063a\u0630\u0627\u06cc\u06cc (\u00ab\u063a\u0630\u0627 \u0645\u0648\u0642\u0639 \u062c\u0648\u06cc\u062f\u0646 ... \u06af\u06cc\u0631 \u0645\u06cc\u200c\u06a9\u0631\u062f\u00bb) #\u0645\u0648\u0644\u0631_\u0633\u0648\u0645 (\u00ab\u062f\u0646\u062f\u0627\u0646 \u0639\u0642\u0644 \u067e\u0627\u06cc\u06cc\u0646 \u0627\u06a9\u0644\u0648\u0698\u0646 \u0646\u062f\u0627\u0631\u062f...\u00bb) #\u06a9\u0627\u0646\u062a\u06a9\u062a_\u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644 (\u00ab\u0628\u0633\u062a\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a \u062c\u0648\u0627\u0628 \u0646\u0645\u06cc\u200c\u062f\u0647\u062f\u00bb) #\u06a9\u0634\u06cc\u062f\u0646_\u062f\u0646\u062f\u0627\u0646 (\u00ab\u067e\u06cc\u0634\u0646\u0647\u0627\u062f \u0645\u0646 \u06a9\u0634\u06cc\u062f\u0646 \u062f\u0646\u062f\u0627\u0646 \u0639\u0642\u0644 \u067e\u0627\u06cc\u06cc\u0646 \u0628\u0648\u062f\u00bb) #\u062a\u0634\u062e\u06cc\u0635_\u0627\u0641\u062a\u0631\u0627\u0642\u06cc (\u00ab\u062f\u0631\u062f \u0628\u06cc\u0645\u0627\u0631 \u0627\u0632 \u0644\u062b\u0647 \u0628\u0648\u062f \u0648 \u0628\u0647 \u067e\u0648\u0633\u06cc\u062f\u06af\u06cc \u0631\u0628\u0637\u06cc \u0646\u062f\u0627\u0634\u062a\u00bb); 0 minted; composition ok; reach REACHABLE via #\u0645\u0648\u0644\u0631_\u0633\u0648\u0645 rank 4/4; --sync, --check OK, cabinet --check OK; template has no chip row"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry chairside-77 appended at array end, key set/order identical to chairside-76; diff 36 lines"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar treatment-planning/comprehensive-diagnosis exists in PILLARS; capsule href /pillar/treatment-planning/ matches"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6: placed STRONG in treatment-planning and fixed-pros after episodes/episode-164 (food impaction series run end), no milestone; failure-troubleshooting STRONG but would be 3rd full pathway -> not placed (reported); coverage 1.53/item (baseline 1.38). 4.12-\u0628: 0 rows written, founder answered \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644 at M2"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6-\u0628: candidate bundle-crown-prep -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside folder)"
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
      "chairside/chairside-77.html",
      "chairside/cs77-1.webp",
      "chairside/cs77-2.webp",
      "chairside/cs77-3.webp",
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
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-77.html, chairside/cs77-1.webp, chairside/cs77-2.webp, chairside/cs77-3.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
