# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-64"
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
    "category": "sharehub",
    "content_id": "sharehub/share-64",
    "context": {
      "approvals": [
        {
          "decision": "\u0641\u06cc\u0646\u06cc\u0634\u06cc\u0646\u06af \u062a\u0631\u0627\u0634\u061b \u0622\u06cc\u0627 \u0633\u0637\u062d \u0635\u0627\u0641\u200c\u062a\u0631 \u0628\u0647 \u062a\u0637\u0627\u0628\u0642 \u0628\u0647\u062a\u0631 \u0631\u0633\u062a\u0648\u0631\u06cc\u0634\u0646 \u06a9\u0645\u06a9 \u0645\u06cc\u200c\u06a9\u0646\u062f\u061f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0635\u0627\u0641\u200c\u06a9\u0631\u062f\u0646 \u0633\u0637\u062d \u062a\u0631\u0627\u0634 \u0628\u0627 \u0641\u0631\u0632\u0647\u0627\u06cc \u0638\u0631\u06cc\u0641\u200c\u062a\u0631 \u0686\u0647 \u0627\u062b\u0631\u06cc \u0628\u0631 \u062a\u0637\u0627\u0628\u0642 \u0645\u0627\u0631\u062c\u06cc\u0646\u0627\u0644 \u0631\u0648\u06a9\u0634\u060c \u062a\u0637\u0627\u0628\u0642 \u0644\u0645\u06cc\u0646\u062a \u0648 \u06af\u06cc\u0631 \u0631\u0648\u06a9\u0634 \u062f\u0627\u0631\u062f\u061f \u0645\u0631\u0648\u0631\u06cc \u0628\u0631 \u0645\u0637\u0627\u0644\u0639\u0627\u062a \u0622\u0632\u0645\u0627\u06cc\u0634\u06af\u0627\u0647\u06cc \u062f\u0631\u0628\u0627\u0631\u0647\u0654 \u0641\u06cc\u0646\u06cc\u0634\u06cc\u0646\u06af \u062a\u0631\u0627\u0634.",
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
          "kind": "founder_intake_answers_v1",
          "m1": "images: one is the founder friend case and one the founder own; publish both with no caption (founder words: \u0639\u06a9\u0633\u200c\u0647\u0627 \u0631\u0648 \u0628\u062f\u0648\u0646 \u0632\u06cc\u0631\u0646\u0648\u06cc\u0633 \u0628\u0632\u0627\u0631 \u0645\u0627\u0644 \u062f\u0648\u0633\u062a\u0645\u0647 \u0648 \u062e\u0648\u062f\u0645)",
          "m2": "approved with founder fix: stems state \u062f\u0631 \u0645\u0637\u0627\u0644\u0639\u0627\u062a \u0622\u0632\u0645\u0627\u06cc\u0634\u06af\u0627\u0647\u06cc; 3 questions approved"
        },
        {
          "answer": "\u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647",
          "evidence": [
            "founder message: \u0628\u0631\u0648 \u062a\u0627 \u0645\u0631\u062c (no text change)"
          ],
          "kind": "fidelity_founder_decision_v1",
          "unit": "u19"
        },
        {
          "answer": "\u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647",
          "evidence": [
            "founder message after M3b: \u0628\u0631\u0648 \u062a\u0627 \u0645\u0631\u062c (no text change)"
          ],
          "kind": "fidelity_founder_decision_v1",
          "units": [
            "u19"
          ]
        },
        {
          "evidence": [
            "first paragraph of sharehub/share-64.html"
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
                "C.4.13: DES: 7 SOURCE calls (claude -p, opus -> claude-opus-5-5, system prompt des-v3.7-knowledge.md sha256 709be964\u2026), ABSTRACT_ONLY via PubMed MCP, des_repair 0 repairs 0 unverified, guard ok; scores 36 D x6, 47 C (Ayad 1997). Fidelity POOLED 7 calls + --merge: 95 HIGH, 9 match 1 altered (u19); --accept 18/18 passed"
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
                "C.2.4: pillar fixed-pros, subtopic preparation (clear single fit: tooth preparation finishing and margin fit); competing ceramics/esthetic rejected as secondary"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: glossary room checked; microleakage (free) borderline - page mentions microleakage only as one finding, skipped; retention/intraoral-scanner not in room (at cap); 0 back-links",
                "C.4.8: 4.8: 3 inline links applied: \u0631\u06cc\u0632\u0646\u0634\u062a->/glossary/microleakage.html, \u0627\u0633\u06a9\u0646 \u062f\u0627\u062e\u0644\u200c\u062f\u0647\u0627\u0646\u06cc->/glossary/intraoral-scanner.html, \u06af\u06cc\u0631->/glossary/retention.html (first technical occurrence); borderline skipped: \u0632\u06cc\u0646\u06a9 \u0641\u0633\u0641\u0627\u062a->traditional-cements, CAD-CAM->milling, \u0644\u0645\u06cc\u0646\u062a->sharehub/share-8",
                "C.4.9: 4.9: 3 free slots filled: dentai-21 (liquid on tooth surface and IOS accuracy), episode-113 (Goodacre preparation principles), dentcast-plus/video-1 (preparation quality tips); skipped: episode-123-1, chairside-12, insight-40, share-8 (cap); related_cap 5/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0: questions: \u0641\u06cc\u0646\u06cc\u0634 \u062a\u0631\u0627\u0634 \u0628\u0627 \u0641\u0631\u0632 \u0642\u0631\u0645\u0632 \u062a\u0637\u0627\u0628\u0642 \u0631\u0648\u06a9\u0634 \u0631\u0627 \u0628\u0647\u062a\u0631 \u0645\u06cc\u200c\u06a9\u0646\u062f\u061f / \u0635\u0627\u0641 \u06a9\u0631\u062f\u0646 \u062a\u0631\u0627\u0634 \u06af\u06cc\u0631 \u0631\u0648\u06a9\u0634 \u0631\u0627 \u06a9\u0645 \u0645\u06cc\u200c\u06a9\u0646\u062f\u061f / \u0628\u0631\u0627\u06cc \u0627\u0633\u06a9\u0646 \u0645\u0627\u0631\u062c\u06cc\u0646 \u0631\u0627 \u0635\u0627\u0641 \u06a9\u0646\u0645\u061f / \u0631\u0646\u06af \u0646\u0648\u0627\u0631 \u0641\u0631\u0632\u0647\u0627 \u06cc\u0639\u0646\u06cc \u0686\u0647\u061f; all reused canonical: #\u0645\u0631\u0648\u0631_\u0645\u0646\u0627\u0628\u0639 (series) #\u06a9\u06cc\u0641\u06cc\u062a_\u062a\u0631\u0627\u0634 #\u062a\u0637\u0627\u0628\u0642_\u0645\u0627\u0631\u062c\u06cc\u0646\u0627\u0644 #\u0641\u0631\u0632_\u0627\u0644\u0645\u0627\u0633\u0647 #\u062a\u0631\u0627\u0634_\u0631\u0648\u06a9\u0634 #\u062f\u0642\u062a_\u0627\u0633\u06a9\u0646; no mint; --reach REACHABLE (#\u06a9\u06cc\u0641\u06cc\u062a_\u062a\u0631\u0627\u0634 rank 2, #\u0641\u0631\u0632_\u0627\u0644\u0645\u0627\u0633\u0647 rank 2, #\u062a\u0637\u0627\u0628\u0642_\u0645\u0627\u0631\u062c\u06cc\u0646\u0627\u0644 rank 4)"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry sharehub-64 appended at end, key set identical to share-63; hashtag_ref --sync + --check OK; build_cabinet_papers --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: 5.6: placed STRONG fixed-pros after insight/insight-99, ceramics after dentai/dentai-10; not placed (third-pathway rule, reported): esthetic, biomimetic, digital (STRONG), implant-prosthetic/post-and-core (ASK); 4.12-\u0628: 3 founder-approved MCQs written r-552148a6 r-1cff2e43 r-535f4a12, validate_exam_questions 0 errors",
                "C.5.6-b: bundles: bundle-crown-prep, bundle-ceramic-select, bundle-ceramic-cement -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f2: title is one technique question, not a whole beginner concept)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /sharehub/share-64.html"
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
          "readpack sharehub/no/no/research isolated; pack.txt read whole"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (Claude Docs artifact 2TTfLkTepwV4b7BxBgm1e9), paper file no -> normal publish, no paper branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed once: sharehub latest share-63, next id 64; template sharehub/share-63.html; PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type sharehub (founder named ShareHub)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number share-64 (max 63 +1, no gap)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text from founder's Claude Docs artifact, read via connector rev 8"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5 de-AI pass: text natural, no rewrites applied"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: two founder images (clinical photo, bur color-coding chart), to be converted to webp"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "no paper file attached"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 2 RESEARCH: 7 refs with PubMed+DOI, all abstract-only"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "ordinary article, not a challenge"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "M1 answered (images, no captions); M2 answered: 3 questions approved with stem fix \u062f\u0631 \u0645\u0637\u0627\u0644\u0639\u0627\u062a \u0622\u0632\u0645\u0627\u06cc\u0634\u06af\u0627\u0647\u06cc; Pulse: agent title-only draft"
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
        "reason": "LiteCast branch only; category sharehub",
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
          "template sharehub/share-63.html locked, git diff --quiet clean"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cloned share-63 -> share-64; body from founder text, numbered headings (presentation), one frame-only bottom box under \u062c\u0645\u0639\u200c\u0628\u0646\u062f\u06cc \u0628\u0627\u0644\u06cc\u0646\u06cc; images share64-fig1/2.webp no caption (founder); lang toggle -> marker; presentation_lint clean"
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
          "pillar fixed-pros, subtopic preparation (clear single fit: tooth preparation finishing and margin fit); competing ceramics/esthetic rejected as secondary"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "kavosh capsules: /glossary/ + /pillar/fixed-pros/"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "sharehub/index.html hand-maintained: row added at top in sibling style"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dates datePublished=dateModified=2026-11-29 (today)"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- sharehub/share-63.html clean"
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
          "DES: 7 SOURCE calls (claude -p, opus -> claude-opus-5-5, system prompt des-v3.7-knowledge.md sha256 709be964\u2026), ABSTRACT_ONLY via PubMed MCP, des_repair 0 repairs 0 unverified, guard ok; scores 36 D x6, 47 C (Ayad 1997). Fidelity POOLED 7 calls + --merge: 95 HIGH, 9 match 1 altered (u19); --accept 18/18 passed"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: glossary room checked; microleakage (free) borderline - page mentions microleakage only as one finding, skipped; retention/intraoral-scanner not in room (at cap); 0 back-links"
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
          "4.8: 3 inline links applied: \u0631\u06cc\u0632\u0646\u0634\u062a->/glossary/microleakage.html, \u0627\u0633\u06a9\u0646 \u062f\u0627\u062e\u0644\u200c\u062f\u0647\u0627\u0646\u06cc->/glossary/intraoral-scanner.html, \u06af\u06cc\u0631->/glossary/retention.html (first technical occurrence); borderline skipped: \u0632\u06cc\u0646\u06a9 \u0641\u0633\u0641\u0627\u062a->traditional-cements, CAD-CAM->milling, \u0644\u0645\u06cc\u0646\u062a->sharehub/share-8"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 3 free slots filled: dentai-21 (liquid on tooth surface and IOS accuracy), episode-113 (Goodacre preparation principles), dentcast-plus/video-1 (preparation quality tips); skipped: episode-123-1, chairside-12, insight-40, share-8 (cap); related_cap 5/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: 4 authored DefinedTerms #flashcards-c1..c4 in plus/faq-corpus.json; no FAQ pair converted (all decision/verdict-shaped)"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 4 binary questions, standalone (no deixis), each answer opens with \u0628\u0644\u0647/\u062e\u06cc\u0631; 4.12-\u0628: written at 5.6"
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
          "5.0: questions: \u0641\u06cc\u0646\u06cc\u0634 \u062a\u0631\u0627\u0634 \u0628\u0627 \u0641\u0631\u0632 \u0642\u0631\u0645\u0632 \u062a\u0637\u0627\u0628\u0642 \u0631\u0648\u06a9\u0634 \u0631\u0627 \u0628\u0647\u062a\u0631 \u0645\u06cc\u200c\u06a9\u0646\u062f\u061f / \u0635\u0627\u0641 \u06a9\u0631\u062f\u0646 \u062a\u0631\u0627\u0634 \u06af\u06cc\u0631 \u0631\u0648\u06a9\u0634 \u0631\u0627 \u06a9\u0645 \u0645\u06cc\u200c\u06a9\u0646\u062f\u061f / \u0628\u0631\u0627\u06cc \u0627\u0633\u06a9\u0646 \u0645\u0627\u0631\u062c\u06cc\u0646 \u0631\u0627 \u0635\u0627\u0641 \u06a9\u0646\u0645\u061f / \u0631\u0646\u06af \u0646\u0648\u0627\u0631 \u0641\u0631\u0632\u0647\u0627 \u06cc\u0639\u0646\u06cc \u0686\u0647\u061f; all reused canonical: #\u0645\u0631\u0648\u0631_\u0645\u0646\u0627\u0628\u0639 (series) #\u06a9\u06cc\u0641\u06cc\u062a_\u062a\u0631\u0627\u0634 #\u062a\u0637\u0627\u0628\u0642_\u0645\u0627\u0631\u062c\u06cc\u0646\u0627\u0644 #\u0641\u0631\u0632_\u0627\u0644\u0645\u0627\u0633\u0647 #\u062a\u0631\u0627\u0634_\u0631\u0648\u06a9\u0634 #\u062f\u0642\u062a_\u0627\u0633\u06a9\u0646; no mint; --reach REACHABLE (#\u06a9\u06cc\u0641\u06cc\u062a_\u062a\u0631\u0627\u0634 rank 2, #\u0641\u0631\u0632_\u0627\u0644\u0645\u0627\u0633\u0647 rank 2, #\u062a\u0637\u0627\u0628\u0642_\u0645\u0627\u0631\u062c\u06cc\u0646\u0627\u0644 rank 4)"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry sharehub-64 appended at end, key set identical to share-63; hashtag_ref --sync + --check OK; build_cabinet_papers --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar fixed-pros/preparation verified vs live PILLARS; capsule /pillar/fixed-pros/ matches"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6: placed STRONG fixed-pros after insight/insight-99, ceramics after dentai/dentai-10; not placed (third-pathway rule, reported): esthetic, biomimetic, digital (STRONG), implant-prosthetic/post-and-core (ASK); 4.12-\u0628: 3 founder-approved MCQs written r-552148a6 r-1cff2e43 r-535f4a12, validate_exam_questions 0 errors"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundles: bundle-crown-prep, bundle-ceramic-select, bundle-ceramic-cement -> \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f2: title is one technique question, not a whole beginner concept)"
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
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json",
      "sharehub/index.html",
      "sharehub/share-64.html",
      "sharehub/share64-fig1.webp",
      "sharehub/share64-fig2.webp"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json, sharehub/index.html, sharehub/share-64.html, sharehub/share64-fig1.webp, sharehub/share64-fig2.webp"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
