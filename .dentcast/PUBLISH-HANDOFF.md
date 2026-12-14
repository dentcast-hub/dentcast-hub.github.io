# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "notecast/episode-47"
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
    "content_id": "notecast/episode-47",
    "context": {
      "approvals": [
        {
          "decision": "\u0627\u062b\u0631 \u0641\u0631\u0648\u0644\u061b \u0646\u06af\u0627\u0647\u06cc \u062a\u0627\u0632\u0647 \u0628\u0647 \u06cc\u06a9 \u0686\u0627\u0644\u0634 \u0642\u062f\u06cc\u0645\u06cc",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u062e\u0644\u0627\u0635\u0647\u200c\u0627\u06cc \u0627\u0632 \u062f\u0646\u062a\u200c\u06a9\u0633\u062a \u0628\u0631 \u0627\u0633\u0627\u0633 \u0645\u0642\u0627\u0644\u0647\u0654 \u0645\u0631\u0648\u0631\u06cc Jotkowitz \u0648 \u0647\u0645\u06a9\u0627\u0631\u0627\u0646 (\u06f2\u06f0\u06f1\u06f0) \u062f\u0631 British Dental Journal\u061b \u0639\u0648\u0627\u0645\u0644 \u0645\u0633\u062a\u0642\u06cc\u0645 \u0648 \u063a\u06cc\u0631\u0645\u0633\u062a\u0642\u06cc\u0645 \u0627\u062b\u0631 \u0641\u0631\u0648\u0644\u060c \u0627\u0632 \u0627\u0631\u062a\u0641\u0627\u0639 \u0648 \u0636\u062e\u0627\u0645\u062a \u062f\u06cc\u0648\u0627\u0631\u0647\u200c\u06cc \u0639\u0627\u062c\u06cc \u062a\u0627 \u067e\u0627\u0631\u0634\u06cc\u0644 \u0641\u0631\u0648\u0644 \u0648 \u0646\u06cc\u0631\u0648\u0647\u0627\u06cc \u0644\u062a\u0631\u0627\u0644.",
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
          "decision": "founder approved all three drafted questions verbatim (\u00ab\u0647\u0631 \u0633\u0647 \u0633\u0624\u0627\u0644 \u062a\u0623\u06cc\u06cc\u062f\u00bb)",
          "evidence": [
            "chat 2026-12-14 founder reply"
          ],
          "kind": "m2_exam_questions"
        },
        {
          "answer": "\u0627\u0635\u0644\u0627\u062d \u06a9\u0646",
          "kind": "fidelity_founder_decision_v1",
          "units": [
            "u30"
          ]
        },
        {
          "evidence": [
            "first paragraph of notecast/episode-47.html"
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
                "C.4.13: DES v3.7 SOURCE: FULL_TEXT from attached PDF (pdf_source_text.py over column-cropped copy; conclusion pinned, PDF conclusion truncated mid-sentence), claude -p opus (modelUsage claude-opus-5-5), spec sha256 709be964\u2026; des_repair: 1 extra key dropped, 0 UNVERIFIED; score 4 band E AMSTAR-2 x0.3; record_guard ok; verify --des-text ok (interpretation_fa sentence 4 narrowed by agent). Stored notecast/episode-47 (sources+fidelity) and episodes/episode-47 (sources only, mirror). FIDELITY sweeper only: HIGH 98, 32/33 match, u30 ALTERED, u32 NOT_IN_SOURCE; --accept exit 0"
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
                "C.2.4: pillar fixed-pros / subtopic post-and-core (same as parent episode-47; clear fit: post & core, ferrule)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: candidates ferrule-effect (6/5 over cap), post-and-core (6/5), fiber-post (5/5 at cap); none in --glossary-room list; 0 links written",
                "C.4.8: 4.8 applied: \u0627\u062b\u0631 \u0641\u0631\u0648\u0644->/glossary/ferrule-effect.html, \u067e\u0633\u062a \u0648 \u06a9\u0648\u0631->/glossary/post-and-core.html, \u0641\u0627\u06cc\u0628\u0631 \u067e\u0633\u062a->/glossary/fiber-post.html (first occurrence, glossary-link class). Skipped borderline: \u00ab\u0627\u067e\u06cc\u0632\u0648\u062f\u0647\u0627\u06cc \u0628\u0639\u062f\u06cc\u00bb (plural, unspecific; siblings go to 4.9), \u067e\u0627\u0631\u0634\u06cc\u0644 \u0641\u0631\u0648\u0644 (no term page), \u0627\u06a9\u0644\u0648\u0698\u0646 (general use)",
                "C.4.9: 4.9: 3 links before (2 nav + audio) -> added sibling parts episodes/episode-48 \u00ab\u0641\u0631\u0648\u0644 \u2013 \u0628\u062e\u0634 \u062f\u0648\u0645\u00bb, episodes/episode-49 \u00ab\u0641\u0631\u0648\u0644 \u2013 \u0628\u062e\u0634 \u0633\u0648\u0645\u00bb; now 5/5 at cap. Not added (cap): insight-64 (same paper), chairside-27, insight-4, insight-7"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0 questions: \u00ab\u0641\u0631\u0648\u0644 \u0686\u0646\u062f \u0645\u06cc\u0644\u06cc\u200c\u0645\u062a\u0631 \u06a9\u0627\u0641\u06cc\u0647\u061f\u00bb \u00ab\u062f\u06cc\u0648\u0627\u0631\u0647 \u0646\u0627\u0632\u06a9\u200c\u062a\u0631 \u0627\u0632 \u06f1 \u0645\u06cc\u0644 \u0641\u0631\u0648\u0644 \u062d\u0633\u0627\u0628 \u0645\u06cc\u0634\u0647\u061f\u00bb \u00ab\u067e\u0627\u0631\u0634\u06cc\u0644 \u0641\u0631\u0648\u0644 \u0628\u0647\u062a\u0631 \u0627\u0632 \u0647\u06cc\u0686\u06cc\u0647\u061f\u00bb \u00abpartial ferrule \u0642\u062f\u0627\u0645\u06cc\u00bb \u00ab\u0627\u06a9\u0644\u0648\u0698\u0646 \u0631\u0648\u06cc \u062f\u0646\u062f\u0627\u0646 \u067e\u0633\u062a\u200c\u062f\u0627\u0631\u00bb. Reused 8 canonical tags, 0 minted: #\u062e\u0644\u0627\u0635\u0647_\u0627\u067e\u06cc\u0632\u0648\u062f(series) #\u0641\u0631\u0648\u0644 #\u067e\u0633\u062a_\u0648_\u06a9\u0648\u0631 #\u062f\u0646\u062f\u0627\u0646_\u0627\u0646\u062f\u0648\u0634\u062f\u0647 (umbrella/mid) #\u062f\u06cc\u0648\u0627\u0631\u0647_\u0646\u0627\u0632\u06a9(\u00ab\u062f\u06cc\u0648\u0627\u0631\u0647\u200c\u0627\u06cc \u06a9\u0647 \u06a9\u0645\u062a\u0631 \u0627\u0632 \u06cc\u06a9 \u0645\u06cc\u0644\u06cc\u200c\u0645\u062a\u0631\u2026\u00bb) #\u0646\u0628\u0648\u062f_\u0641\u0631\u0648\u0644(decision: \u00ab\u2026\u0646\u0633\u0628\u062a \u0628\u0647 \u0646\u0628\u0648\u062f \u0641\u0631\u0648\u0644 \u0646\u062a\u06cc\u062c\u0647\u200c\u06cc \u0628\u0647\u062a\u0631\u06cc\u2026\u00bb) #\u062a\u062f\u0627\u062e\u0644_\u0627\u06a9\u0644\u0648\u0632\u0627\u0644\u06cc/#\u067e\u0627\u0631\u0627\u0641\u0627\u0646\u06a9\u0634\u0646(\u00ab\u062a\u062f\u0627\u062e\u0644\u0627\u062a \u0627\u06a9\u0644\u0648\u0632\u0627\u0644\u06cc \u0648 \u067e\u0627\u0631\u0627\u0641\u0627\u0646\u06a9\u0634\u0646 \u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u0646\u062f\u2026\u00bb). --reach REACHABLE (#\u0646\u0628\u0648\u062f_\u0641\u0631\u0648\u0644 3/3, #\u062a\u062f\u0627\u062e\u0644_\u0627\u06a9\u0644\u0648\u0632\u0627\u0644\u06cc 4/4). --sync + --check OK. Paper P2108 reachable byTag[\u0641\u0631\u0648\u0644] position 3 (no bridge edit); build_cabinet_papers rebuilt (linked_episodes change), --check OK"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry notecast id 47 appended at array end; key set = notecast 46; pillar fixed-pros/post-and-core"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: pathways: post-and-core after episodes/episode-47 (twin, index 24); biomimetic after episodes/episode-49 (series end; tool refused inside run). Not placed: fixed-pros, treatment-planning (would be 3rd full pathway). coverage 1.52/item (baseline 1.38). 4.12-\u0628: 3 founder-approved questions written r-11aea022 r-b057e350 r-7fc7d49d; validate_exam_questions 0 errors",
                "C.5.6-b: bundle-post-core: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f4 twin: episodes/episode-47 already in bundle)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /notecast/episode-47.html"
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
          "pack.txt sha from pack.json; read top to bottom"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase0: text (Docs artifact 843e932d) + paper PDF attached -> normal publish + 4.10"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed: latest notecast id 46 key set; parent episode-47 fixed-pros/post-and-core; PILLARS live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type notecast (request: \u00ab\u0646\u0648\u062a\u06a9\u0633\u062a \u0631\u0648 \u0645\u0646\u062a\u0634\u0631 \u06a9\u0646\u00bb)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "number 47: notecast max 46 +1; parent episodes/episode-47 (Ferrule part 1)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text: Docs artifact 843e932d rev 1 (founder doc \u00ab\u0646\u0648\u062a\u200c\u06a9\u0633\u062a \u0686\u0647\u0644\u200c\u0648\u0647\u0641\u062a\u0645 | \u0627\u062b\u0631 \u0641\u0631\u0648\u0644\u00bb)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (0 rewrites)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "audio from sibling episodes/episode-47.html: https://episodes.s3.ir-thr-at1.arvanstorage.ir/dentcast47%20.mp3?versionId= ; no image field on notecast-46 template use"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "paper attached: RethinkingFerrule.pdf sha256 ddf863463ab34921aecc1acb2721bea748f86e96e0a9b4f2b5549166f2ac0f35 (private input, not in repo)"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 2 RESEARCH: attached paper DOI 10.1038/sj.bdj.2010.580 (from PDF)"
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
          "Pulse: agent title-only line (standing acceptance); M2: 3 questions approved verbatim"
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
          "template notecast/episode-46.html (git diff --quiet clean)"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cloned 46 -> notecast/episode-47.html; body = founder doc text verbatim (signature lines map to template author-note); presentation: tip box around occlusion paragraph, labelless bottom box under author heading \u062c\u0645\u0639\u200c\u0628\u0646\u062f\u06cc; presentation_lint clean; toggle marker kept"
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
          "pillar fixed-pros / subtopic post-and-core (same as parent episode-47; clear fit: post & core, ferrule)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "capsules \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/fixed-pros/ + audio capsule episodes/episode-47"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "notecast/index.html hand-maintained: row \u00ab\u062e\u0644\u0627\u0635\u0647\u0654 \u0627\u067e\u06cc\u0632\u0648\u062f \u06f4\u06f7 \u2014 \u2026\u00bb added on top"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates: datePublished/dateModified/lastReviewed/trustline = 2026-12-14"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- notecast/episode-46.html OK"
        ],
        "id": "C.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "episodes/episode-47.html: added ep-related-link to /notecast/episode-47.html (shape from episode-46)"
        ],
        "id": "C.4.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "neither side scored; credit Anna Jotkowitz -> doi.org/10.1038/sj.bdj.2010.580 on notecast (.author) and episodes/episode-47 (.author + CSS before \u0645\u062d\u062a\u0648\u0627\u06cc \u0645\u0631\u062a\u0628\u0637); DES record mirrored to episodes/episode-47 at C.4.13 (DES only, no fidelity)"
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
          "paper already filed: drive_id 1EBjjalF6jvLimmqEI-3sivbLfHZ2kahg (cabinet Post & core, parent 1vezMZFjLK8H8t4VwVkzm6rE0CzDldv4I); no upload. Founder rename request: Drive connector capability canEdit=false -> not performed, reported to founder"
        ],
        "id": "C.4.10.1",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "catalog P2108 (DOI 10.1038/sj.bdj.2010.580) already present: appended notecast/episode-47 to linked_episodes (json_append, +2/-1); steps 1-7,9 skipped per step 0 (enrichment row exists); step 8 reachability at C.5.0"
        ],
        "id": "C.4.10.2",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "DOI+first author from PDF (DOI line p1, correspondence Dr Anna Jotkowitz) and catalog; credit .author \u00ab\u0645\u0646\u0628\u0639 \u0639\u0644\u0645\u06cc:\u00bb Anna Jotkowitz -> https://doi.org/10.1038/sj.bdj.2010.580 on notecast/episode-47 (template convention), mirrored to episode"
        ],
        "id": "C.4.10.3",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "DES v3.7 SOURCE: FULL_TEXT from attached PDF (pdf_source_text.py over column-cropped copy; conclusion pinned, PDF conclusion truncated mid-sentence), claude -p opus (modelUsage claude-opus-5-5), spec sha256 709be964\u2026; des_repair: 1 extra key dropped, 0 UNVERIFIED; score 4 band E AMSTAR-2 x0.3; record_guard ok; verify --des-text ok (interpretation_fa sentence 4 narrowed by agent). Stored notecast/episode-47 (sources+fidelity) and episodes/episode-47 (sources only, mirror). FIDELITY sweeper only: HIGH 98, 32/33 match, u30 ALTERED, u32 NOT_IN_SOURCE; --accept exit 0"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: candidates ferrule-effect (6/5 over cap), post-and-core (6/5), fiber-post (5/5 at cap); none in --glossary-room list; 0 links written"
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
          "4.8 applied: \u0627\u062b\u0631 \u0641\u0631\u0648\u0644->/glossary/ferrule-effect.html, \u067e\u0633\u062a \u0648 \u06a9\u0648\u0631->/glossary/post-and-core.html, \u0641\u0627\u06cc\u0628\u0631 \u067e\u0633\u062a->/glossary/fiber-post.html (first occurrence, glossary-link class). Skipped borderline: \u00ab\u0627\u067e\u06cc\u0632\u0648\u062f\u0647\u0627\u06cc \u0628\u0639\u062f\u06cc\u00bb (plural, unspecific; siblings go to 4.9), \u067e\u0627\u0631\u0634\u06cc\u0644 \u0641\u0631\u0648\u0644 (no term page), \u0627\u06a9\u0644\u0648\u0698\u0646 (general use)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 3 links before (2 nav + audio) -> added sibling parts episodes/episode-48 \u00ab\u0641\u0631\u0648\u0644 \u2013 \u0628\u062e\u0634 \u062f\u0648\u0645\u00bb, episodes/episode-49 \u00ab\u0641\u0631\u0648\u0644 \u2013 \u0628\u062e\u0634 \u0633\u0648\u0645\u00bb; now 5/5 at cap. Not added (cap): insight-64 (same paper), chairside-27, insight-4, insight-7"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: 6 DefinedTerms #flashcards-c1..c6, all source faq (idx 0,1,2,3,5,6), rewritten as concept cards; faq 4 (posterior lateral forces, decision-shaped) skipped"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: 7 FAQ in plus/faq-corpus.json; 4 binary (q1 \u062e\u06cc\u0631, q3 \u062e\u06cc\u0631, q4 \u0628\u0644\u0647, q5 \u062e\u06cc\u0631) verdict-first; 3 open; no deixis. 4.12-\u0628: written at 5.6"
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
          "5.0 questions: \u00ab\u0641\u0631\u0648\u0644 \u0686\u0646\u062f \u0645\u06cc\u0644\u06cc\u200c\u0645\u062a\u0631 \u06a9\u0627\u0641\u06cc\u0647\u061f\u00bb \u00ab\u062f\u06cc\u0648\u0627\u0631\u0647 \u0646\u0627\u0632\u06a9\u200c\u062a\u0631 \u0627\u0632 \u06f1 \u0645\u06cc\u0644 \u0641\u0631\u0648\u0644 \u062d\u0633\u0627\u0628 \u0645\u06cc\u0634\u0647\u061f\u00bb \u00ab\u067e\u0627\u0631\u0634\u06cc\u0644 \u0641\u0631\u0648\u0644 \u0628\u0647\u062a\u0631 \u0627\u0632 \u0647\u06cc\u0686\u06cc\u0647\u061f\u00bb \u00abpartial ferrule \u0642\u062f\u0627\u0645\u06cc\u00bb \u00ab\u0627\u06a9\u0644\u0648\u0698\u0646 \u0631\u0648\u06cc \u062f\u0646\u062f\u0627\u0646 \u067e\u0633\u062a\u200c\u062f\u0627\u0631\u00bb. Reused 8 canonical tags, 0 minted: #\u062e\u0644\u0627\u0635\u0647_\u0627\u067e\u06cc\u0632\u0648\u062f(series) #\u0641\u0631\u0648\u0644 #\u067e\u0633\u062a_\u0648_\u06a9\u0648\u0631 #\u062f\u0646\u062f\u0627\u0646_\u0627\u0646\u062f\u0648\u0634\u062f\u0647 (umbrella/mid) #\u062f\u06cc\u0648\u0627\u0631\u0647_\u0646\u0627\u0632\u06a9(\u00ab\u062f\u06cc\u0648\u0627\u0631\u0647\u200c\u0627\u06cc \u06a9\u0647 \u06a9\u0645\u062a\u0631 \u0627\u0632 \u06cc\u06a9 \u0645\u06cc\u0644\u06cc\u200c\u0645\u062a\u0631\u2026\u00bb) #\u0646\u0628\u0648\u062f_\u0641\u0631\u0648\u0644(decision: \u00ab\u2026\u0646\u0633\u0628\u062a \u0628\u0647 \u0646\u0628\u0648\u062f \u0641\u0631\u0648\u0644 \u0646\u062a\u06cc\u062c\u0647\u200c\u06cc \u0628\u0647\u062a\u0631\u06cc\u2026\u00bb) #\u062a\u062f\u0627\u062e\u0644_\u0627\u06a9\u0644\u0648\u0632\u0627\u0644\u06cc/#\u067e\u0627\u0631\u0627\u0641\u0627\u0646\u06a9\u0634\u0646(\u00ab\u062a\u062f\u0627\u062e\u0644\u0627\u062a \u0627\u06a9\u0644\u0648\u0632\u0627\u0644\u06cc \u0648 \u067e\u0627\u0631\u0627\u0641\u0627\u0646\u06a9\u0634\u0646 \u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u0646\u062f\u2026\u00bb). --reach REACHABLE (#\u0646\u0628\u0648\u062f_\u0641\u0631\u0648\u0644 3/3, #\u062a\u062f\u0627\u062e\u0644_\u0627\u06a9\u0644\u0648\u0632\u0627\u0644\u06cc 4/4). --sync + --check OK. Paper P2108 reachable byTag[\u0641\u0631\u0648\u0644] position 3 (no bridge edit); build_cabinet_papers rebuilt (linked_episodes change), --check OK"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry notecast id 47 appended at array end; key set = notecast 46; pillar fixed-pros/post-and-core"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar fixed-pros/post-and-core in live PILLARS; capsule /pillar/fixed-pros/ matches"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathways: post-and-core after episodes/episode-47 (twin, index 24); biomimetic after episodes/episode-49 (series end; tool refused inside run). Not placed: fixed-pros, treatment-planning (would be 3rd full pathway). coverage 1.52/item (baseline 1.38). 4.12-\u0628: 3 founder-approved questions written r-11aea022 r-b057e350 r-7fc7d49d; validate_exam_questions 0 errors"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundle-post-core: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f4 twin: episodes/episode-47 already in bundle)"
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
      "episodes/episode-47.html",
      "index.html",
      "notecast/episode-47.html",
      "notecast/index.html",
      "plus/cabinet-papers.json",
      "plus/cabinet-search.json",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_full_catalog.json, episodes/episode-47.html, index.html, notecast/episode-47.html, notecast/index.html, plus/cabinet-papers.json, plus/cabinet-search.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
