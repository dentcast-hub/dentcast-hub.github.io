# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "chairside/chairside-73"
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
    "content_id": "chairside/chairside-73",
    "context": {
      "approvals": [
        {
          "decision": "\u00ab\u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646\u0645 \u062e\u0648\u0628 \u0627\u0633\u062a\u00bb\u061b \u0648\u0642\u062a\u06cc \u06a9\u0644\u0645\u0627\u062a \u0628\u06cc\u0645\u0627\u0631 \u0627\u0646\u062a\u0638\u0627\u0631\u0634 \u0631\u0627 \u0646\u0634\u0627\u0646 \u0645\u06cc\u200c\u062f\u0647\u0646\u062f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0628\u06cc\u0645\u0627\u0631 \u0628\u0631\u0627\u06cc \u062f\u0631\u0645\u0627\u0646 \u0641\u06a9 \u0628\u0627\u0644\u0627 \u0627\u0631\u062c\u0627\u0639 \u0634\u062f\u0647 \u0628\u0648\u062f \u0648 \u062f\u0631\u0645\u0627\u0646 \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646\u0634 \u0631\u0627 \u00ab\u062e\u0648\u0628\u00bb \u0645\u06cc\u200c\u062f\u0627\u0646\u0633\u062a. \u062f\u0631 \u0645\u0639\u0627\u06cc\u0646\u0647\u060c \u067e\u0644\u0646 \u0627\u06a9\u0644\u0648\u0632\u0627\u0644 \u0628\u0627\u0644\u0627\u06cc \u067e\u0631\u0648\u062a\u0632 \u062b\u0627\u0628\u062a \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646 \u0646\u0634\u0627\u0646 \u062f\u0627\u062f \u06a9\u0647 \u062f\u0631\u0645\u0627\u0646 \u0628\u0627\u06cc\u062f \u0627\u0632 \u0627\u0635\u0644\u0627\u062d \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646 \u0634\u0631\u0648\u0639 \u0634\u0648\u062f.",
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
            "founder chat reply: \u0633\u0648\u0627\u0644 \u0647\u0645 \u0646\u0645\u06cc\u062e\u0648\u0627\u062f"
          ],
          "kind": "exam_questions_m2"
        },
        {
          "kind": "pillar_decision",
          "primary": "treatment-planning",
          "reason": "visit centers on diagnosing a prior-treatment problem and resetting the treatment plan; competing occlusion/vertical-dimension (VD occupied by lower plane) is a finding, not the subject",
          "subtopic": "comprehensive-diagnosis"
        },
        {
          "decision": "1 = treatment-planning after sharehub/share-53",
          "evidence": [
            "founder chat reply: 1"
          ],
          "kind": "pathway_founder_decision"
        },
        {
          "evidence": [
            "first paragraph of chairside/chairside-73.html"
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
                "C.4.13: DES COMMENTARY: source_text via des_commentary_block.py; claude -p --system-prompt-file .dentcast/des-v3.7-knowledge.md (sha256 709be964\u2026e2e9) --tools \"\" model claude-opus-5-5; des_repair usable 0 repairs; score 12 band E; item4 from chairside/index.html declaration; Part3(6): \u00ab\u0627\u062f\u0628\u06cc\u0627\u062a\u00bb\u2192\u00ab\u0645\u0646\u0627\u0628\u0639 \u0639\u0644\u0645\u06cc\u00bb in interpretation_fa; guard ok; stored plus/des-scores.json (fidelity [null], basket 1)"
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
                "C.2.4: pillar treatment-planning / comprehensive-diagnosis (standing acceptance; alt occlusion/vertical-dimension recorded)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: 44 glossary pages with room reviewed; only bewe tangential (borderline, page does not discuss the BEWE index) -> skipped; 0 back-links",
                "C.4.8: 4.8: applied \u00ab\u0633\u0627\u06cc\u0634\u06cc\u00bb -> /glossary/tooth-wear.html (tooth-wear case, technical sense); skipped borderline \u00ab\u0641\u0636\u0627\u06cc \u0639\u0645\u0648\u062f\u06cc\u00bb -> vertical-dimension-of-occlusion (could read as interocclusal space)",
                "C.4.9: 4.9: 3 free slots filled: episode-147-5 (tooth-implant splinting, panoramic finding), insight-95 (where to start full rehab), chairside-39 (patient wish vs solution); skipped borderline: episode-154/insight-12 VD, chairside-34; related_cap 5/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0: questions: \u00ab\u067e\u0631\u0648\u062a\u0632 \u062b\u0627\u0628\u062a \u067e\u0627\u06cc\u06cc\u0646 \u067e\u0644\u0646\u0634 \u0628\u0627\u0644\u0627\u0633\u062a\u060c \u0641\u0642\u0637 \u0628\u0627\u0644\u0627 \u0631\u0648 \u062f\u0631\u0645\u0627\u0646 \u06a9\u0646\u0645\u061f\u00bb, \u00ab\u06a9\u0627\u0631 \u0642\u0628\u0644\u06cc \u0628\u06cc\u0645\u0627\u0631 \u0631\u0648 \u06a9\u06cc \u0628\u0627\u06cc\u062f \u062f\u0648\u0628\u0627\u0631\u0647 \u0628\u0633\u0627\u0632\u0645\u061f\u00bb, \u00abfull mouth rehab \u0631\u0648 \u0627\u0632 \u06a9\u062c\u0627 \u0634\u0631\u0648\u0639 \u06a9\u0646\u0645\u061f\u00bb, \u00abocclusal plane \u067e\u0627\u06cc\u06cc\u0646 \u0627\u0634\u062a\u0628\u0627\u0647\u0647 \u0686\u06cc \u06a9\u0627\u0631 \u06a9\u0646\u0645\u061f\u00bb. Reused canonical: #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc (series) #\u062a\u06a9\u0631\u0627\u0631_\u06a9\u0627\u0631 (\u00ab\u0628\u0627\u06cc\u062f \u067e\u0631\u0648\u062a\u0632 \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646 \u0628\u0631\u062f\u0627\u0634\u062a\u0647 \u0634\u0648\u062f\u00bb) #\u067e\u0644\u0627\u0646_\u0627\u06a9\u0644\u0648\u0698\u0646 (\u00ab\u067e\u0644\u0646 \u0627\u06a9\u0644\u0648\u0632\u0627\u0644 \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646 \u0646\u06cc\u0627\u0632 \u0628\u0647 \u0627\u0635\u0644\u0627\u062d \u062f\u0627\u0631\u062f\u00bb) #\u0628\u0627\u0632\u0633\u0627\u0632\u06cc_\u06a9\u0627\u0645\u0644_\u062f\u0647\u0627\u0646 (\u00ab\u067e\u06cc\u0634 \u0627\u0632 \u0634\u0631\u0648\u0639 \u0628\u0627\u0632\u0633\u0627\u0632\u06cc \u0627\u0635\u0644\u06cc\u060c \u0627\u0628\u062a\u062f\u0627 \u0628\u0627\u06cc\u062f \u0645\u0634\u06a9\u0644\u0627\u062a \u2026 \u0628\u0631\u0637\u0631\u0641 \u06a9\u0646\u06cc\u0645\u00bb) #\u0628\u0639\u062f_\u0639\u0645\u0648\u062f\u06cc (\u00ab\u0628\u062e\u0634\u06cc \u0627\u0632 \u0641\u0636\u0627\u06cc \u0639\u0645\u0648\u062f\u06cc \u0631\u0627 \u0627\u0634\u063a\u0627\u0644 \u06a9\u0631\u062f\u0647\u00bb as the reason for correction) #\u0637\u0631\u062d_\u062f\u0631\u0645\u0627\u0646 (\u00ab\u0646\u0645\u06cc\u200c\u062a\u0648\u0627\u0646 \u0641\u0642\u0637 \u0641\u06a9 \u0628\u0627\u0644\u0627 \u0631\u0627 \u062f\u0631\u0645\u0627\u0646 \u06a9\u0631\u062f\u00bb). No mint (no patient-expectation concept; singleton \u2192 keywords). Dropped as mentions: #\u0633\u0627\u06cc\u0634_\u062f\u0646\u062f\u0627\u0646 #\u0628\u0631\u06cc\u062c_\u062f\u0646\u062f\u0627\u0646_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a. --reach REACHABLE (#\u062a\u06a9\u0631\u0627\u0631_\u06a9\u0627\u0631 #3). Template has no chip row."
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry chairside-73 appended at end of array, key set = chairside-72; read_raw/json_append/write_raw, +30 lines; hashtag_ref --sync, --check OK, build_cabinet_papers --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: 5.6: all candidates ASK; founder chose treatment-planning, inserted after sharehub/share-53 (index 17); coverage 1.53 per item (baseline 1.38); 4.12-\u0628: founder \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb, nothing written to plus/exam-questions.json",
                "C.5.6-b: 5.6-\u0628: bundle candidates of treatment-planning rejected at GATE \u06f1 (chairside folder)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /chairside/chairside-73.html"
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
          "pack.txt read once (readpack chairside/no/no/commentary)"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes, paper no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed; latest chairside = chairside-72 (keys type,id,title,caption,hashtags,keywords,page_url,pillar); PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Type chairside (founder: visit write-up, \u0648\u06cc\u0632\u06cc\u062a)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Number 73 = max(72)+1, founder text heads \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f7\u06f3\u00bb"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Founder final text supplied in chat (pasted document, \u0648\u06cc\u0632\u06cc\u062a \u06f7\u06f3)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (founder-approved final text, no rewrite)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Media: 3 founder images (rest-lip photo, intraoral, panoramic); no names visible"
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
          "Q4.8: basket 1 COMMENTARY, no retrievable source cited"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc, not a challenge"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q5 Pulse: agent title-only line; Q6 M2 answered: \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644 (founder)"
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
          "Template chairside/chairside-72.html (latest chairside), must stay byte-unchanged"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Cloned chairside-72 -> chairside-73; founder text verbatim; 3 figures cs73-1..3; lang-btn -> dc-lang-toggle:off; presentation_lint clean"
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
          "pillar treatment-planning / comprehensive-diagnosis (standing acceptance; alt occlusion/vertical-dimension recorded)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/treatment-planning/ capsules (cloned 72 links removed)"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "chairside/index.html: hand-maintained row \u00ab\u0648\u06cc\u0632\u06cc\u062a \u06f7\u06f3 \u2014 \u2026\u00bb added on top (CRLF kept)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates 2026-12-09 in JSON-LD/visible trustline (datePublished=dateModified=lastReviewed)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- chairside/chairside-72.html passed"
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
          "DES COMMENTARY: source_text via des_commentary_block.py; claude -p --system-prompt-file .dentcast/des-v3.7-knowledge.md (sha256 709be964\u2026e2e9) --tools \"\" model claude-opus-5-5; des_repair usable 0 repairs; score 12 band E; item4 from chairside/index.html declaration; Part3(6): \u00ab\u0627\u062f\u0628\u06cc\u0627\u062a\u00bb\u2192\u00ab\u0645\u0646\u0627\u0628\u0639 \u0639\u0644\u0645\u06cc\u00bb in interpretation_fa; guard ok; stored plus/des-scores.json (fidelity [null], basket 1)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: 44 glossary pages with room reviewed; only bewe tangential (borderline, page does not discuss the BEWE index) -> skipped; 0 back-links"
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
          "4.8: applied \u00ab\u0633\u0627\u06cc\u0634\u06cc\u00bb -> /glossary/tooth-wear.html (tooth-wear case, technical sense); skipped borderline \u00ab\u0641\u0636\u0627\u06cc \u0639\u0645\u0648\u062f\u06cc\u00bb -> vertical-dimension-of-occlusion (could read as interocclusal space)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 3 free slots filled: episode-147-5 (tooth-implant splinting, panoramic finding), insight-95 (where to start full rehab), chairside-39 (patient wish vs solution); skipped borderline: episode-154/insight-12 VD, chairside-34; related_cap 5/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: 3 authored DefinedTerms #flashcards-c1..c3 in plus/faq-corpus.json; no FAQ pair compressed (both are decision-shaped)"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 2 binary questions (\u062e\u06cc\u0631/\u0628\u0644\u0647 verdicts), standalone, no deixis; 4.12-\u0628: founder chose \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644 (recorded at C.5.6)"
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
          "5.0: questions: \u00ab\u067e\u0631\u0648\u062a\u0632 \u062b\u0627\u0628\u062a \u067e\u0627\u06cc\u06cc\u0646 \u067e\u0644\u0646\u0634 \u0628\u0627\u0644\u0627\u0633\u062a\u060c \u0641\u0642\u0637 \u0628\u0627\u0644\u0627 \u0631\u0648 \u062f\u0631\u0645\u0627\u0646 \u06a9\u0646\u0645\u061f\u00bb, \u00ab\u06a9\u0627\u0631 \u0642\u0628\u0644\u06cc \u0628\u06cc\u0645\u0627\u0631 \u0631\u0648 \u06a9\u06cc \u0628\u0627\u06cc\u062f \u062f\u0648\u0628\u0627\u0631\u0647 \u0628\u0633\u0627\u0632\u0645\u061f\u00bb, \u00abfull mouth rehab \u0631\u0648 \u0627\u0632 \u06a9\u062c\u0627 \u0634\u0631\u0648\u0639 \u06a9\u0646\u0645\u061f\u00bb, \u00abocclusal plane \u067e\u0627\u06cc\u06cc\u0646 \u0627\u0634\u062a\u0628\u0627\u0647\u0647 \u0686\u06cc \u06a9\u0627\u0631 \u06a9\u0646\u0645\u061f\u00bb. Reused canonical: #\u0648\u06cc\u0632\u06cc\u062a #\u06a9\u06cc\u0633_\u0628\u0627\u0644\u06cc\u0646\u06cc (series) #\u062a\u06a9\u0631\u0627\u0631_\u06a9\u0627\u0631 (\u00ab\u0628\u0627\u06cc\u062f \u067e\u0631\u0648\u062a\u0632 \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646 \u0628\u0631\u062f\u0627\u0634\u062a\u0647 \u0634\u0648\u062f\u00bb) #\u067e\u0644\u0627\u0646_\u0627\u06a9\u0644\u0648\u0698\u0646 (\u00ab\u067e\u0644\u0646 \u0627\u06a9\u0644\u0648\u0632\u0627\u0644 \u0641\u06a9 \u067e\u0627\u06cc\u06cc\u0646 \u0646\u06cc\u0627\u0632 \u0628\u0647 \u0627\u0635\u0644\u0627\u062d \u062f\u0627\u0631\u062f\u00bb) #\u0628\u0627\u0632\u0633\u0627\u0632\u06cc_\u06a9\u0627\u0645\u0644_\u062f\u0647\u0627\u0646 (\u00ab\u067e\u06cc\u0634 \u0627\u0632 \u0634\u0631\u0648\u0639 \u0628\u0627\u0632\u0633\u0627\u0632\u06cc \u0627\u0635\u0644\u06cc\u060c \u0627\u0628\u062a\u062f\u0627 \u0628\u0627\u06cc\u062f \u0645\u0634\u06a9\u0644\u0627\u062a \u2026 \u0628\u0631\u0637\u0631\u0641 \u06a9\u0646\u06cc\u0645\u00bb) #\u0628\u0639\u062f_\u0639\u0645\u0648\u062f\u06cc (\u00ab\u0628\u062e\u0634\u06cc \u0627\u0632 \u0641\u0636\u0627\u06cc \u0639\u0645\u0648\u062f\u06cc \u0631\u0627 \u0627\u0634\u063a\u0627\u0644 \u06a9\u0631\u062f\u0647\u00bb as the reason for correction) #\u0637\u0631\u062d_\u062f\u0631\u0645\u0627\u0646 (\u00ab\u0646\u0645\u06cc\u200c\u062a\u0648\u0627\u0646 \u0641\u0642\u0637 \u0641\u06a9 \u0628\u0627\u0644\u0627 \u0631\u0627 \u062f\u0631\u0645\u0627\u0646 \u06a9\u0631\u062f\u00bb). No mint (no patient-expectation concept; singleton \u2192 keywords). Dropped as mentions: #\u0633\u0627\u06cc\u0634_\u062f\u0646\u062f\u0627\u0646 #\u0628\u0631\u06cc\u062c_\u062f\u0646\u062f\u0627\u0646_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a. --reach REACHABLE (#\u062a\u06a9\u0631\u0627\u0631_\u06a9\u0627\u0631 #3). Template has no chip row."
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry chairside-73 appended at end of array, key set = chairside-72; read_raw/json_append/write_raw, +30 lines; hashtag_ref --sync, --check OK, build_cabinet_papers --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar treatment-planning/comprehensive-diagnosis is live in PILLARS; capsule /pillar/treatment-planning/ matches; no new subtopic"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6: all candidates ASK; founder chose treatment-planning, inserted after sharehub/share-53 (index 17); coverage 1.53 per item (baseline 1.38); 4.12-\u0628: founder \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb, nothing written to plus/exam-questions.json"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6-\u0628: bundle candidates of treatment-planning rejected at GATE \u06f1 (chairside folder)"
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
      "chairside/chairside-73.html",
      "chairside/cs73-1.webp",
      "chairside/cs73-2.webp",
      "chairside/cs73-3.webp",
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
    "note": "Index-only refresh after staging delivery paths: chairside/chairside-73.html, chairside/cs73-1.webp, chairside/cs73-2.webp, chairside/cs73-3.webp, chairside/index.html, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
