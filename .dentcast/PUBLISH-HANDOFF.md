# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "plak-sefr/plak1-17"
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
    "category": "plak_sefr",
    "content_id": "plak-sefr/plak1-17",
    "context": {
      "approvals": [
        {
          "decision": "\u067e\u0644\u0627\u06a9 \u0635\u0641\u0631 \u2014 \u0633\u0627\u06cc\u062a \u0634\u0645\u0627 \u062f\u0631 \u0646\u062a\u0627\u06cc\u062c \u06af\u0648\u06af\u0644 \u0686\u06af\u0648\u0646\u0647 \u062f\u06cc\u062f\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f\u061f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0642\u0633\u0645\u062a \u06f1\u06f7: \u0639\u0646\u0648\u0627\u0646 \u0635\u0641\u062d\u0647 \u0648 \u062a\u0648\u0636\u06cc\u062d \u06a9\u0648\u062a\u0627\u0647\u06cc \u0631\u0627 \u06a9\u0647 \u0628\u06cc\u0645\u0627\u0631 \u062f\u0631 \u0646\u062a\u0627\u06cc\u062c \u06af\u0648\u06af\u0644 \u0645\u06cc\u200c\u0628\u06cc\u0646\u062f \u0628\u0634\u0646\u0627\u0633\u06cc\u062f\u061b \u0628\u0631\u0627\u06cc \u0635\u0641\u062d\u0647 \u0627\u0635\u0644\u06cc \u0648 \u0645\u0639\u0631\u0641\u06cc \u0645\u0637\u0628 \u0639\u0646\u0648\u0627\u0646 \u0648 \u062a\u0648\u0636\u06cc\u062d \u0645\u0633\u062a\u0642\u0644 \u062a\u0639\u06cc\u06cc\u0646 \u06a9\u0646\u06cc\u062f\u060c \u062a\u063a\u06cc\u06cc\u0631\u0627\u062a \u0631\u0627 \u0628\u0631\u0631\u0633\u06cc \u06a9\u0646\u06cc\u062f \u0648 \u062f\u0631\u062e\u0648\u0627\u0633\u062a \u0627\u06cc\u0646\u062f\u06a9\u0633 \u0645\u062c\u062f\u062f \u0628\u062f\u0647\u06cc\u062f.",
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
          "from_step": "C.2",
          "kind": "dependency_invalidation_v1",
          "reason": "Page clone failed assertion before file creation; previous C.2 completion was premature; reopening and verifying actual page before continuing.",
          "superseded": {
            "approvals": [],
            "delivery": [],
            "inputs": [],
            "steps": [
              {
                "evidence": [
                  "Cloned same category; founder body preserved with static numbered headings, two exact copyable prompt boxes, one verified lossless WebP at selected location; metadata dates/title/caption adapted; presentation lint clean."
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
                "evidence": [],
                "id": "C.2.4",
                "module": "04-taxonomy-and-navigation.md",
                "reason": null,
                "status": "started"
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
            "C.4.6 auto-skipped by helper for non-Promptologist, but module 04 requires Plak navigation. New part 17 previous points to 16; previous part 16 next points to 17; exact scoped edit."
          ],
          "kind": "series_nav_v1",
          "status": "confirmed"
        },
        {
          "evidence": [
            "first paragraph of plak-sefr/plak1-17.html"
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
                "C.4.13: Isolated independent DES v3.7 COMMENTARY native subagent with only canonical knowledge SHA256 709be964... and generated full text Step 0, no DOI or Fidelity owed; 12/E (4+0+3+0 plus five), repair and verify_publish --des-text pass; exact aggregate appended."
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
                "C.2.4: Live PILLARS: practice-infrastructure/site-ownership matches SEO metadata of practice website, not AI clinical use; same pillar as predecessor."
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: Reviewed glossary catalog: no web SEO metadata/search-console term. Dental implant appears solely as hypothetical page topic, not relevant to glossary backlink; zero qualifying terms.",
                "C.4.8: Applied first explicit in-body references to construction of page (plak1-12, \u0635\u0641\u062d\u0647 \u0645\u0639\u0631\u0641\u06cc \u0645\u0637\u0628) and Search Console (plak1-15, \u0633\u0631\u0686 \u06a9\u0646\u0633\u0648\u0644); no generic terms or clinical examples linked.",
                "C.4.9: Three highest relevant siblings: schema 16, Search Console 15 and creating first page 12; 2 nav capsules+3 content=5/5, no room for looser earlier Google parts."
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: Four established canonical tags (no mint); questions: patient sees what in Google? #\u062c\u0633\u062a\u062c\u0648\u067e\u0630\u06cc\u0631\u06cc_\u0645\u062d\u062a\u0648\u0627; what metadata for practice website? #\u0633\u0627\u06cc\u062a_\u0645\u0637\u0628; how request reindex? #\u0633\u0631\u0686_\u06a9\u0646\u0633\u0648\u0644; series #\u067e\u0644\u0627\u06a9_\u0635\u0641\u0631. Four tags sufficient, no unsupported extras. Reachability #4/4 Search Console; actual tag checks after brain write."
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: Appended exact same-schema brain entry to global array tail, updated tag counts; canonical hashtag/check and cabinet bridge check pass. Metadata, keywords and chips match."
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: No strong pathway: technology/website series excluded per explicit series-wide 2026-12-22 decision, part 16 no path/no exam confirmation; candidate clinical matches lexical only. Registered content-specific exclusion; no exam bank write.",
                "C.5.6-b: Bundle check: no full pathway memberships, zero candidate bundles; Plak Sefr folder excluded by type gate."
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /plak-sefr/plak1-17.html"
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
          "Canonical readpack: category plak_sefr, no attached paper, no Challenge, COMMENTARY; source pack read."
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Founder supplied full text and one screenshot, not a research paper; ordinary direct publication."
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Brain parsed; latest part plak1-16; schema/type and live PILLARS verified."
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Explicit founder selection: \u067e\u0644\u0627\u06a9 \u0635\u0641\u0631, type plak_sefr."
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Explicit part 17; verified latest existing part 16."
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Complete founder-supplied Persian text from message; attached screenshot in named placeholder."
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Natural explanatory Persian, no substantive style rewrite needed; preserve wording."
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Screenshot 1080x519 provided; use WebP image in indicated place."
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "No attached paper (screenshot is illustrative only)."
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "COMMENTARY: own educational explanation; no cited research or DOI."
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Ordinary instructional text, not challenge."
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "No exam questions: founder excluded Plak Sefr from learning pathways 2026-12-22 and approved no-path/no-exam for part 16; this series continues same independent site-building curriculum."
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Not LiteCast; standard Plak Sefr publication route."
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
          "Structural template plak-sefr/plak1-16.html from fresh main; git diff --quiet confirmed."
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Actual page built; founder prose preserved, 7 marked numbered headings, two exact copyable prompt boxes, verified lossless WebP at intended location; title metadata and Persian-only marker; presentation lint clean."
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
          "Live PILLARS: practice-infrastructure/site-ownership matches SEO metadata of practice website, not AI clinical use; same pillar as predecessor."
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "New page has exactly two original navigation capsules /glossary/ and /pillar/practice-infrastructure/; no inherited semantic links."
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Static ordered Plak Sefr index received one part 17 row after 16; existing order unchanged."
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "datePublished/dateModified both 2026-12-31; no other date format; canonical org and fa-IR mirror alternate checked."
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet confirms part 16 template byte unchanged through clone."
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
          "Isolated independent DES v3.7 COMMENTARY native subagent with only canonical knowledge SHA256 709be964... and generated full text Step 0, no DOI or Fidelity owed; 12/E (4+0+3+0 plus five), repair and verify_publish --des-text pass; exact aggregate appended."
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Reviewed glossary catalog: no web SEO metadata/search-console term. Dental implant appears solely as hypothetical page topic, not relevant to glossary backlink; zero qualifying terms."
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
          "Applied first explicit in-body references to construction of page (plak1-12, \u0635\u0641\u062d\u0647 \u0645\u0639\u0631\u0641\u06cc \u0645\u0637\u0628) and Search Console (plak1-15, \u0633\u0631\u0686 \u06a9\u0646\u0633\u0648\u0644); no generic terms or clinical examples linked."
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Three highest relevant siblings: schema 16, Search Console 15 and creating first page 12; 2 nav capsules+3 content=5/5, no room for looser earlier Google parts."
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Two authored atomic cards in FAQ corpus: #flashcards-c1 Title, c2 Meta Description; both derive directly from author text, independent from FAQ answers."
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Three standalone FAQ, one binary with explicit \u062e\u06cc\u0631 verdict, two open questions; FAQ/card descriptions independent; all grounded in provided body. No pathway exam."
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
          "Four established canonical tags (no mint); questions: patient sees what in Google? #\u062c\u0633\u062a\u062c\u0648\u067e\u0630\u06cc\u0631\u06cc_\u0645\u062d\u062a\u0648\u0627; what metadata for practice website? #\u0633\u0627\u06cc\u062a_\u0645\u0637\u0628; how request reindex? #\u0633\u0631\u0686_\u06a9\u0646\u0633\u0648\u0644; series #\u067e\u0644\u0627\u06a9_\u0635\u0641\u0631. Four tags sufficient, no unsupported extras. Reachability #4/4 Search Console; actual tag checks after brain write."
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Appended exact same-schema brain entry to global array tail, updated tag counts; canonical hashtag/check and cabinet bridge check pass. Metadata, keywords and chips match."
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Brain primary practice-infrastructure, subtopic site-ownership, correct existing nav capsule; no new taxonomy."
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "No strong pathway: technology/website series excluded per explicit series-wide 2026-12-22 decision, part 16 no path/no exam confirmation; candidate clinical matches lexical only. Registered content-specific exclusion; no exam bank write."
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Bundle check: no full pathway memberships, zero candidate bundles; Plak Sefr folder excluded by type gate."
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
      ".dentcast/pathway-exclusions.json",
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "index.html",
      "plak-sefr/index.html",
      "plak-sefr/plak1-16.html",
      "plak-sefr/plak1-17-google-search.webp",
      "plak-sefr/plak1-17.html",
      "plus/des-scores.json",
      "plus/faq-corpus.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/pathway-exclusions.json, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plak-sefr/index.html, plak-sefr/plak1-16.html, plak-sefr/plak1-17-google-search.webp, plak-sefr/plak1-17.html, plus/des-scores.json, plus/faq-corpus.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
