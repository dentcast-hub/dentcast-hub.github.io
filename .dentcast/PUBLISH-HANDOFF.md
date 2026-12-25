# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "litecast/lite-CAST55"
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
    "category": "litecast",
    "content_id": "litecast/lite-CAST55",
    "context": {
      "approvals": [
        {
          "decision": "\u0641\u0644\u0648\u0634\u06cc\u067e \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc \u0686\u06cc\u0633\u062a \u0648 \u0686\u0647 \u062a\u0641\u0627\u0648\u062a\u06cc \u0628\u0627 \u062a\u062e\u0635\u0635 \u062f\u0627\u0631\u062f\u061f",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0641\u0644\u0648\u0634\u06cc\u067e \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc \u0686\u06cc\u0633\u062a\u061f \u062a\u0641\u0627\u0648\u062a \u062a\u062e\u0635\u0635\u060c \u0641\u0644\u0648\u0634\u06cc\u067e \u062f\u0627\u0646\u0634\u06af\u0627\u0647\u06cc \u0648 \u0641\u0644\u0648\u0634\u06cc\u067e \u0627\u0646\u062c\u0645\u0646\u06cc \u0648 \u0646\u062d\u0648\u0647 \u062a\u0634\u062e\u06cc\u0635 \u0645\u062f\u0631\u06a9 \u062a\u062e\u0635\u0635 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u0627\u0646 \u0631\u0627 \u0628\u0647 \u0632\u0628\u0627\u0646 \u0633\u0627\u062f\u0647 \u0628\u062e\u0648\u0627\u0646\u06cc\u062f.",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "caption",
          "status": "confirmed"
        },
        {
          "decision": "agent-authored lead kept",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "authored-intro",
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
          "from_step": "C.2",
          "kind": "dependency_invalidation_v1",
          "reason": "Initial script assertion matched template comment containing <article>, page had not been patched; correcting erroneous advance before any delivery",
          "superseded": {
            "approvals": [],
            "delivery": [],
            "inputs": [],
            "steps": [
              {
                "evidence": [
                  "Cloned 54 byte-preserving; body exact approved text, numbered presentation markers and disclaimer; title/caption all surfaces, MedicalWebPage and BreadcrumbList, canonical .ir and no hreflang, date 2026-12-25; presentation lint clean"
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
                "reason": null,
                "status": "started"
              },
              {
                "evidence": [],
                "id": "C.0.6",
                "module": "03-litecast-and-page.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.2.4",
                "module": "04-taxonomy-and-navigation.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.2.5",
                "module": "04-taxonomy-and-navigation.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.2.6",
                "module": "04-taxonomy-and-navigation.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.3",
                "module": "04-taxonomy-and-navigation.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4",
                "module": "04-taxonomy-and-navigation.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.5",
                "module": "04-taxonomy-and-navigation.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.5-b",
                "module": "04-taxonomy-and-navigation.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.6",
                "module": "04-taxonomy-and-navigation.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.10.1",
                "module": "06-paper-ingestion.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.10.2",
                "module": "06-paper-ingestion.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.10.3",
                "module": "06-paper-ingestion.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.13",
                "module": "08-des-fidelity.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.7",
                "module": "05-semantic-linking.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.7-b",
                "module": "05-semantic-linking.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.8",
                "module": "05-semantic-linking.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.9",
                "module": "05-semantic-linking.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.11",
                "module": "07-flashcards-and-quiz.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.12",
                "module": "07-flashcards-and-quiz.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.4.14",
                "module": "09-challenge.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.5.0",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.5",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.5.5",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.5.6",
                "module": "10-brain-and-pathways.md",
                "reason": null,
                "status": "pending"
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
          "evidence": [
            "first paragraph of litecast/lite-CAST55.html"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "agent_authored",
          "source_ref": "lead paragraph written by the agent (module 03)"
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
                "C.4.13 skipped: LiteCast \u062e\u0627\u0631\u062c \u0627\u0632 \u0627\u06a9\u0648\u0633\u06cc\u0633\u062a\u0645 \u062a\u062e\u0635\u0635\u06cc DES/Fidelity"
              ],
              "scope": "scientific",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "C.4.14 skipped: ordinary article not challenge"
              ],
              "scope": "challenge",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "C.2.4 skipped: LiteCast isolated, no pillar"
              ],
              "scope": "taxonomy",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "C.4.7 skipped: LiteCast isolation, no glossary backlinks",
                "C.4.8 skipped: LiteCast own inline step 0.5 completed",
                "C.4.9 skipped: LiteCast own related step 0.6 completed"
              ],
              "scope": "links",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "C.5.0: Reuse canonical #\u0627\u0646\u062a\u062e\u0627\u0628_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 #\u0641\u0644\u0648\u0634\u06cc\u067e_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc; exact library concept verified; REACHABLE. Questions: \u0641\u0644\u0648\u0634\u06cc\u067e \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc \u0686\u06cc\u0647\u061f \u0641\u0631\u0642 \u062a\u062e\u0635\u0635 \u0648 \u0641\u0644\u0648\u0634\u06cc\u067e \u0627\u0646\u062c\u0645\u0646\u06cc \u0686\u06cc\u0647\u061f \u0686\u0637\u0648\u0631 \u0628\u0641\u0647\u0645\u06cc\u0645 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 \u0645\u062a\u062e\u0635\u0635 \u0627\u0633\u062a\u061f \u0622\u06cc\u0627 \u0641\u0644\u0648\u0634\u06cc\u067e \u0628\u0627\u0644\u0627\u062a\u0631 \u0627\u0632 \u062a\u062e\u0635\u0635 \u0627\u0633\u062a\u061f No irrelevant implant or cosmetic tags; no mint"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: LightGlossary appended one entry with exact title/caption and keywords, existing entries unchanged; 22-line append; hashtag sync zero updates, --check OK, cabinet index check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6 skipped: LiteCast patient education no pathways and no exam",
                "C.5.6-b skipped: LiteCast no bundle"
              ],
              "scope": "pathways",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /litecast/lite-CAST55.html"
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
          "Read complete verified litecast publication pack 1563 lines, main 7c90492, API branch created and exact ref checked"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u062a\u0646 \u062a\u0623\u06cc\u06cc\u062f\u0634\u062f\u0647 \u0628\u0631\u0627\u06cc \u0645\u062e\u0627\u0637\u0628 \u063a\u06cc\u0631 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u060c \u067e\u06cc\u067e\u0631 \u0636\u0645\u06cc\u0645\u0647 \u0646\u06cc\u0633\u062a\u060c LiteCast \u0645\u0633\u06cc\u0631 \u0645\u0633\u062a\u0642\u06cc\u0645"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "lite-glossary 54 entries, exact template entry litecast-54, next 55, no media field; related 49,50,51,54"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "category LiteCast requested explicitly"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next id litecast-55, latest 54, no gap allocation"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Founder approved exact SEO draft and meta description in current chat"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u062a\u0646 \u0631\u0648\u0627\u0646 \u0648 \u0633\u0627\u062f\u0647 \u0627\u0633\u062a\u060c \u062a\u063a\u06cc\u06cc\u0631 \u0633\u0628\u06a9\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "LiteCast \u0642\u0627\u0644\u0628 54 \u0648 \u0631\u06a9\u0648\u0631\u062f \u0622\u062e\u0631 \u0631\u0633\u0627\u0646\u0647 \u0646\u062f\u0627\u0631\u062f\u061b \u0645\u062a\u0646 \u0628\u062f\u0648\u0646 \u0631\u0633\u0627\u0646\u0647"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no attached paper; official institutional information already verified; LiteCast has no paper branch"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": "LiteCast \u062e\u0627\u0631\u062c \u0627\u0632 DES/Fidelity",
        "status": "skipped"
      },
      {
        "evidence": [
          "ordinary patient-facing article, not Challenge"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": "LiteCast \u0628\u062f\u0648\u0646 \u0622\u0632\u0645\u0648\u0646 \u062a\u062e\u0635\u0635\u06cc",
        "status": "skipped"
      },
      {
        "evidence": [
          "LiteCast isolation, source lite-glossary, no specialist ecosystem"
        ],
        "id": "C.0",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "live LightGlossary latest exact schema type/id/title/caption/hashtags/keywords/page_url; append new entry at 5.0 after tags"
        ],
        "id": "C.0.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "No specialist links, no pillar glossary or score"
        ],
        "id": "C.0.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "template lite-CAST54 on disk, same shape and .ir identity"
        ],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "only LiteCast paths and tags, Pulse; no specialist derivatives"
        ],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "template locked litecast/lite-CAST54.html untouched; previous page .ir canonical, no EN mirror or hreflang"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Corrected clone 54 byte-preserving; body exact approved text, numbered presentation markers and disclaimer; title/caption all surfaces, MedicalWebPage and BreadcrumbList, canonical .ir and no hreflang, date 2026-12-25; presentation lint clean"
        ],
        "id": "C.2",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "One strong inline link system lookup to lite-CAST51; avoided implying affiliation with named associations or attaching generic fellowship to arbitrary specific one"
        ],
        "id": "C.0.5",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4 strong links from LightGlossary: 54,50,49,51, 4/5 budget; no generic or unrelated associations, no specialist capsules"
        ],
        "id": "C.0.6",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": "LiteCast isolated, no pillar",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": "LiteCast no specialist capsules; own 0.6",
        "status": "skipped"
      },
      {
        "evidence": [
          "Static LiteCast landing index inserted new exact title as first list item; diff one added line"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Verified datePublished/dateModified/lastReviewed and trustline 2026-12-25, no stale date, .ir canonical"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet template passed; prior content remains unchanged"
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
        "evidence": [],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": "LiteCast \u062e\u0627\u0631\u062c \u0627\u0632 \u0627\u06a9\u0648\u0633\u06cc\u0633\u062a\u0645 \u062a\u062e\u0635\u0635\u06cc DES/Fidelity",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.7",
        "module": "05-semantic-linking.md",
        "reason": "LiteCast isolation, no glossary backlinks",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.7-b",
        "module": "05-semantic-linking.md",
        "reason": "not glossary publish",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": "LiteCast own inline step 0.5 completed",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": "LiteCast own related step 0.6 completed",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": "LiteCast no flashcards",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.12",
        "module": "07-flashcards-and-quiz.md",
        "reason": "LiteCast no specialist FAQ",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.4.14",
        "module": "09-challenge.md",
        "reason": "ordinary article not challenge",
        "status": "skipped"
      },
      {
        "evidence": [
          "Reuse canonical #\u0627\u0646\u062a\u062e\u0627\u0628_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 #\u0641\u0644\u0648\u0634\u06cc\u067e_\u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc #\u0622\u06af\u0627\u0647\u06cc_\u062f\u0631\u0645\u0627\u0646\u06cc; exact library concept verified; REACHABLE. Questions: \u0641\u0644\u0648\u0634\u06cc\u067e \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc \u0686\u06cc\u0647\u061f \u0641\u0631\u0642 \u062a\u062e\u0635\u0635 \u0648 \u0641\u0644\u0648\u0634\u06cc\u067e \u0627\u0646\u062c\u0645\u0646\u06cc \u0686\u06cc\u0647\u061f \u0686\u0637\u0648\u0631 \u0628\u0641\u0647\u0645\u06cc\u0645 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9 \u0645\u062a\u062e\u0635\u0635 \u0627\u0633\u062a\u061f \u0622\u06cc\u0627 \u0641\u0644\u0648\u0634\u06cc\u067e \u0628\u0627\u0644\u0627\u062a\u0631 \u0627\u0632 \u062a\u062e\u0635\u0635 \u0627\u0633\u062a\u061f No irrelevant implant or cosmetic tags; no mint"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "LightGlossary appended one entry with exact title/caption and keywords, existing entries unchanged; 22-line append; hashtag sync zero updates, --check OK, cabinet index check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": "LiteCast has no pillar",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": "LiteCast patient education no pathways and no exam",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.5.6-b",
        "module": "10-brain-and-pathways.md",
        "reason": "LiteCast no bundle",
        "status": "skipped"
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
      "dentcast-hashtag-reference.json",
      "index.html",
      "litecast/index.html",
      "litecast/lite-CAST55.html",
      "litecast/lite-glossary.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-hashtag-reference.json, index.html, litecast/index.html, litecast/lite-CAST55.html, litecast/lite-glossary.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
