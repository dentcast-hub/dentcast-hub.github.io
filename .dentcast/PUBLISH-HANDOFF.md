# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "notecast/episode-48"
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
    "category": "notecast",
    "content_id": "notecast/episode-48",
    "context": {
      "approvals": [
        {
          "decision": "agent-authored lead kept",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)",
            "unchanged from Push 2 f96ebe92; restored from dependency_invalidation_v1 audit"
          ],
          "scope": "authored-intro",
          "status": "confirmed"
        },
        {
          "decision": "\u0637\u0628\u0642\u0647\u200c\u0628\u0646\u062f\u06cc \u0641\u0631\u0648\u0644 \u0648 \u0631\u06cc\u0633\u06a9 \u0634\u06a9\u0633\u062a \u062f\u0646\u062f\u0627\u0646",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u062e\u0644\u0627\u0635\u0647\u0654 \u0627\u067e\u06cc\u0632\u0648\u062f \u06f4\u06f8 \u062f\u0646\u062a\u200c\u06a9\u0633\u062a \u0628\u0631 \u0627\u0633\u0627\u0633 \u0645\u0642\u0627\u0644\u0647\u0654 \u0645\u0631\u0648\u0631\u06cc Jotkowitz \u0648 Samet\u061b \u0637\u0628\u0642\u0647\u200c\u0628\u0646\u062f\u06cc \u0641\u0631\u0648\u0644 \u0628\u0627 \u062a\u0648\u062c\u0647 \u0628\u0647 \u0645\u0648\u0642\u0639\u06cc\u062a \u062f\u06cc\u0648\u0627\u0631\u0647\u200c\u0647\u0627\u06cc \u0628\u0627\u0642\u06cc\u200c\u0645\u0627\u0646\u062f\u0647 \u0648 \u0634\u062f\u062a \u0646\u06cc\u0631\u0648\u0647\u0627\u06cc \u0644\u062a\u0631\u0627\u0644.",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "caption",
          "status": "confirmed"
        }
      ],
      "decisions": [
        {
          "attached_paper": "yes",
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
          "choice": "same style",
          "evidence": [
            "parent episode 48 credit CSS exact from episode 47"
          ],
          "kind": "citation_style"
        },
        {
          "from_step": "C.6",
          "kind": "dependency_invalidation_v1",
          "reason": "Run 52254135499 artifact 18032548858: C8-builder-1 update-homepage-counters.py refused MIXED_LINE_ENDINGS index.html. Base index LF only; Push 2 inserted exactly one CRLF in the new Pulse entry. Reopen C.6 only; convert that CRLF to LF, preserve all content and scientific approvals.",
          "superseded": {
            "approvals": [
              {
                "decision": "\u0637\u0628\u0642\u0647\u200c\u0628\u0646\u062f\u06cc \u0641\u0631\u0648\u0644 \u0648 \u0631\u06cc\u0633\u06a9 \u0634\u06a9\u0633\u062a \u062f\u0646\u062f\u0627\u0646",
                "evidence": [
                  "agent proposal under standing acceptance (Hard Rule 14)"
                ],
                "scope": "title",
                "status": "confirmed"
              },
              {
                "decision": "\u062e\u0644\u0627\u0635\u0647\u0654 \u0627\u067e\u06cc\u0632\u0648\u062f \u06f4\u06f8 \u062f\u0646\u062a\u200c\u06a9\u0633\u062a \u0628\u0631 \u0627\u0633\u0627\u0633 \u0645\u0642\u0627\u0644\u0647\u0654 \u0645\u0631\u0648\u0631\u06cc Jotkowitz \u0648 Samet\u061b \u0637\u0628\u0642\u0647\u200c\u0628\u0646\u062f\u06cc \u0641\u0631\u0648\u0644 \u0628\u0627 \u062a\u0648\u062c\u0647 \u0628\u0647 \u0645\u0648\u0642\u0639\u06cc\u062a \u062f\u06cc\u0648\u0627\u0631\u0647\u200c\u0647\u0627\u06cc \u0628\u0627\u0642\u06cc\u200c\u0645\u0627\u0646\u062f\u0647 \u0648 \u0634\u062f\u062a \u0646\u06cc\u0631\u0648\u0647\u0627\u06cc \u0644\u062a\u0631\u0627\u0644.",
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
            "delivery": [],
            "inputs": [],
            "steps": [
              {
                "evidence": [
                  "C.6: Pulse line and the ten-scope lock (built by close)"
                ],
                "id": "C.6",
                "module": "11-build-and-version.md",
                "reason": null,
                "status": "completed"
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
            "first paragraph of notecast/episode-48.html"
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
                "C.4.13: Full-text PDF P2108, DES 4/E exact reused from NoteCast 47 and mirrored to audio 48; independent sweeper and judge 20/20 agree; 11 matches, 9 not claims, 100 HIGH; no altered/reversed or orphan sweep (single source); --accept & --install passed; model ID UNVERIFIED"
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
                "C.2.4: Live PILLARS: fixed-pros/post-and-core; classification restoration of endodontically treated teeth"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: Strong ferrule-effect glossary at 6/5 existing cap; no backlink added; no other direct concept; unrelated dentin sealing/tubules skipped",
                "C.4.8: Inline first technical occurrence \u0641\u0631\u0648\u0644 \u2192 glossary/ferrule-effect.html; sibling source not mentioned by number; no further strong links",
                "C.4.9: 5/5 links: glossary, pillar, audio 48, NoteCast 47 and audio 49; siblings strongest; other clinical cases excluded for cap; Fidelity acceptance unchanged"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 6 canonical tags no mint; questions what ferrule wall size, lateral load, missing walls, failure risk; resolving lines u6/u7/u9/u12-u16; series tag; reachability #\u0646\u06cc\u0631\u0648\u06cc_\u0644\u062a\u0631\u0627\u0644 #2 and #\u0646\u0628\u0648\u062f_\u0641\u0631\u0648\u0644 #4; P2108 already reachable under \u0641\u0631\u0648\u0644 #4 and \u0646\u0628\u0648\u062f \u0641\u0631\u0648\u0644 #1, check passes"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: Brain appended latest NoteCast exact previous keys; no chip row in same-category template; canonical tags synced and verified"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: Post-and-core after episode-49, biomimetic after NoteCast 47; both existing 47\u201349 Ferrule family. Tool accepted actual sibling anchors; other generic episode-family candidates not placed, two pathway cap. Approved exam exact option/answer without image, validate_exam_questions 0 errors 12 existing warnings. Coverage 1.54.",
                "C.5.6-b: bundle-post-core: rejected gate 3/4, already contains same subject & audio 48; no duplicate, other full pathway bundle not added if existing ferrule coverage"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /notecast/episode-48.html"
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
          "readpack: main 5d2fcc6f; notecast, attached paper yes, research, single source, no challenge; preflight remote branch exact SHA"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Founder approved exact short text and one attached paper; NoteCast 48; ordinary publication"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Parsed brain latest NoteCast 47; parent and exact audio available; same-key template; catalog P2108 DOI; live taxonomy next"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "NoteCast"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Parent episode 48; successive after 47"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Founder-approved concise draft and B/C correction"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Natural wording; no extra content, no changes"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Exact audio from parent episode 48; no images supplied"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Attached RethinkingFerrule PDF, SHA matches cabinet P2108"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Research basket DOI 10.1038/sj.bdj.2010.580"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Ordinary NoteCast, not Challenge"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Exam question shown and approved, no illustration; message Sentinel_4412dc73c6008191bfe9f66ad56a199b"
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
        "reason": "Not LiteCast; regular NoteCast",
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
          "Template notecast/episode-47.html identified and fixed"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Clone exact NoteCast template, approved body unchanged; Persian-only toggle, date, exact audio, presentation lint pass"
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
          "Live PILLARS: fixed-pros/post-and-core; classification restoration of endodontically treated teeth"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Two navigation capsules plus required exact parent audio capsule. Initial C.2 lint audio capsule finding resolved here; rerun clean."
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Static NoteCast landing, exact sibling markup and top insertion"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "2026-12-28 across all seven date values, title and caption all surfaces, domain canonical org unchanged"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- notecast/episode-47.html exit 0"
        ],
        "id": "C.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Parent episode 48, exact related-content link from 47 convention"
        ],
        "id": "C.4.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Same verified DOI on new NoteCast and parent 48; prior 47 author credit cloned; DES mirrored during C.4.13"
        ],
        "id": "C.4.5-b",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.4.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": "Promptologist-only step",
        "status": "skipped"
      },
      {
        "evidence": [
          "Existing cabinet P2108 Drive 1EBjjalF6jvLimmqEI-3sivbLfHZ2kahg; exact SHA256 ddf863463ab34921aecc1acb2721bea748f86e96e0a9b4f2b5549166f2ac0f35 and 879206 bytes verified, Post & core; no duplicate upload"
        ],
        "id": "C.4.10.1",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "P2108 reused, appended only linked_episodes notecast/episode-48; no new paper or counter"
        ],
        "id": "C.4.10.2",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "PDF and catalog exact DOI, Anna Jotkowitz author anchor already matches; parent same credit"
        ],
        "id": "C.4.10.3",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Full-text PDF P2108, DES 4/E exact reused from NoteCast 47 and mirrored to audio 48; independent sweeper and judge 20/20 agree; 11 matches, 9 not claims, 100 HIGH; no altered/reversed or orphan sweep (single source); --accept & --install passed; model ID UNVERIFIED"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Strong ferrule-effect glossary at 6/5 existing cap; no backlink added; no other direct concept; unrelated dentin sealing/tubules skipped"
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
          "Inline first technical occurrence \u0641\u0631\u0648\u0644 \u2192 glossary/ferrule-effect.html; sibling source not mentioned by number; no further strong links"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5/5 links: glossary, pillar, audio 48, NoteCast 47 and audio 49; siblings strongest; other clinical cases excluded for cap; Fidelity acceptance unchanged"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "6 original atomic DefinedTerms authored from locked text, ids #flashcards-c1..c6; not duplicated FAQ answers"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4 standalone binary FAQ with explicit verdict and source-grounded answers; exam approved and written at C.5.6"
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
          "6 canonical tags no mint; questions what ferrule wall size, lateral load, missing walls, failure risk; resolving lines u6/u7/u9/u12-u16; series tag; reachability #\u0646\u06cc\u0631\u0648\u06cc_\u0644\u062a\u0631\u0627\u0644 #2 and #\u0646\u0628\u0648\u062f_\u0641\u0631\u0648\u0644 #4; P2108 already reachable under \u0641\u0631\u0648\u0644 #4 and \u0646\u0628\u0648\u062f \u0641\u0631\u0648\u0644 #1, check passes"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Brain appended latest NoteCast exact previous keys; no chip row in same-category template; canonical tags synced and verified"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Brain fixed-pros / post-and-core aligns live taxonomy and /pillar/fixed-pros/ capsule"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Post-and-core after episode-49, biomimetic after NoteCast 47; both existing 47\u201349 Ferrule family. Tool accepted actual sibling anchors; other generic episode-family candidates not placed, two pathway cap. Approved exam exact option/answer without image, validate_exam_questions 0 errors 12 existing warnings. Coverage 1.54."
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundle-post-core: rejected gate 3/4, already contains same subject & audio 48; no duplicate, other full pathway bundle not added if existing ferrule coverage"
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
      "dentcast_cabinet_full_catalog.json",
      "episodes/episode-48.html",
      "index.html",
      "notecast/episode-48.html",
      "notecast/index.html",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_full_catalog.json, episodes/episode-48.html, index.html, notecast/episode-48.html, notecast/index.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
