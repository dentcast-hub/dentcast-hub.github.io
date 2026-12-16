# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-79"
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
    "content_id": "chairside/chairside-79",
    "context": {
      "approvals": [
        {
          "decision": "\u0641\u0636\u0627\u06cc \u0646\u0627\u06a9\u0627\u0641\u06cc \u0628\u0631\u0627\u06cc \u062c\u0627\u06cc\u06af\u0632\u06cc\u0646\u06cc \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627\u06cc \u06f5 \u0648 \u06f6 \u0641\u06a9 \u0628\u0627\u0644\u0627",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0641\u0636\u0627\u06cc \u0645\u0632\u06cc\u0648\u062f\u06cc\u0633\u062a\u0627\u0644 \u0646\u0627\u062d\u06cc\u0647\u200c\u06cc \u06f5 \u0648 \u06f6 \u0641\u06a9 \u0628\u0627\u0644\u0627 \u0628\u0631\u0627\u06cc \u0633\u0627\u062e\u062a \u06cc\u06a9 \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631 \u0648 \u06cc\u06a9 \u0645\u0648\u0644\u0631 \u0628\u0627 \u0627\u0628\u0639\u0627\u062f \u0637\u0628\u06cc\u0639\u06cc \u06a9\u0627\u0641\u06cc \u0646\u0628\u0648\u062f \u0648 \u0627\u06cc\u0646 \u0646\u0627\u062d\u06cc\u0647 \u0647\u0646\u06af\u0627\u0645 \u062e\u0646\u062f\u0647 \u062f\u06cc\u062f\u0647 \u0645\u06cc\u200c\u0634\u062f\u061b \u0628\u0631\u0627\u06cc \u0647\u0645\u06cc\u0646 \u0645\u0648\u0642\u0639\u06cc\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u200c\u0647\u0627 \u0628\u0627\u06cc\u062f \u0628\u0631 \u0627\u0633\u0627\u0633 \u0637\u0631\u062d \u062c\u0627\u06cc\u06af\u0632\u06cc\u0646\u06cc \u062f\u0648 \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631 \u062a\u0639\u06cc\u06cc\u0646 \u0634\u0648\u062f.",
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
            "founder message in chat: \u00ab\u0633\u0648\u0627\u0644 \u0646\u062f\u0627\u0631\u0647\u00bb with the publish request"
          ],
          "kind": "exam_questions_m2"
        },
        {
          "kind": "pillar_decision",
          "primary": "implantology",
          "reason": "the page decides implant positions from the planned prosthetic restoration (two premolars); competitor treatment-planning/replacing-missing-teeth recorded, closer match is implant restoration design",
          "subtopic": "restoration-design"
        },
        {
          "evidence": [
            "first paragraph of chairside/chairside-79.html"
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
                "C.4.13: DES COMMENTARY chairside/chairside-79: score 15 band E, FULL_TEXT, block by des_commentary_block.py; isolated claude -p, model claude-opus-5-5, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c; des_repair usable, 0 repairs, 0 unverified; verify_publish --des-text ok; interpretation_fa checked against text (both sentences supported); item 4 from chairside/index.html declaration with note; stored in plus/des-scores.json; no fidelity slot (basket 1)"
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
                "C.2.4: pillar implantology / subtopic restoration-design (semantic, competitor treatment-planning/replacing-missing-teeth)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room 43 pages with room; none relates semantically (adhesion/ceramics/cement terms; platform-switch unrelated) -> 0 back-links. Related terms smile-design / emergence-profile not in room list or borderline -> not linked",
                "C.4.8: 4.8: analyzed body; candidates smile-design (\u0644\u0628\u062e\u0646\u062f \u0628\u06cc\u0645\u0627\u0631 = everyday sense, borderline, skipped), no body phrase refers to an existing page -> 0 inline links",
                "C.4.9: 4.9: free 3 after capsules; added chairside-2 (avoid a molar in premolar position, appearance), insight-10 (space management for implant with mild enameloplasty), chairside-24 (prosthetic vision before implant surgery); borderline skipped: insight-46 (buccal cusp in smile zone), insight-53, insight-78; section at cap 5/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0: questions: \u00ab\u0641\u0636\u0627\u06cc \u06f5 \u0648 \u06f6 \u0628\u0627\u0644\u0627 \u0628\u0631\u0627\u06cc \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631 \u0648 \u0645\u0648\u0644\u0631 \u06a9\u0645\u0647 \u0686\u06cc \u0628\u0633\u0627\u0632\u0645\u061f\u00bb \u00ab\u0628\u0647\u200c\u062c\u0627\u06cc \u0645\u0648\u0644\u0631 \u062f\u0648 \u062a\u0627 \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631 \u0631\u0648\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u061f\u00bb \u00ab\u0627\u0646\u0627\u0645\u0644\u0648\u067e\u0644\u0627\u0633\u062a\u06cc \u0628\u0631\u0627\u06cc \u0641\u0636\u0627\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u00bb \u00ab\u062c\u0627\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0631\u0648 \u0628\u0631 \u0627\u0633\u0627\u0633 \u067e\u0631\u0648\u062a\u0632 \u062a\u0639\u06cc\u06cc\u0646 \u06a9\u0646\u06cc\u0645\u00bb. All reused, 0 minted: #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc #\u067e\u0648\u0632\u06cc\u0634\u0646_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a(decision; \u00ab\u0628\u0627\u06cc\u062f \u0645\u0648\u0642\u0639\u06cc\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u200c\u0647\u0627 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0637\u0631\u062d \u062c\u0627\u06cc\u06af\u0632\u06cc\u0646\u06cc \u062f\u0648 \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631 \u062a\u0639\u06cc\u06cc\u0646 \u0634\u0648\u062f\u00bb) #\u067e\u0644\u0646\u06cc\u0646\u06af_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a(\u00ab\u0627\u0632 \u0647\u0645\u0627\u0646 \u0627\u0628\u062a\u062f\u0627...\u00bb) #\u067e\u0631\u0645\u0648\u0644\u0631(\u00ab\u062f\u0648 \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631 \u0633\u0627\u062e\u062a\u0647 \u0634\u0648\u062f\u00bb) #\u0646\u0627\u062d\u06cc\u0647_\u0644\u0628\u062e\u0646\u062f(\u00ab\u0627\u06af\u0631 \u062f\u0631 \u0646\u0627\u062d\u06cc\u0647\u200c\u0627\u06cc \u06a9\u0647 \u0647\u0646\u06af\u0627\u0645 \u062e\u0646\u062f\u0647 \u062f\u06cc\u062f\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f \u062f\u0646\u062f\u0627\u0646 \u0628\u0632\u0631\u06af\u06cc \u0645\u062b\u0644 \u0645\u0648\u0644\u0631...\u00bb) #\u0627\u0646\u0627\u0645\u0644\u0648\u067e\u0644\u0627\u0633\u062a\u06cc(\u00ab\u0628\u0627 \u0645\u0642\u062f\u0627\u0631 \u06a9\u0645\u06cc \u0627\u0646\u0627\u0645\u0644\u0648\u067e\u0644\u0627\u0633\u062a\u06cc...\u00bb) #\u062c\u0627\u06cc\u06af\u0632\u06cc\u0646\u06cc_\u062f\u0646\u062f\u0627\u0646(\u00ab\u0637\u0631\u062d \u062c\u0627\u06cc\u06af\u0632\u06cc\u0646\u06cc \u062f\u0648 \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631\u00bb). reach REACHABLE (visible under #\u067e\u0631\u0645\u0648\u0644\u0631 #\u0646\u0627\u062d\u06cc\u0647_\u0644\u0628\u062e\u0646\u062f #\u0627\u0646\u0627\u0645\u0644\u0648\u067e\u0644\u0627\u0633\u062a\u06cc); --sync done; --check OK; cabinet --check OK. Template has no chip row."
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry chairside-79 appended at end of array via json_append; key set identical to chairside-78; numstat 36/0"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: 5.6: STRONG placed treatment-planning after chairside/chairside-2, implant-surgical after sharehub/share-3 (implant position decision cluster); not placed (agent cap 2): fixed-pros (STRONG 90, after insight-53), esthetic (STRONG 43), implant-prosthetic (ASK). coverage: 1.53 per item (baseline 1.38, already above before this item). 4.12-\u0628: founder M2 answer \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb -> no rows written to plus/exam-questions.json",
                "C.5.6-b: bundle candidate bundle-implant-surgery: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside folder); treatment-planning has no bundle candidate"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-79.html"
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
          "reading pack fbb23ee9c1554210 read in full"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder artifact doc b7247366, rev 59), paper file no -> normal publish, no paper branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed once: 78 chairside entries, latest chairside-78 key set [type,id,title,caption,hashtags,keywords,page_url,pillar]; template chairside/chairside-78.html; live PILLARS read"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type chairside (\u0648\u06cc\u0632\u06cc\u062a) obvious from request: founder called it a visit"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number chairside-79 (max 78 + 1, no gap)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text from founder Docs artifact b7247366 rev 59; private input sha256 767c22fed9dfdcfd2cdf95a3259f22af708cc829ef9b4e258e595e3b4d9409f2; title from doc heading without the section label \u00ab\u0648\u06cc\u0632\u06cc\u062a:\u00bb (chairside titles carry no prefix, precedent chairside-71..78)"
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
          "media: 2 founder photos attached in chat (occlusal mirror view, buccal view); no audio/video"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file attached"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8 basket 1 COMMENTARY: founder own case visit, no DOI/PubMed/references"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (visit, not a question post)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Pulse: agent title-only line (drafted at C.6). M2: founder said \u00ab\u0633\u0648\u0627\u0644 \u0646\u062f\u0627\u0631\u0647\u00bb -> \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644, recorded as decision. No M1 (no paper, no open fact)."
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
        "reason": "LiteCast branch: not LiteCast",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.1",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.2",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast only",
        "status": "skipped"
      },
      {
        "evidence": [
          "template chairside/chairside-78.html locked; git diff --quiet passes"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cloned chairside-78 -> chairside-79 with count-asserted patch: title/caption/meta/JSON-LD/dates/images replaced, body = text of record (4 founder paragraphs, unchanged) + 2 figures + one \u00ab\u0646\u062a\u06cc\u062c\u0647\u00bb box around final paragraph; toggle marker kept (1), lang-btn 0; presentation_lint clean"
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
          "pillar implantology / subtopic restoration-design (semantic, competitor treatment-planning/replacing-missing-teeth)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/implantology/ capsules"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html hand-maintained: row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f7\u06f9 \u2014 <title>\u00bb added on top (git diff 1 line)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "all dates 2026-12-16 (JSON-LD datePublished/dateModified/lastReviewed, trustline times)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-78.html passes"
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
          "DES COMMENTARY chairside/chairside-79: score 15 band E, FULL_TEXT, block by des_commentary_block.py; isolated claude -p, model claude-opus-5-5, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964f19c; des_repair usable, 0 repairs, 0 unverified; verify_publish --des-text ok; interpretation_fa checked against text (both sentences supported); item 4 from chairside/index.html declaration with note; stored in plus/des-scores.json; no fidelity slot (basket 1)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room 43 pages with room; none relates semantically (adhesion/ceramics/cement terms; platform-switch unrelated) -> 0 back-links. Related terms smile-design / emergence-profile not in room list or borderline -> not linked"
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
          "4.8: analyzed body; candidates smile-design (\u0644\u0628\u062e\u0646\u062f \u0628\u06cc\u0645\u0627\u0631 = everyday sense, borderline, skipped), no body phrase refers to an existing page -> 0 inline links"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: free 3 after capsules; added chairside-2 (avoid a molar in premolar position, appearance), insight-10 (space management for implant with mild enameloplasty), chairside-24 (prosthetic vision before implant surgery); borderline skipped: insight-46 (buccal cusp in smile zone), insight-53, insight-78; section at cap 5/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: 3 authored DefinedTerms #flashcards-c1..c3 in plus/faq-corpus.json byContent[chairside/chairside-79] (tooth form choice in visible zone, enameloplasty to make space, implant position from final prosthetic plan); none near-copy of a FAQ answer"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 3 questions, standalone (case conditions embedded, no deixis); 2 binary with verdict first (\u062e\u06cc\u0631/\u0628\u0644\u0647), 1 open (excluded from scored bank by design); 4.12-\u0628: written at 5.6"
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
          "5.0: questions: \u00ab\u0641\u0636\u0627\u06cc \u06f5 \u0648 \u06f6 \u0628\u0627\u0644\u0627 \u0628\u0631\u0627\u06cc \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631 \u0648 \u0645\u0648\u0644\u0631 \u06a9\u0645\u0647 \u0686\u06cc \u0628\u0633\u0627\u0632\u0645\u061f\u00bb \u00ab\u0628\u0647\u200c\u062c\u0627\u06cc \u0645\u0648\u0644\u0631 \u062f\u0648 \u062a\u0627 \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631 \u0631\u0648\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u061f\u00bb \u00ab\u0627\u0646\u0627\u0645\u0644\u0648\u067e\u0644\u0627\u0633\u062a\u06cc \u0628\u0631\u0627\u06cc \u0641\u0636\u0627\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u00bb \u00ab\u062c\u0627\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u0631\u0648 \u0628\u0631 \u0627\u0633\u0627\u0633 \u067e\u0631\u0648\u062a\u0632 \u062a\u0639\u06cc\u06cc\u0646 \u06a9\u0646\u06cc\u0645\u00bb. All reused, 0 minted: #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc #\u067e\u0648\u0632\u06cc\u0634\u0646_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a(decision; \u00ab\u0628\u0627\u06cc\u062f \u0645\u0648\u0642\u0639\u06cc\u062a \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u200c\u0647\u0627 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0637\u0631\u062d \u062c\u0627\u06cc\u06af\u0632\u06cc\u0646\u06cc \u062f\u0648 \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631 \u062a\u0639\u06cc\u06cc\u0646 \u0634\u0648\u062f\u00bb) #\u067e\u0644\u0646\u06cc\u0646\u06af_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a(\u00ab\u0627\u0632 \u0647\u0645\u0627\u0646 \u0627\u0628\u062a\u062f\u0627...\u00bb) #\u067e\u0631\u0645\u0648\u0644\u0631(\u00ab\u062f\u0648 \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631 \u0633\u0627\u062e\u062a\u0647 \u0634\u0648\u062f\u00bb) #\u0646\u0627\u062d\u06cc\u0647_\u0644\u0628\u062e\u0646\u062f(\u00ab\u0627\u06af\u0631 \u062f\u0631 \u0646\u0627\u062d\u06cc\u0647\u200c\u0627\u06cc \u06a9\u0647 \u0647\u0646\u06af\u0627\u0645 \u062e\u0646\u062f\u0647 \u062f\u06cc\u062f\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f \u062f\u0646\u062f\u0627\u0646 \u0628\u0632\u0631\u06af\u06cc \u0645\u062b\u0644 \u0645\u0648\u0644\u0631...\u00bb) #\u0627\u0646\u0627\u0645\u0644\u0648\u067e\u0644\u0627\u0633\u062a\u06cc(\u00ab\u0628\u0627 \u0645\u0642\u062f\u0627\u0631 \u06a9\u0645\u06cc \u0627\u0646\u0627\u0645\u0644\u0648\u067e\u0644\u0627\u0633\u062a\u06cc...\u00bb) #\u062c\u0627\u06cc\u06af\u0632\u06cc\u0646\u06cc_\u062f\u0646\u062f\u0627\u0646(\u00ab\u0637\u0631\u062d \u062c\u0627\u06cc\u06af\u0632\u06cc\u0646\u06cc \u062f\u0648 \u067e\u0631\u0647\u200c\u0645\u0648\u0644\u0631\u00bb). reach REACHABLE (visible under #\u067e\u0631\u0645\u0648\u0644\u0631 #\u0646\u0627\u062d\u06cc\u0647_\u0644\u0628\u062e\u0646\u062f #\u0627\u0646\u0627\u0645\u0644\u0648\u067e\u0644\u0627\u0633\u062a\u06cc); --sync done; --check OK; cabinet --check OK. Template has no chip row."
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry chairside-79 appended at end of array via json_append; key set identical to chairside-78; numstat 36/0"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar implantology/restoration-design in live PILLARS; capsule /pillar/implantology/ matches; no new subtopic"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6: STRONG placed treatment-planning after chairside/chairside-2, implant-surgical after sharehub/share-3 (implant position decision cluster); not placed (agent cap 2): fixed-pros (STRONG 90, after insight-53), esthetic (STRONG 43), implant-prosthetic (ASK). coverage: 1.53 per item (baseline 1.38, already above before this item). 4.12-\u0628: founder M2 answer \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb -> no rows written to plus/exam-questions.json"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundle candidate bundle-implant-surgery: \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: chairside folder); treatment-planning has no bundle candidate"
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
      "chairside/chairside-79.html",
      "chairside/cs79-1.webp",
      "chairside/cs79-2.webp",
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
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-79.html, chairside/cs79-1.webp, chairside/cs79-2.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
