# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-81"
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
    "content_id": "chairside/chairside-81",
    "context": {
      "approvals": [
        {
          "decision": "\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0642\u062f\u0627\u0645 \u0628\u0627\u0644\u0627 \u062f\u0631 \u0628\u06cc\u0645\u0627\u0631 \u062f\u06cc\u067e\u200c\u0628\u0627\u06cc\u062a: \u0642\u0628\u0644 \u0627\u0632 \u062c\u0631\u0627\u062d\u06cc \u0686\u0647 \u0686\u06cc\u0632\u06cc \u0631\u0627 \u0628\u0627\u06cc\u062f \u0645\u0634\u062e\u0635 \u06a9\u0631\u062f\u061f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u062f\u06cc\u067e\u200c\u0628\u0627\u06cc\u062a \u0642\u0631\u0627\u0631 \u0627\u0633\u062a \u0628\u0647\u200c\u062c\u0627\u06cc \u0628\u0631\u06cc\u062c \u0642\u062f\u06cc\u0645\u06cc \u0642\u062f\u0627\u0645 \u0641\u06a9 \u0628\u0627\u0644\u0627 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0628\u06af\u06cc\u0631\u062f \u0648 \u062c\u0631\u0627\u062d \u0642\u0628\u0644 \u0627\u0632 \u062c\u0631\u0627\u062d\u06cc \u0646\u0638\u0631 \u067e\u0631\u0648\u062a\u0632\u06cc \u062e\u0648\u0627\u0633\u062a. \u0628\u0647\u200c\u062c\u0627\u06cc \u0627\u0641\u0632\u0627\u06cc\u0634 VD\u060c \u0641\u0636\u0627\u06cc \u0644\u0627\u0632\u0645 \u0628\u0631\u0627\u06cc \u0631\u0648\u06a9\u0634\u200c\u0647\u0627\u06cc \u067e\u06cc\u0686\u200c\u0634\u0648\u0646\u062f\u0647 \u0631\u0648\u06cc \u062a\u0627\u06cc\u200c\u0628\u06cc\u0633 \u0628\u0627 \u0639\u0645\u0642 \u0648 \u0645\u062d\u0644 \u062f\u0631\u0633\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062a\u0623\u0645\u06cc\u0646 \u0645\u06cc\u200c\u0634\u0648\u062f.",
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
          "attached_paper": "no",
          "challenge": "no",
          "des_basket": "commentary",
          "input": {
            "ref": "artifact:074549ab-28bc-47fc-a086-a33a9c55a2ad@rev29",
            "sha256": "652e17e9a0a591e401f4e38a60229176c1c860a250280c88189646ec2717bba2"
          },
          "kind": "intake_v1",
          "m2": "2 exam questions approved verbatim by founder in chat: \u00ab\u0647\u0631 \u062f\u0648 \u0633\u0624\u0627\u0644 \u062a\u0627\u06cc\u06cc\u062f\u00bb",
          "media": "3 founder photos cropped/levelled to cs81-1..3.webp, EXIF stripped",
          "number": 81,
          "pillar": "implantology/restoration-design (prosthetically driven implant depth and position; precedent chairside-79); competitor surgical-planning",
          "q3_5": "no AI tells; only whitespace normalization (double spaces, missing space after period in paragraph 2)",
          "title_from": "founder (doc h1)",
          "type": "chairside"
        },
        {
          "evidence": [
            "first paragraph of chairside/chairside-81.html"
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
                "C.4.13: DES COMMENTARY: block by des_commentary_block.py; isolated claude -p --tools \"\" model claude-opus-5-5, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9; des_repair usable, 0 repairs, 0 unverified; score 15 band E; verify_publish --des-text ok; Part 3(6) both interpretation_fa sentences supported; stored plus/des-scores.json (+56 lines); no fidelity (basket 1)"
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
                "C.2.4: pillar implantology / subtopic restoration-design (prosthetically driven implant depth and position for screw-retained Ti-base crowns; precedent chairside-79); competitor implantology/surgical-planning recorded"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room listed 43 terms with room; strong related terms ti-base, screw-retained, vertical-dimension-of-occlusion, emergence-profile are at cap (not listed) -> 0 back-links; platform-switch borderline/unrelated, skipped",
                "C.4.8: 4.8 applied: \u00ab\u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc (VD)\u00bb -> /glossary/vertical-dimension-of-occlusion.html; \u00ab\u067e\u06cc\u0686\u200c\u0634\u0648\u0646\u062f\u0647\u00bb -> /glossary/screw-retained.html; \u00ab\u062a\u0627\u06cc\u200c\u0628\u06cc\u0633 (Ti-base)\u00bb -> /glossary/ti-base.html (first occurrences, technical sense). Skipped borderline: emergence-profile (concept described, term not used), platform-switch (unrelated), brain entries (left to 4.9)",
                "C.4.9: 4.9: 3 free slots filled strongest first: insight/insight-10 (anterior implant space in deep bite), sharehub/share-53 (lower anteriors leave no room; OVD vs incisal adjustment), episodes/episode-104 (Ti-Base abutments part 1). Considered, not added (no slot / weaker): episode-105, chairside-79, insight-43, insight-66, insight-12"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0 questions: \u00ab\u062a\u0648 \u062f\u06cc\u067e \u0628\u0627\u06cc\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0642\u062f\u0627\u0645\u06cc \u0631\u0648 \u0686\u0642\u062f\u0631 \u0639\u0645\u06cc\u0642 \u0628\u0630\u0627\u0631\u0645\u061f\u00bb \u00ab\u0628\u0631\u0627\u06cc \u062c\u0627\u06cc \u0631\u0648\u06a9\u0634 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0642\u062f\u0627\u0645\u06cc \u062a\u0648 \u062f\u06cc\u067e \u0628\u0627\u06cc\u062a VD \u0631\u0648 \u0632\u06cc\u0627\u062f \u06a9\u0646\u0645\u061f\u00bb \u00ab\u067e\u0648\u0632\u06cc\u0634\u0646 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0628\u0631\u0627\u06cc \u0631\u0648\u06a9\u0634 \u067e\u06cc\u0686\u06cc \u0642\u062f\u0627\u0645\u06cc \u06a9\u062c\u0627 \u0628\u0627\u0634\u0647\u061f\u00bb \u00abTi-base \u062a\u0648 \u062f\u06cc\u067e \u0628\u0627\u06cc\u062a \u062c\u0627 \u0646\u0645\u06cc\u0634\u0647 \u0686\u06cc\u06a9\u0627\u0631 \u06a9\u0646\u0645\u061f\u00bb. Reused canonical: #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc (series) #\u062f\u06cc\u067e_\u0628\u0627\u06cc\u062a(3) #\u062c\u0627\u06cc\u06af\u0630\u0627\u0631\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a(2) #\u067e\u0648\u0632\u06cc\u0634\u0646_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a(7) #\u062a\u06cc\u062a\u0627\u0646\u06cc\u0648\u0645_\u0628\u06cc\u0633(6) #\u0627\u0641\u0632\u0627\u06cc\u0634_VD(13) #\u0641\u0636\u0627\u06cc_\u0631\u0633\u062a\u0648\u0631\u06cc\u062a\u06cc\u0648(15); no mint. Resolving sentences: \u062f\u06cc\u067e_\u0628\u0627\u06cc\u062a/\u062a\u06cc\u062a\u0627\u0646\u06cc\u0648\u0645_\u0628\u06cc\u0633 \u00ab\u062f\u0631 \u062f\u06cc\u067e\u200c\u0628\u0627\u06cc\u062a\u060c \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627\u06cc \u0642\u062f\u0627\u0645\u06cc \u067e\u0627\u06cc\u06cc\u0646 ... \u0647\u0645\u0627\u0646 \u062c\u0627\u06cc\u06cc \u06a9\u0647 \u062a\u0627\u06cc\u200c\u0628\u06cc\u0633 \u0642\u0631\u0627\u0631 \u0645\u06cc\u200c\u06af\u06cc\u0631\u062f\u00bb\u061b \u062c\u0627\u06cc\u06af\u0630\u0627\u0631\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u00ab\u0627\u0632 \u062c\u0631\u0627\u062d \u062e\u0648\u0627\u0633\u062a\u0645 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u200c\u0647\u0627 \u0631\u0627 \u0639\u0645\u06cc\u0642\u200c\u062a\u0631 \u0628\u06af\u0630\u0627\u0631\u062f\u00bb + 3-4 mm limit\u061b \u067e\u0648\u0632\u06cc\u0634\u0646_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u00ab\u0628\u0647\u062a\u0631 \u0627\u0633\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0632\u06cc\u0631 \u0633\u06cc\u0646\u06af\u0648\u0644\u0648\u0645 \u0648 \u06a9\u0645\u06cc \u0628\u0647 \u0633\u0645\u062a \u0628\u0627\u06a9\u0627\u0644 \u0628\u0627\u0634\u062f\u00bb\u061b \u0627\u0641\u0632\u0627\u06cc\u0634_VD \u00ab...\u0627\u06cc\u0646 \u06a9\u0627\u0631 \u0645\u0646\u0637\u0642\u06cc \u0646\u06cc\u0633\u062a\u00bb\u061b \u0641\u0636\u0627\u06cc_\u0631\u0633\u062a\u0648\u0631\u06cc\u062a\u06cc\u0648 \u00ab\u0631\u0648\u0634 \u0633\u0627\u062f\u0647\u200c\u062a\u0631 \u0627\u06cc\u0646 \u0627\u0633\u062a \u06a9\u0647 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u200c\u0647\u0627 \u062f\u0631 \u0639\u0645\u0642 \u0648 \u0645\u062d\u0644 \u062f\u0631\u0633\u062a \u0642\u0631\u0627\u0631 \u0628\u06af\u06cc\u0631\u0646\u062f\u00bb. --reach REACHABLE (#\u062f\u06cc\u067e_\u0628\u0627\u06cc\u062a #4, #\u062c\u0627\u06cc\u06af\u0630\u0627\u0631\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a #3)"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry chairside-81 appended at array end via json_append (+38 lines), key set identical to chairside-80; hashtag_ref --sync (counts + reorder by count, +215/-207), --check OK, build_cabinet_papers --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: 5.6: pathway_place STRONG implant-prosthetic -> inserted after insight/insight-78 (index 108); ASK not placed: treatment-planning, fixed-pros, occlusion, implant-surgical, removable-pros, esthetic, post-and-core (borderline, conservative default); coverage 1.53 per item (baseline 1.38). 4.12-\u0628: 2 founder-approved MCQs written to plus/exam-questions.json (r-96cc916d, r-55995d42), validate_exam_questions 0 errors (12 pre-existing warnings, none for this page); drawn by implant-prosthetic",
                "C.5.6-b: bundle candidates bundle-implant-parts, bundle-implant-impression: both \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside folder is never a bundle step)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-81.html"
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
          "readpack chairside commentary isolated-call yes; pack.txt read fully (1803 lines)"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text yes, paper no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed: 80 chairside entries, latest chairside-80 key set type,id,title,caption,hashtags,keywords,page_url,pillar; PILLARS read live"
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
          "next number 81 (max 80 +1)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text from founder artifact 074549ab rev29, sha256 652e17e9"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no AI tells; whitespace-only normalization recorded"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "image field: 3 founder photos -> chairside/cs81-1..3.webp"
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
          "basket 1 COMMENTARY: founder clinical reasoning, no retrievable identifier"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (visit), not a challenge"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Pulse: agent title-only line; M2: 2 questions approved verbatim"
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
        "reason": "not LiteCast: general steps start at step 1",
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
          "template chairside/chairside-80.html; git diff --quiet passes"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cloned chairside-80 -> chairside-81 with assert-count patch; body = text of record + 3 figures; presentation: 1 dc-key, tip box (unlabelled, author label \u062c\u0645\u0639\u200c\u0628\u0646\u062f\u06cc \u0628\u0631\u0627\u06cc \u062c\u0631\u0627\u062d), bottom box \u0646\u062a\u06cc\u062c\u0647; toggle marker kept; presentation_lint clean"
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
          "pillar implantology / subtopic restoration-design (prosthetically driven implant depth and position for screw-retained Ti-base crowns; precedent chairside-79); competitor implantology/surgical-planning recorded"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dc-related-section: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/implantology/ (cloned capsule to chairside-75 removed as template content)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f8\u06f1 \u2014 <title>\u00bb added on top via read_raw/write_raw (+1 line)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates 2026-12-20: datePublished/dateModified/lastReviewed + 2 visible times"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-80.html passes"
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
          "DES COMMENTARY: block by des_commentary_block.py; isolated claude -p --tools \"\" model claude-opus-5-5, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c1d5c12fada54fe3827d112d729150368dcddc3108d343a94e2e9; des_repair usable, 0 repairs, 0 unverified; score 15 band E; verify_publish --des-text ok; Part 3(6) both interpretation_fa sentences supported; stored plus/des-scores.json (+56 lines); no fidelity (basket 1)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room listed 43 terms with room; strong related terms ti-base, screw-retained, vertical-dimension-of-occlusion, emergence-profile are at cap (not listed) -> 0 back-links; platform-switch borderline/unrelated, skipped"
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
          "4.8 applied: \u00ab\u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc (VD)\u00bb -> /glossary/vertical-dimension-of-occlusion.html; \u00ab\u067e\u06cc\u0686\u200c\u0634\u0648\u0646\u062f\u0647\u00bb -> /glossary/screw-retained.html; \u00ab\u062a\u0627\u06cc\u200c\u0628\u06cc\u0633 (Ti-base)\u00bb -> /glossary/ti-base.html (first occurrences, technical sense). Skipped borderline: emergence-profile (concept described, term not used), platform-switch (unrelated), brain entries (left to 4.9)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 3 free slots filled strongest first: insight/insight-10 (anterior implant space in deep bite), sharehub/share-53 (lower anteriors leave no room; OVD vs incisal adjustment), episodes/episode-104 (Ti-Base abutments part 1). Considered, not added (no slot / weaker): episode-105, chairside-79, insight-43, insight-66, insight-12"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: DefinedTermSet in plus/faq-corpus.json byContent[chairside/chairside-81], 5 authored terms #flashcards-c1..c5 (not FAQ near-copies); no FAQ pair converted (all decision-shaped)"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 4 binary questions, standalone (no deixis), answers open with \u062e\u06cc\u0631/\u062e\u06cc\u0631/\u0628\u0644\u0647/\u062e\u06cc\u0631; 4.12-\u0628 written at 5.6"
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
          "5.0 questions: \u00ab\u062a\u0648 \u062f\u06cc\u067e \u0628\u0627\u06cc\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0642\u062f\u0627\u0645\u06cc \u0631\u0648 \u0686\u0642\u062f\u0631 \u0639\u0645\u06cc\u0642 \u0628\u0630\u0627\u0631\u0645\u061f\u00bb \u00ab\u0628\u0631\u0627\u06cc \u062c\u0627\u06cc \u0631\u0648\u06a9\u0634 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0642\u062f\u0627\u0645\u06cc \u062a\u0648 \u062f\u06cc\u067e \u0628\u0627\u06cc\u062a VD \u0631\u0648 \u0632\u06cc\u0627\u062f \u06a9\u0646\u0645\u061f\u00bb \u00ab\u067e\u0648\u0632\u06cc\u0634\u0646 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0628\u0631\u0627\u06cc \u0631\u0648\u06a9\u0634 \u067e\u06cc\u0686\u06cc \u0642\u062f\u0627\u0645\u06cc \u06a9\u062c\u0627 \u0628\u0627\u0634\u0647\u061f\u00bb \u00abTi-base \u062a\u0648 \u062f\u06cc\u067e \u0628\u0627\u06cc\u062a \u062c\u0627 \u0646\u0645\u06cc\u0634\u0647 \u0686\u06cc\u06a9\u0627\u0631 \u06a9\u0646\u0645\u061f\u00bb. Reused canonical: #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc (series) #\u062f\u06cc\u067e_\u0628\u0627\u06cc\u062a(3) #\u062c\u0627\u06cc\u06af\u0630\u0627\u0631\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a(2) #\u067e\u0648\u0632\u06cc\u0634\u0646_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a(7) #\u062a\u06cc\u062a\u0627\u0646\u06cc\u0648\u0645_\u0628\u06cc\u0633(6) #\u0627\u0641\u0632\u0627\u06cc\u0634_VD(13) #\u0641\u0636\u0627\u06cc_\u0631\u0633\u062a\u0648\u0631\u06cc\u062a\u06cc\u0648(15); no mint. Resolving sentences: \u062f\u06cc\u067e_\u0628\u0627\u06cc\u062a/\u062a\u06cc\u062a\u0627\u0646\u06cc\u0648\u0645_\u0628\u06cc\u0633 \u00ab\u062f\u0631 \u062f\u06cc\u067e\u200c\u0628\u0627\u06cc\u062a\u060c \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627\u06cc \u0642\u062f\u0627\u0645\u06cc \u067e\u0627\u06cc\u06cc\u0646 ... \u0647\u0645\u0627\u0646 \u062c\u0627\u06cc\u06cc \u06a9\u0647 \u062a\u0627\u06cc\u200c\u0628\u06cc\u0633 \u0642\u0631\u0627\u0631 \u0645\u06cc\u200c\u06af\u06cc\u0631\u062f\u00bb\u061b \u062c\u0627\u06cc\u06af\u0630\u0627\u0631\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u00ab\u0627\u0632 \u062c\u0631\u0627\u062d \u062e\u0648\u0627\u0633\u062a\u0645 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u200c\u0647\u0627 \u0631\u0627 \u0639\u0645\u06cc\u0642\u200c\u062a\u0631 \u0628\u06af\u0630\u0627\u0631\u062f\u00bb + 3-4 mm limit\u061b \u067e\u0648\u0632\u06cc\u0634\u0646_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u00ab\u0628\u0647\u062a\u0631 \u0627\u0633\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0632\u06cc\u0631 \u0633\u06cc\u0646\u06af\u0648\u0644\u0648\u0645 \u0648 \u06a9\u0645\u06cc \u0628\u0647 \u0633\u0645\u062a \u0628\u0627\u06a9\u0627\u0644 \u0628\u0627\u0634\u062f\u00bb\u061b \u0627\u0641\u0632\u0627\u06cc\u0634_VD \u00ab...\u0627\u06cc\u0646 \u06a9\u0627\u0631 \u0645\u0646\u0637\u0642\u06cc \u0646\u06cc\u0633\u062a\u00bb\u061b \u0641\u0636\u0627\u06cc_\u0631\u0633\u062a\u0648\u0631\u06cc\u062a\u06cc\u0648 \u00ab\u0631\u0648\u0634 \u0633\u0627\u062f\u0647\u200c\u062a\u0631 \u0627\u06cc\u0646 \u0627\u0633\u062a \u06a9\u0647 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u200c\u0647\u0627 \u062f\u0631 \u0639\u0645\u0642 \u0648 \u0645\u062d\u0644 \u062f\u0631\u0633\u062a \u0642\u0631\u0627\u0631 \u0628\u06af\u06cc\u0631\u0646\u062f\u00bb. --reach REACHABLE (#\u062f\u06cc\u067e_\u0628\u0627\u06cc\u062a #4, #\u062c\u0627\u06cc\u06af\u0630\u0627\u0631\u06cc_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a #3)"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry chairside-81 appended at array end via json_append (+38 lines), key set identical to chairside-80; hashtag_ref --sync (counts + reorder by count, +215/-207), --check OK, build_cabinet_papers --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar implantology/restoration-design recorded at 2.4, matches capsule /pillar/implantology/; no new subtopic"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6: pathway_place STRONG implant-prosthetic -> inserted after insight/insight-78 (index 108); ASK not placed: treatment-planning, fixed-pros, occlusion, implant-surgical, removable-pros, esthetic, post-and-core (borderline, conservative default); coverage 1.53 per item (baseline 1.38). 4.12-\u0628: 2 founder-approved MCQs written to plus/exam-questions.json (r-96cc916d, r-55995d42), validate_exam_questions 0 errors (12 pre-existing warnings, none for this page); drawn by implant-prosthetic"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundle candidates bundle-implant-parts, bundle-implant-impression: both \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside folder is never a bundle step)"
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
      "chairside/chairside-81.html",
      "chairside/cs81-1.webp",
      "chairside/cs81-2.webp",
      "chairside/cs81-3.webp",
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
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-81.html, chairside/cs81-1.webp, chairside/cs81-2.webp, chairside/cs81-3.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
