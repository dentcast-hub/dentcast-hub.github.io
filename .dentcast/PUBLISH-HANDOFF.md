# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "glossary/accuracy"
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
    "category": "glossary",
    "content_id": "glossary/accuracy",
    "context": {
      "approvals": [
        {
          "decision": "\u0635\u062d\u062a (Accuracy)",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "no caption: glossary.json records carry none",
          "evidence": [
            "glossary/glossary.json schema (slug/title/fa_title/synonyms/url/pillar)"
          ],
          "scope": "caption",
          "status": "not_required"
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
          "decision": "\u0628\u062f\u0648\u0646 DES\u060c \u0647\u0631 \u062f\u0648",
          "evidence": [
            "founder answer 2026-11-30 in this session"
          ],
          "kind": "founder_des_decision_v1",
          "scope": "glossary/laminate-veneer and glossary/accuracy published without DES"
        },
        {
          "evidence": [
            "first paragraph of glossary/accuracy.html"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "not_applicable",
          "source_ref": "glossary term: fixed three-section schema, no lead paragraph"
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
                "C.4.13 skipped: 4.13: skipped \u2014 \u06a9\u0627\u0631\u0628\u0631 \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0631\u062f \u0628\u062f\u0648\u0646 DES \u0645\u0646\u062a\u0634\u0631 \u0634\u0648\u062f (founder 2026-11-30 \u00ab\u0628\u062f\u0648\u0646 DES\u060c \u0647\u0631 \u062f\u0648\u00bb); page-bound founder_without_des entry written before C.6"
              ],
              "scope": "scientific",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "C.4.14 skipped: Not a \u0686\u0627\u0644\u0634 (Q4.9 = \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc); no data-dc-challenge-question markup"
              ],
              "scope": "challenge",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "C.2.4: pillar digital / subtopic intraoral-scanning (\u00ab\u0627\u0633\u06a9\u0646 \u062f\u0627\u062e\u0644\u200c\u062f\u0647\u0627\u0646\u06cc \u0648 \u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644\u00bb): clear fit, same home as glossary/intraoral-scanner"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: glossary-room list reviewed; intraoral-scanner and scan-body (strong) are at cap / not listed; milling (free 1) borderline: its \u00ab\u062f\u0642\u062a\u00bb is restoration fit of CAD/CAM milling, not measurement accuracy -> not linked; platform-switch unrelated. 0 back-links applied",
                "C.4.8: 4.8 inline: \u0627\u0633\u06a9\u0646\u0631 \u062f\u0627\u062e\u0644\u200c\u062f\u0647\u0627\u0646\u06cc->intraoral-scanner, \u0627\u06cc\u0632\u0648\u0644\u0627\u0633\u06cc\u0648\u0646->isolation. Skipped: \u067e\u0631\u0648\u062a\u0632\u0647\u0627\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u06cc->dental-implant (generic, not the concept discussed), \u0641\u0648\u0644 \u0622\u0631\u0686 (no glossary term), brain pages (4.9)",
                "C.4.9: 4.9: 4 free; added dentai-32 (factors in IOS accuracy, trueness/precision explained), share-61 (full-arch implant position capture accuracy), dentai-21 (surface moisture and scan accuracy), share-2 (implant scan accuracy). Skipped for budget: dentai-29, share-54, insight-74; share-57 borderline (RPD frame fabrication, not scanning). Now 5/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0 skipped: Glossary publish writes no dentcast-brain.json entry; glossary.json schema has no hashtags key and the page template has no chip row (Hard Rule 5 parity)"
              ],
              "scope": "hashtags",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "C.5: glossary/glossary.json entry accuracy with exact key set of latest entry; no brain entry for glossary"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6 skipped: Glossary term: reference type, not a pathway step (verify_publish 5.6 pathway skip); 4.12-\u0628 documented skip for glossary, no M2",
                "C.5.6-b skipped: No full-pathway placement in 5.6 \u2192 \u0628\u0627\u0646\u062f\u0644: \u0628\u062f\u0648\u0646 \u06a9\u0627\u0646\u062f\u06cc\u062f"
              ],
              "scope": "pathways",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "glossary terms are not announced in Pulse"
              ],
              "scope": "pulse",
              "status": "not_applicable"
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
          "readpack glossary/no/no/commentary isolated-call yes; pack2.txt byte-identical (cmp) to pack.txt read top to bottom earlier this session"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder-approved glossary body in chat), paper no"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "glossary category in glossary/glossary.json (latest entry laminate-veneer); template glossary/laminate-veneer.html; PILLARS live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Type: glossary (founder \u00ab\u0647\u0631 \u062f\u0648 \u0631\u0648 \u0645\u0646\u062a\u0634\u0631 \u06a9\u0646 \u0628\u0647 \u0639\u0646\u0648\u0627\u0646 \u06af\u0644\u0648\u0633\u0627\u0631\u06cc\u00bb)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "slug accuracy; content_id glossary/accuracy"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Text: founder-approved Accuracy body (fluent rewrite requested by founder; last decision paragraph shortened, verification index removed; closing sentence = founder-chosen option 1)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (founder already had it rewritten for fluency)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Media: latest glossary entry populates no media field"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "No paper attached"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Founder decision 2026-11-30 \u00ab\u0628\u062f\u0648\u0646 DES\u060c \u0647\u0631 \u062f\u0648\u00bb (covers glossary/accuracy) -> \u0628\u062f\u0648\u0646 DES, page-bound exemption"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Pulse: glossary not announced. Exam questions: not drafted for glossary (module 07). No M1, no M2."
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Not LiteCast: locked category glossary"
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
        "reason": "LiteCast-only step; category glossary",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.2",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast-only step; category glossary",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.3",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast-only step; category glossary",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.4",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast-only step; category glossary",
        "status": "skipped"
      },
      {
        "evidence": [
          "Template glossary/laminate-veneer.html (latest glossary page); unchanged"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Cloned laminate-veneer.html -> glossary/accuracy.html with assert-count patch; body = founder-approved three sections; meta/OG/Twitter/JSON-LD/breadcrumb adapted; toggle marker kept (Hard Rule 12); presentation_lint clean"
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
        "reason": "LiteCast-only in-body linking; category glossary",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.0.6",
        "module": "03-litecast-and-page.md",
        "reason": "LiteCast-only \u00ab\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631\u00bb linking; category glossary",
        "status": "skipped"
      },
      {
        "evidence": [
          "pillar digital / subtopic intraoral-scanning (\u00ab\u0627\u0633\u06a9\u0646 \u062f\u0627\u062e\u0644\u200c\u062f\u0647\u0627\u0646\u06cc \u0648 \u0642\u0627\u0644\u0628\u200c\u06af\u06cc\u0631\u06cc \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644\u00bb): clear fit, same home as glossary/intraoral-scanner"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Only \u0641\u0647\u0631\u0633\u062a \u0645\u0648\u0636\u0648\u0639\u06cc capsule -> /pillar/digital/"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Registered in glossary/glossary.json (json_append +24 lines); glossary index built by runner C.8"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "All dates 2026-11-30"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- glossary/laminate-veneer.html passed"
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
        "reason": "4.13: skipped \u2014 \u06a9\u0627\u0631\u0628\u0631 \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0631\u062f \u0628\u062f\u0648\u0646 DES \u0645\u0646\u062a\u0634\u0631 \u0634\u0648\u062f (founder 2026-11-30 \u00ab\u0628\u062f\u0648\u0646 DES\u060c \u0647\u0631 \u062f\u0648\u00bb); page-bound founder_without_des entry written before C.6",
        "status": "skipped"
      },
      {
        "evidence": [
          "4.7: glossary-room list reviewed; intraoral-scanner and scan-body (strong) are at cap / not listed; milling (free 1) borderline: its \u00ab\u062f\u0642\u062a\u00bb is restoration fit of CAD/CAM milling, not measurement accuracy -> not linked; platform-switch unrelated. 0 back-links applied"
        ],
        "id": "C.4.7",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7-\u0628 cross_link_candidates --slug accuracy: 8 candidates (6 AUTO, 2 ASK). Applied 6 AUTO (dentai-21, dentai-32, share-2, share-54, share-57, share-61), all discuss trueness/precision/scan accuracy; text gate OK; CRLF restored on 3 files (applier LF-normalised them), each diff 1/1. ASK not applied (density): dentai-29 (14.3/1k), insight-74 (16.0/1k)"
        ],
        "id": "C.4.7-b",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 inline: \u0627\u0633\u06a9\u0646\u0631 \u062f\u0627\u062e\u0644\u200c\u062f\u0647\u0627\u0646\u06cc->intraoral-scanner, \u0627\u06cc\u0632\u0648\u0644\u0627\u0633\u06cc\u0648\u0646->isolation. Skipped: \u067e\u0631\u0648\u062a\u0632\u0647\u0627\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u06cc->dental-implant (generic, not the concept discussed), \u0641\u0648\u0644 \u0622\u0631\u0686 (no glossary term), brain pages (4.9)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: 4 free; added dentai-32 (factors in IOS accuracy, trueness/precision explained), share-61 (full-arch implant position capture accuracy), dentai-21 (surface moisture and scan accuracy), share-2 (implant scan accuracy). Skipped for budget: dentai-29, share-54, insight-74; share-57 borderline (RPD frame fabrication, not scanning). Now 5/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: 6 DefinedTerms (#flashcards-c1..c6; c1-c3 authored, c4/c5/c6 from FAQ 0/1/3 rewritten as concept cards); FAQ 2,4,5 not carded (covered or procedural); verify_publish 4.11 ok"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 6 questions, self-contained; 4 binary opening with \u062e\u06cc\u0631, 2 open definitional (excluded from scored bank); verify_publish 4.12 ok. 4.12-\u0628: documented skip for glossary"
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
        "reason": "Not a \u0686\u0627\u0644\u0634 (Q4.9 = \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc); no data-dc-challenge-question markup",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": "Glossary publish writes no dentcast-brain.json entry; glossary.json schema has no hashtags key and the page template has no chip row (Hard Rule 5 parity)",
        "status": "skipped"
      },
      {
        "evidence": [
          "glossary/glossary.json entry accuracy with exact key set of latest entry; no brain entry for glossary"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar digital/intraoral-scanning verified against live PILLARS; capsule /pillar/digital/ matches"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": "Glossary term: reference type, not a pathway step (verify_publish 5.6 pathway skip); 4.12-\u0628 documented skip for glossary, no M2",
        "status": "skipped"
      },
      {
        "evidence": [],
        "id": "C.5.6-b",
        "module": "10-brain-and-pathways.md",
        "reason": "No full-pathway placement in 5.6 \u2192 \u0628\u0627\u0646\u062f\u0644: \u0628\u062f\u0648\u0646 \u06a9\u0627\u0646\u062f\u06cc\u062f",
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
      ".dentcast/des-exemptions.json",
      "dentai/dentai-21.html",
      "dentai/dentai-32.html",
      "glossary/accuracy.html",
      "glossary/glossary.json",
      "plus/faq-corpus.json",
      "sharehub/share-2.html",
      "sharehub/share-54.html",
      "sharehub/share-57.html",
      "sharehub/share-61.html"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/des-exemptions.json, dentai/dentai-21.html, dentai/dentai-32.html, glossary/accuracy.html, glossary/glossary.json, plus/faq-corpus.json, sharehub/share-2.html, sharehub/share-54.html, sharehub/share-57.html, sharehub/share-61.html"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
