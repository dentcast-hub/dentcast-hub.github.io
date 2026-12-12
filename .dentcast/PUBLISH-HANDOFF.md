# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-73"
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
    "content_id": "sharehub/share-73",
    "context": {
      "approvals": [
        {
          "decision": "\u067e\u0627\u067e\u06cc\u0644\u0627\u06cc \u0628\u06cc\u0646 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062e\u0644\u0641\u06cc \u0648 \u062f\u0646\u062f\u0627\u0646 \u0645\u062c\u0627\u0648\u0631\u061b \u06a9\u06cc \u062a\u062b\u0628\u06cc\u062a \u0645\u06cc\u200c\u0634\u0648\u062f\u061f",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0645\u0642\u0627\u0644\u0647\u0654 \u062a\u0627\u0632\u0647\u200c\u0627\u06cc \u0627\u0632 JPD: \u067e\u0627\u067e\u06cc\u0644\u0627\u06cc \u0628\u06cc\u0646 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062e\u0644\u0641\u06cc \u0648 \u062f\u0646\u062f\u0627\u0646 \u0645\u062c\u0627\u0648\u0631 \u0628\u0639\u062f \u0627\u0632 \u062f\u0631\u0645\u0627\u0646 \u0686\u0637\u0648\u0631 \u0648 \u062a\u0627 \u06a9\u06cc \u062a\u063a\u06cc\u06cc\u0631 \u0645\u06cc\u200c\u06a9\u0646\u062f\u061f",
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
            "founder: \u00ab\u0622\u0631\u0647 \u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647\u060c \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644 \u0648 \u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631\u00bb; journal-abstract.md fixed answer"
          ],
          "kind": "founder_m2_exam_questions",
          "scope": "sharehub/share-73 exam questions"
        },
        {
          "answer": "\u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631",
          "evidence": [
            "founder: \u00ab\u0622\u0631\u0647 \u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647\u060c \u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644 \u0648 \u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631\u00bb; journal-abstract.md fixed answer"
          ],
          "kind": "founder_standing_answer",
          "scope": "C.5.6 pathway for sharehub/share-73"
        },
        {
          "after": "\u0627\u06cc\u0646 \u0645\u0637\u0627\u0644\u0639\u0647\u0654 \u06af\u0630\u0634\u062a\u0647\u200c\u0646\u06af\u0631 \u0628\u06cc\u0645\u0627\u0631\u0627\u0646\u06cc \u0631\u0627 \u06a9\u0647",
          "before": "\u0627\u06cc\u0646 \u0645\u0637\u0627\u0644\u0639\u0647 \u0628\u06cc\u0645\u0627\u0631\u0627\u0646\u06cc \u0631\u0627 \u06a9\u0647",
          "evidence": [
            "founder approval relayed by coordinator (study type always stated in plain words)"
          ],
          "kind": "founder_text_amendment",
          "scope": "sharehub/share-73 body paragraph 1"
        },
        {
          "evidence": [
            "first paragraph of sharehub/share-73.html"
          ],
          "kind": "first_cut_lead_provenance_v1",
          "origin": "author_original",
          "source_ref": "founder body paragraph 1 (text-locked brief with founder-approved \u00ab\u06af\u0630\u0634\u062a\u0647\u200c\u0646\u06af\u0631\u00bb amendment), copied verbatim"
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
                "C.4.13: DES+FIDELITY produced in this session for this exact page text (first run, save point 5ddaf7d on claude/jpd-abstract-papilla-1797070768): DES via claude -p isolated (system prompt des-v3.7-knowledge.md sha256 709be964..., no tools, opus = claude-opus-5-5), source = PubMed abstract ABSTRACT_ONLY, des_repair 0 repairs/0 UNVERIFIED, 3.7 RESEARCH THERAPY 28 band D provisional, one interpretation_fa sentence narrowed (Part 3(6)). FIDELITY: sweeper + optional judge (separate isolated opus processes, judge agreed on all 11), vote 100 HIGH (8 MATCHES, 1 NOT_ASSESSABLE, 2 NOT_A_CLAIM). Reused here mechanically: --build on this page gives a byte-identical block; --accept exit 0 (18 passed); guard check ok; --des-text ok. No ALTERED/REVERSED -> no M3b"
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
                "C.2.4: Pillar implantology / subtopic peri-implant-health (papilla = peri-implant soft tissue); competitor restoration-design recorded"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room: only implant-related term page with room is platform-switch (crestal bone/connection, not papilla timing) -> borderline skip; related terms (osseointegration 5/5 at cap, implant-supported-crown, emergence-profile, peri-implantitis) not listed -> at cap. 0 back-links",
                "C.4.8: 4.8: 3 strong inline links (first occurrence, template's plain <a>): \u00ab\u0631\u0648\u06a9\u0634 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u00bb -> /glossary/implant-supported-crown.html; \u00ab\u06af\u06cc\u0631 \u06a9\u0631\u062f\u0646 \u063a\u0630\u0627\u00bb -> /episodes/episode-163.html (Food Impaction in Dentistry: Revisited); \u00ab\u062c\u0648\u0634 \u062e\u0648\u0631\u062f\u0646 \u0628\u0647 \u0627\u0633\u062a\u062e\u0648\u0627\u0646\u00bb -> /glossary/osseointegration.html. Borderline skipped: \u00ab\u067e\u0627\u067e\u06cc\u0644\u0627\u00bb -> notecast/episode-39 (HA injection for black triangles; used in 4.9), \u00ab\u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u00bb -> glossary/dental-implant (generic). Text unchanged: --accept exit 0",
                "C.4.9: 4.9: free 3; added 2 strong: /notecast/episode-39.html \u00ab\u0645\u062b\u0644\u062b \u0633\u06cc\u0627\u0647 \u0628\u06cc\u0646\u200c\u062f\u0646\u062f\u0627\u0646\u06cc \u0648 \u067e\u0627\u067e\u06cc\u0644\u0627\u00bb, /episodes/episode-163.html \u00ab\u06af\u06cc\u0631 \u063a\u0630\u0627 \u0628\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627\u00bb. Borderline skipped: episode-164 (part 2, one part enough), chairside-36 (tangential), sharehub/share-72 (unrelated topic). related_cap 4/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 5.0: questions: \u00ab\u067e\u0627\u067e\u06cc\u0644\u0627\u06cc \u06a9\u0646\u0627\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06a9\u06cc \u062b\u0627\u0628\u062a \u0645\u06cc\u0634\u0647\u061f\u00bb, \u00ab\u0631\u0648\u06a9\u0634 \u0646\u0647\u0627\u06cc\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062e\u0644\u0641\u06cc \u0631\u0648 \u06a9\u06cc \u0628\u0630\u0627\u0631\u0645 \u06a9\u0647 \u067e\u0627\u067e\u06cc\u0644\u0627 \u067e\u0631 \u0628\u0634\u0647\u061f\u00bb, \u00abpapilla after implant uncovering\u00bb, \u00ab\u0628\u0644\u06a9 \u062a\u0631\u0627\u06cc\u0646\u06af\u0644 \u06a9\u0646\u0627\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062e\u0644\u0641\u06cc \u062e\u0648\u062f\u0634 \u067e\u0631 \u0645\u06cc\u0634\u0647\u061f\u00bb. Tags reused, no mint: #\u0645\u0631\u0648\u0631_\u0645\u0646\u0627\u0628\u0639 (series), #\u067e\u0627\u067e\u06cc\u0644\u0627 (resolving: \u00ab\u0627\u0631\u062a\u0641\u0627\u0639 \u067e\u0627\u067e\u06cc\u0644\u0627 \u062f\u0631 \u0645\u0627\u0647 \u0627\u0648\u0644 \u0633\u0631\u06cc\u0639 \u0628\u0627\u0644\u0627 \u0622\u0645\u062f\u060c ... \u062a\u0642\u0631\u06cc\u0628\u0627\u064b \u062b\u0627\u0628\u062a \u0645\u0627\u0646\u062f.\u00bb), #\u0645\u062f\u06cc\u0631\u06cc\u062a_\u0628\u0627\u0641\u062a_\u0646\u0631\u0645 (same + six-month sentence), #\u062a\u062d\u0648\u06cc\u0644_\u0631\u0648\u06a9\u0634 decision tag (resolving: \u00ab...\u06a9\u0627\u0631 \u0646\u0647\u0627\u06cc\u06cc \u067e\u0631\u0648\u062a\u0632\u06cc \u062d\u062f\u0648\u062f \u0634\u0634 \u0645\u0627\u0647 \u0628\u0639\u062f \u0627\u0632 \u062c\u0631\u0627\u062d\u06cc \u0645\u0631\u062d\u0644\u0647\u0654 \u062f\u0648\u0645 \u0627\u0646\u062c\u0627\u0645 \u0634\u0648\u062f...\u00bb), #\u0631\u0648\u06a9\u0634_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a, #\u0627\u06cc\u0645\u067e\u0644\u0646\u062a umbrella; #\u06af\u06cc\u0631_\u063a\u0630\u0627\u06cc\u06cc dropped (mention). --reach NOT REACHABLE (every tag >=4 pages); not padded"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: Brain entry appended at end (json_append), key set = sharehub id 72; numstat 33 0; --sync, --check OK, build_cabinet_papers --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: 5.6: pathway_place.py shows STRONG fixed-pros 97, implant-prosthetic 73, treatment-planning 55 (after insight/insight-57); journal-abstract.md (governs) + founder standing answer \u00ab\u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631\u00bb -> .dentcast/pathway-exclusions.json[sharehub/share-73] founder_no_pathway confirmed; plus/pathways.json untouched; STRONG candidates reported. 4.12-\u0628: \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb, no exam rows",
                "C.5.6-b: 5.6-\u0628: no full pathway joined -> \u0628\u0627\u0646\u062f\u0644: \u0628\u062f\u0648\u0646 \u06a9\u0627\u0646\u062f\u06cc\u062f"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /sharehub/share-73.html"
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
          "readpack (journal-abstract yes) sha256 464a86e3ab04c49cffcca3087c1a0213b136b1b6f3fd8944fbaa9c334c6ddb29, regenerated on 3e3025f byte-identical; read once"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes, no paper file (PubMed abstract PMID 43173063) -> normal publish"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase A: brain parsed (685 entries); latest sharehub = id 72 (key set unchanged); template sharehub/share-72.html; next number 73; live PILLARS"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Type sharehub (journal-abstract)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Number share-73 = max 72 + 1"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Text: founder-approved locked body + title with founder-approved amendment \u00ab\u0627\u06cc\u0646 \u0645\u0637\u0627\u0644\u0639\u0647\u0654 \u06af\u0630\u0634\u062a\u0647\u200c\u0646\u06af\u0631 \u0628\u06cc\u0645\u0627\u0631\u0627\u0646\u06cc \u0631\u0627 \u06a9\u0647\u00bb (applied before build)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: no genuine AI tell; no rewrite (founder text locked)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4: no media"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.7: no paper file"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.8: basket 2, DOI 10.1016/j.prosdent.2026.11.005, PubMed abstract ABSTRACT_ONLY; des_record_guard lookup 0"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q4.9: \u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q5 Pulse: title-only line at C.6. Q6 M2: \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb"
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
          "Template sharehub/share-72.html (latest sharehub page)"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Cloned share-72 -> share-73 (count-asserted patch): founder title (8), caption per journal-abstract rule (4), URLs, keywords, founder body verbatim incl. \u00ab\u06af\u0630\u0634\u062a\u0647\u200c\u0646\u06af\u0631\u00bb amendment, credit Kyung-Bo Kim -> DOI + PubMed | DOI links under text (journal-abstract.md), toggle marker carried (lang-btn 0, marker 1), dentcast.org kept; no presentation layer; presentation_lint clean; template unchanged; byte-identical to the page of the abandoned run (5ddaf7d)"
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
          "Pillar implantology / subtopic peri-implant-health (papilla = peri-implant soft tissue); competitor restoration-design recorded"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Capsules /glossary/ + /pillar/implantology/"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "sharehub/index.html top row via quick_publish.paper_row_line('share-73.html','JPD','2026-12-11',title): unnumbered dc-paper-row above share-72's paper row, no credit, counter not advanced; numstat 1 0"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "datePublished=dateModified=2026-12-12"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- sharehub/share-72.html exit 0"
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
          "DES+FIDELITY produced in this session for this exact page text (first run, save point 5ddaf7d on claude/jpd-abstract-papilla-1797070768): DES via claude -p isolated (system prompt des-v3.7-knowledge.md sha256 709be964..., no tools, opus = claude-opus-5-5), source = PubMed abstract ABSTRACT_ONLY, des_repair 0 repairs/0 UNVERIFIED, 3.7 RESEARCH THERAPY 28 band D provisional, one interpretation_fa sentence narrowed (Part 3(6)). FIDELITY: sweeper + optional judge (separate isolated opus processes, judge agreed on all 11), vote 100 HIGH (8 MATCHES, 1 NOT_ASSESSABLE, 2 NOT_A_CLAIM). Reused here mechanically: --build on this page gives a byte-identical block; --accept exit 0 (18 passed); guard check ok; --des-text ok. No ALTERED/REVERSED -> no M3b"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room: only implant-related term page with room is platform-switch (crestal bone/connection, not papilla timing) -> borderline skip; related terms (osseointegration 5/5 at cap, implant-supported-crown, emergence-profile, peri-implantitis) not listed -> at cap. 0 back-links"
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
          "4.8: 3 strong inline links (first occurrence, template's plain <a>): \u00ab\u0631\u0648\u06a9\u0634 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u00bb -> /glossary/implant-supported-crown.html; \u00ab\u06af\u06cc\u0631 \u06a9\u0631\u062f\u0646 \u063a\u0630\u0627\u00bb -> /episodes/episode-163.html (Food Impaction in Dentistry: Revisited); \u00ab\u062c\u0648\u0634 \u062e\u0648\u0631\u062f\u0646 \u0628\u0647 \u0627\u0633\u062a\u062e\u0648\u0627\u0646\u00bb -> /glossary/osseointegration.html. Borderline skipped: \u00ab\u067e\u0627\u067e\u06cc\u0644\u0627\u00bb -> notecast/episode-39 (HA injection for black triangles; used in 4.9), \u00ab\u0627\u06cc\u0645\u067e\u0644\u0646\u062a\u00bb -> glossary/dental-implant (generic). Text unchanged: --accept exit 0"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: free 3; added 2 strong: /notecast/episode-39.html \u00ab\u0645\u062b\u0644\u062b \u0633\u06cc\u0627\u0647 \u0628\u06cc\u0646\u200c\u062f\u0646\u062f\u0627\u0646\u06cc \u0648 \u067e\u0627\u067e\u06cc\u0644\u0627\u00bb, /episodes/episode-163.html \u00ab\u06af\u06cc\u0631 \u063a\u0630\u0627 \u0628\u06cc\u0646 \u062f\u0646\u062f\u0627\u0646\u200c\u0647\u0627\u00bb. Borderline skipped: episode-164 (part 2, one part enough), chairside-36 (tangential), sharehub/share-72 (unrelated topic). related_cap 4/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: 3 authored DefinedTerms #flashcards-c1..c3 (uncovering, papilla height pattern, role of papilla)"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 4 standalone yes/no, verdict-first -> 4 binary. 4.12-\u0628: \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb at C.5.6"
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
          "5.0: questions: \u00ab\u067e\u0627\u067e\u06cc\u0644\u0627\u06cc \u06a9\u0646\u0627\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u06a9\u06cc \u062b\u0627\u0628\u062a \u0645\u06cc\u0634\u0647\u061f\u00bb, \u00ab\u0631\u0648\u06a9\u0634 \u0646\u0647\u0627\u06cc\u06cc \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062e\u0644\u0641\u06cc \u0631\u0648 \u06a9\u06cc \u0628\u0630\u0627\u0631\u0645 \u06a9\u0647 \u067e\u0627\u067e\u06cc\u0644\u0627 \u067e\u0631 \u0628\u0634\u0647\u061f\u00bb, \u00abpapilla after implant uncovering\u00bb, \u00ab\u0628\u0644\u06a9 \u062a\u0631\u0627\u06cc\u0646\u06af\u0644 \u06a9\u0646\u0627\u0631 \u0627\u06cc\u0645\u067e\u0644\u0646\u062a \u062e\u0644\u0641\u06cc \u062e\u0648\u062f\u0634 \u067e\u0631 \u0645\u06cc\u0634\u0647\u061f\u00bb. Tags reused, no mint: #\u0645\u0631\u0648\u0631_\u0645\u0646\u0627\u0628\u0639 (series), #\u067e\u0627\u067e\u06cc\u0644\u0627 (resolving: \u00ab\u0627\u0631\u062a\u0641\u0627\u0639 \u067e\u0627\u067e\u06cc\u0644\u0627 \u062f\u0631 \u0645\u0627\u0647 \u0627\u0648\u0644 \u0633\u0631\u06cc\u0639 \u0628\u0627\u0644\u0627 \u0622\u0645\u062f\u060c ... \u062a\u0642\u0631\u06cc\u0628\u0627\u064b \u062b\u0627\u0628\u062a \u0645\u0627\u0646\u062f.\u00bb), #\u0645\u062f\u06cc\u0631\u06cc\u062a_\u0628\u0627\u0641\u062a_\u0646\u0631\u0645 (same + six-month sentence), #\u062a\u062d\u0648\u06cc\u0644_\u0631\u0648\u06a9\u0634 decision tag (resolving: \u00ab...\u06a9\u0627\u0631 \u0646\u0647\u0627\u06cc\u06cc \u067e\u0631\u0648\u062a\u0632\u06cc \u062d\u062f\u0648\u062f \u0634\u0634 \u0645\u0627\u0647 \u0628\u0639\u062f \u0627\u0632 \u062c\u0631\u0627\u062d\u06cc \u0645\u0631\u062d\u0644\u0647\u0654 \u062f\u0648\u0645 \u0627\u0646\u062c\u0627\u0645 \u0634\u0648\u062f...\u00bb), #\u0631\u0648\u06a9\u0634_\u0627\u06cc\u0645\u067e\u0644\u0646\u062a, #\u0627\u06cc\u0645\u067e\u0644\u0646\u062a umbrella; #\u06af\u06cc\u0631_\u063a\u0630\u0627\u06cc\u06cc dropped (mention). --reach NOT REACHABLE (every tag >=4 pages); not padded"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Brain entry appended at end (json_append), key set = sharehub id 72; numstat 33 0; --sync, --check OK, build_cabinet_papers --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "implantology/peri-implant-health in live PILLARS; capsule matches"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6: pathway_place.py shows STRONG fixed-pros 97, implant-prosthetic 73, treatment-planning 55 (after insight/insight-57); journal-abstract.md (governs) + founder standing answer \u00ab\u0628\u062f\u0648\u0646 \u0645\u0633\u06cc\u0631\u00bb -> .dentcast/pathway-exclusions.json[sharehub/share-73] founder_no_pathway confirmed; plus/pathways.json untouched; STRONG candidates reported. 4.12-\u0628: \u00ab\u0628\u062f\u0648\u0646 \u0633\u0624\u0627\u0644\u00bb, no exam rows"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "5.6-\u0628: no full pathway joined -> \u0628\u0627\u0646\u062f\u0644: \u0628\u062f\u0648\u0646 \u06a9\u0627\u0646\u062f\u06cc\u062f"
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
      "plus/des-scores.json",
      "plus/faq-corpus.json",
      "sharehub/index.html",
      "sharehub/share-73.html"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/pathway-exclusions.json, dentcast-brain.json, dentcast-hashtag-reference.json, index.html, plus/des-scores.json, plus/faq-corpus.json, sharehub/index.html, sharehub/share-73.html"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
