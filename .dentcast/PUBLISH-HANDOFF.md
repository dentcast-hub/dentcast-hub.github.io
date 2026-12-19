# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "insight/insight-129"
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
    "category": "clinical",
    "content_id": "insight/insight-129",
    "context": {
      "approvals": [
        {
          "decision": "\u062c\u06cc\u06af \u0642\u062f\u0627\u0645\u06cc\u061b \u062d\u0641\u0638 \u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc \u0647\u0646\u06af\u0627\u0645 \u062b\u0628\u062a \u0631\u0627\u0628\u0637\u0647\u200c\u06cc \u0641\u06a9\u06cc",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0648\u0642\u062a\u06cc \u062a\u0645\u0627\u0633 \u062e\u0644\u0641\u06cc \u0627\u0632 \u0628\u06cc\u0646 \u0631\u0641\u062a\u0647\u060c \u062c\u06cc\u06af \u0642\u062f\u0627\u0645\u06cc \u0627\u0632 \u06a9\u0627\u0645\u067e\u0627\u0646\u062f \u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc \u0648 \u0645\u0648\u0642\u0639\u06cc\u062a \u0641\u06a9 \u0631\u0627 \u062d\u0641\u0638 \u0645\u06cc\u200c\u06a9\u0646\u062f \u062a\u0627 \u0645\u0627\u062f\u0647\u200c\u06cc \u062b\u0628\u062a \u0628\u0627\u06cc\u062a \u062e\u0644\u0641\u06cc \u0628\u062f\u0648\u0646 \u062a\u063a\u06cc\u06cc\u0631 \u0627\u0631\u062a\u0641\u0627\u0639 \u062b\u0628\u062a \u0634\u0648\u062f.",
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
          "decision": "founder: \u00ab\u0647\u0645\u0647 \u062a\u0627\u06cc\u06cc\u062f\u00bb \u2014 all 3 drafted MCQs approved verbatim",
          "evidence": [
            "chat reply 2026-12-19"
          ],
          "kind": "exam_questions_m2"
        },
        {
          "decision": "correction to C.5.6-b evidence: candidates bundle-occlusion-rehab and bundle-crown-prep, both \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: insight/ folder)",
          "evidence": [
            "plus/pathways.json continues_pathway"
          ],
          "kind": "bundle_verdicts"
        },
        {
          "evidence": [
            "first paragraph of insight/insight-129.html"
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
                "C.4.13: DES COMMENTARY: des_commentary_block.py -> claude -p --system-prompt-file .dentcast/des-v3.7-knowledge.md (sha256 709be964\u202694e2e9) --tools \"\" --model opus (modelUsage claude-opus-5-5); des_repair: usable, 0 repairs, 0 unverified; score 15, band E, provisional false; item 4 from insight/index.html declaration; Part 3(6): interpretation_fa sentences 2 and 3 narrowed by agent; fidelity [null] (basket 1); stored plus/des-scores.json (+59 lines)"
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
                "C.2.4: pillar occlusion / subtopic vertical-dimension (closest: recording jaw relation at a determined VD; competitor fixed-pros/impression, reason: subject is VD preservation during registration)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related terms vertical-dimension-of-occlusion, centric-relation, intraoral-scanner all at cap (not in --glossary-room list); 0 back-links",
                "C.4.8: 4.8: 2 inline links: \u00ab\u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc\u00bb -> /glossary/vertical-dimension-of-occlusion.html; \u00ab\u0627\u0633\u06a9\u0646 \u062f\u0627\u062e\u0644 \u062f\u0647\u0627\u0646\u06cc\u00bb -> /glossary/intraoral-scanner.html; skipped borderline: \u00ab\u062b\u0628\u062a \u0631\u0627\u0628\u0637\u0647\u200c\u06cc \u0641\u06a9\u06cc\u00bb -> insight-125 (covered in 4.9), \u00ab\u0631\u0627\u0628\u0637\u0647\u200c\u06cc \u0635\u062d\u06cc\u062d\u00bb -> centric-relation (text does not name CR)",
                "C.4.9: 4.9: 3 free -> added insight-125, insight-60, meta-16 (5/5); skipped: insight-2 cross-mount, share-58/59 OVD change (cap)"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0: reused 6 canonical tags, 0 minted (no other page resolves \u00ab\u062c\u06cc\u06af \u0642\u062f\u0627\u0645\u06cc\u00bb); decision #\u062b\u0628\u062a_\u0631\u0627\u0628\u0637\u0647 (6, specific); --reach REACHABLE via #\u0631\u062c\u06cc\u0633\u062a\u0631\u06cc\u0634\u0646_\u062f\u06cc\u062c\u06cc\u062a\u0627\u0644; --sync, --check OK, build_cabinet_papers --check OK"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain clinical-129 appended at tail; key parity with clinical-128; numstat 30/0"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: 5.6: STRONG occlusion + fixed-pros placed after insight/insight-60; treatment-planning (STRONG) not placed = would be a third full pathway (agent cap); coverage 1.53/item; 4.12-\u0628: 3 M2-approved MCQs written (r-b3f7adc7, r-c9ffa116, r-91f22dac), validate_exam_questions 0 errors",
                "C.5.6-b: bundles: candidate bundle-occlusion-rehab -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: insight/ folder); no other bundle continues occlusion/fixed-pros joined"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /insight/insight-129.html"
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
          "pack.txt read once; readpack --category insight --attached-paper no --challenge no --des-basket commentary --isolated-call yes"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder artifact doc), paper no -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed; latest clinical = clinical-128; next insight-129; PILLARS read"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type clinical (insight/ folder); founder: \u00ab\u06a9\u0644\u06cc\u0646\u06cc\u06a9\u0627\u0644 \u0627\u06cc\u0646\u0633\u0627\u06cc\u062a\u00bb"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number 129 (max clinical-128 + 1, no gap)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text: founder Claude Doc artifact d6874b38 rev 8 (private input, not stored)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "de-AI pass: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (0 rewrites)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: 3 founder images -> insight129-1 (hero, 149684), insight129-2 (frames, 149685), insight129-3 (temporary bridges, 149686); founder image captions copied from doc"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no paper attached; step 4.10 inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 1 COMMENTARY: founder clinical reasoning, no DOI/PubMed/references"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (not a challenge)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Pulse (agent, title-only): \u06cc\u06a9 \u0646\u06a9\u062a\u0647\u0654 \u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00ab\u062c\u06cc\u06af \u0642\u062f\u0627\u0645\u06cc\u061b \u062d\u0641\u0638 \u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc \u0647\u0646\u06af\u0627\u0645 \u062b\u0628\u062a \u0631\u0627\u0628\u0637\u0647\u200c\u06cc \u0641\u06a9\u06cc\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f; M2: 3 MCQs approved (\u00ab\u0647\u0645\u0647 \u062a\u0627\u06cc\u06cc\u062f\u00bb), written at 5.6; no M1"
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "not LiteCast"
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
          "template insight/insight-128.html (git diff --quiet clean)"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cloned 128 + patch (count asserts); body = founder doc text verbatim, h3 author headings with marked numbers 1-4, dc-box-tip (shallow indentations), dc-box-bottom (closing para), one dc-key; 3 figures insight129-1..3; toggle marker kept; presentation_lint clean"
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
          "pillar occlusion / subtopic vertical-dimension (closest: recording jaw relation at a determined VD; competitor fixed-pros/impression, reason: subject is VD preservation during registration)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "kavosh capsules: /glossary/ + /pillar/occlusion/"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "insight/index.html hand-maintained: 1 row on top \u00ab\u0646\u06a9\u062a\u0647\u0654 \u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc \u06f1\u06f2\u06f9 \u2014 \u2026\u00bb (numstat 1/0)"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates 2026-12-19 everywhere (9 replaced), datePublished=dateModified"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- insight/insight-128.html OK"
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
          "DES COMMENTARY: des_commentary_block.py -> claude -p --system-prompt-file .dentcast/des-v3.7-knowledge.md (sha256 709be964\u202694e2e9) --tools \"\" --model opus (modelUsage claude-opus-5-5); des_repair: usable, 0 repairs, 0 unverified; score 15, band E, provisional false; item 4 from insight/index.html declaration; Part 3(6): interpretation_fa sentences 2 and 3 narrowed by agent; fidelity [null] (basket 1); stored plus/des-scores.json (+59 lines)"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related terms vertical-dimension-of-occlusion, centric-relation, intraoral-scanner all at cap (not in --glossary-room list); 0 back-links"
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
        "reason": "glossary publish only",
        "status": "skipped"
      },
      {
        "evidence": [
          "4.8: 2 inline links: \u00ab\u0627\u0631\u062a\u0641\u0627\u0639 \u0639\u0645\u0648\u062f\u06cc\u00bb -> /glossary/vertical-dimension-of-occlusion.html; \u00ab\u0627\u0633\u06a9\u0646 \u062f\u0627\u062e\u0644 \u062f\u0647\u0627\u0646\u06cc\u00bb -> /glossary/intraoral-scanner.html; skipped borderline: \u00ab\u062b\u0628\u062a \u0631\u0627\u0628\u0637\u0647\u200c\u06cc \u0641\u06a9\u06cc\u00bb -> insight-125 (covered in 4.9), \u00ab\u0631\u0627\u0628\u0637\u0647\u200c\u06cc \u0635\u062d\u06cc\u062d\u00bb -> centric-relation (text does not name CR)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 3 free -> added insight-125, insight-60, meta-16 (5/5); skipped: insight-2 cross-mount, share-58/59 OVD change (cap)"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: 4 authored DefinedTerms #flashcards-c1..c4 in plus/faq-corpus.json (no FAQ-derived; not near-copies)"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 4 binary questions (2 \u0628\u0644\u0647, 2 \u062e\u06cc\u0631), no deixis; 4.12-\u0628: written at 5.6"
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
          "5.0: reused 6 canonical tags, 0 minted (no other page resolves \u00ab\u062c\u06cc\u06af \u0642\u062f\u0627\u0645\u06cc\u00bb); decision #\u062b\u0628\u062a_\u0631\u0627\u0628\u0637\u0647 (6, specific); --reach REACHABLE via #\u0631\u062c\u06cc\u0633\u062a\u0631\u06cc\u0634\u0646_\u062f\u06cc\u062c\u06cc\u062a\u0627\u0644; --sync, --check OK, build_cabinet_papers --check OK"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain clinical-129 appended at tail; key parity with clinical-128; numstat 30/0"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar occlusion/vertical-dimension matches capsule /pillar/occlusion/; no new subtopic"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6: STRONG occlusion + fixed-pros placed after insight/insight-60; treatment-planning (STRONG) not placed = would be a third full pathway (agent cap); coverage 1.53/item; 4.12-\u0628: 3 M2-approved MCQs written (r-b3f7adc7, r-c9ffa116, r-91f22dac), validate_exam_questions 0 errors"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundles: candidate bundle-occlusion-rehab -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f1: insight/ folder); no other bundle continues occlusion/fixed-pros joined"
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
      "index.html",
      "insight/index.html",
      "insight/insight-129.html",
      "insight/insight129-1.webp",
      "insight/insight129-2.webp",
      "insight/insight129-3.webp",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-brain.json, dentcast-hashtag-reference.json, index.html, insight/index.html, insight/insight-129.html, insight/insight129-1.webp, insight/insight129-2.webp, insight/insight129-3.webp, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
