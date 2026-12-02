# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-66"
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
    "content_id": "sharehub/share-66",
    "context": {
      "approvals": [
        {
          "decision": "\u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u0633\u0627\u062f\u0647 \u0648 \u06a9\u0627\u0631\u0628\u0631\u062f\u06cc \u0628\u0627\u0646\u062f\u06cc\u0646\u06af\u200c\u0647\u0627\u061b \u0627\u0632 \u0631\u0648\u0634 \u0627\u0633\u062a\u0641\u0627\u062f\u0647 \u062a\u0627 \u0646\u0633\u0644\u200c\u0647\u0627",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u0628\u0627\u0646\u062f\u06cc\u0646\u06af\u200c\u0647\u0627 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0631\u0648\u0634 \u0627\u0633\u062a\u0641\u0627\u062f\u0647\u061b \u062a\u0648\u062a\u0627\u0644 \u0627\u0686\u060c \u0633\u0644\u0641 \u0627\u0686\u060c \u0627\u0686 \u0627\u0646\u062a\u062e\u0627\u0628\u06cc \u0645\u06cc\u0646\u0627\u060c \u0646\u0633\u0644\u200c\u0647\u0627\u06cc \u0686\u0647\u0627\u0631 \u062a\u0627 \u0647\u0634\u062a \u0648 \u0628\u0627\u0646\u062f\u06cc\u0646\u06af\u200c\u0647\u0627\u06cc \u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644.",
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
          "decision": "founder approved all six MCQs verbatim (\u0647\u0631 \u0634\u0634 \u062a\u0627 \u0633\u0648\u0627\u0644 \u062a\u0627\u06cc\u06cc\u062f)",
          "evidence": [
            "exam-approved.json sha256 420daa5fcfc137e7a806b678ebc457346b9451a15c4ea1de844cabc8a251e83e"
          ],
          "kind": "exam_questions_m2",
          "status": "confirmed"
        },
        {
          "answer": "\u0627\u0635\u0644\u0627\u062d \u06a9\u0646",
          "evidence": [
            "founder chat: \u0647\u0631 \u0633\u0647 \u0631\u0648 \u0627\u0635\u0644\u0627\u062d \u06a9\u0646"
          ],
          "kind": "fidelity_founder_decision_v1",
          "units": [
            "u4",
            "u36",
            "u112"
          ]
        },
        {
          "decision": "Drive connector cannot move/rename founder uploads (canMoveItemWithinDrive=false); drive ids are stable across a move, catalog uses them; founder asked to move 3 PDFs into biomimetic/Bonding and rename them (capability protocol). Not an open fact: no publication data depends on it.",
          "evidence": [
            "C.4.10.1 evidence"
          ],
          "kind": "drive_manual_move_v1",
          "status": "reported"
        },
        {
          "evidence": [
            "first paragraph of sharehub/share-66.html"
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
                "C.4.13: DES v3.7, 4 SOURCE calls (claude -p, opus -> claude-opus-5-5, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964\u2026): Arandi 5/E, Sofan 4/E, DA2025 4/E, DA2014 13/E, all FULL_TEXT, des_repair no UNVERIFIED, guard ok, des-text ok (1 interpretation_fa sentence fixed in src4: two-year -> one-year follow-up). Fidelity: orphan sweep (4 opus calls, plan recorded), 4 sweeper runs, --vote, --accept 77/77 passed, installed; levels HIGH 99/98/100/100; ALTERED u4,u36,u112 -> M3b"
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
                "C.2.4: pillar bonding, subtopic strategies (\u0627\u0633\u062a\u0631\u0627\u062a\u0698\u06cc\u200c\u0647\u0627 \u0648 \u0646\u0633\u0644\u200c\u0647\u0627): page classifies adhesives by strategy and generation; competing: bonding/basics (concepts section) \u2014 strategies is the core subject"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: glossary-room scanned; linked (1 capsule each, label \u00ab\u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u0628\u0627\u0646\u062f\u06cc\u0646\u06af\u200c\u0647\u0627: \u0627\u0632 \u0631\u0648\u0634 \u0627\u0633\u062a\u0641\u0627\u062f\u0647 \u062a\u0627 \u0646\u0633\u0644\u200c\u0647\u0627\u00bb): bonding-generations, bonding-strategy, etch-and-rinse, selective-etch, self-etch, universal-adhesive, ph-of-adhesive-systems, three-step-adhesive-system, two-step-adhesive-system; skipped borderline: smear-layer, mdp, two-bottle-adhesive-systems, silane, lithium-disilicate, isolation; hybrid-layer at cap",
                "C.4.8: 15 inline glossary links on first technical occurrence: smear-layer, hybrid-layer, etch-and-rinse, selective-etch, self-etch, two-step, three-step, ph-of-adhesive-systems, bonding-generations, universal-adhesive, mdp, lithium-disilicate, silane, bond-strength, isolation; skipped borderline: dual-cure-resin-cement (cements mentioned generically), brain-entry inline links (body never refers to a specific page)",
                "C.4.9: free 3 slots filled: notecast/episode-4 (strategies & generations), notecast/episode-5 (universal adhesives), dentai/dentai-5 (SE vs E&R 14 yr); skipped: episodes/episode-4 (twin of notecast-4), sharehub/share-23 (contamination, narrower); now 5/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: questions: \u00ab\u0628\u0627\u0646\u062f\u06cc\u0646\u06af \u0646\u0633\u0644 \u0686\u0646\u062f \u0628\u062e\u0631\u0645\u061f\u00bb\u060c \u00ab\u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644 \u0631\u0648 \u0633\u0644\u0641 \u0627\u0686 \u0628\u0632\u0646\u0645 \u06cc\u0627 \u062a\u0648\u062a\u0627\u0644 \u0627\u0686\u061f\u00bb\u060c \u00ab\u0633\u0644\u0641 \u0627\u0686 \u0631\u0648\u06cc \u0645\u06cc\u0646\u0627 \u0686\u0642\u062f\u0631 \u0628\u0627\u0646\u062f \u0645\u06cc\u062f\u0647\u061f\u00bb\u060c \u00ab\u0628\u0627\u0646\u062f\u06cc\u0646\u06af \u0627\u0633\u062a\u0648\u0646\u06cc \u0631\u0648 \u0631\u0648\u06cc \u0639\u0627\u062c \u062e\u0634\u06a9 \u0628\u0632\u0646\u0645\u061f\u00bb. tags (all reused, no mint): #\u0645\u0631\u0648\u0631_\u0645\u0646\u0627\u0628\u0639 #Curated_Content (series), #\u0646\u0633\u0644_\u0628\u0627\u0646\u062f\u06cc\u0646\u06af (decision, 1 page; \u00ab\u0628\u0631\u0627\u06cc \u0627\u0646\u062a\u062e\u0627\u0628 \u0628\u0627\u0646\u062f\u06cc\u0646\u06af\u060c \u0628\u0647\u200c\u062c\u0627\u06cc \u0627\u06cc\u0646\u06a9\u0647 \u0628\u067e\u0631\u0633\u06cc\u0645 \u0646\u0633\u0644 \u0686\u0646\u062f \u0627\u0633\u062a\u2026\u00bb), #\u067e\u0631\u0648\u062a\u06a9\u0644_\u0628\u0627\u0646\u062f (mid; step lists per method), #\u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644_\u0628\u0627\u0646\u062f (4; \u00ab\u0631\u0648\u0634 \u067e\u06cc\u0634\u0646\u0647\u0627\u062f\u06cc \u0628\u0631\u0627\u06cc \u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644\u200c\u0647\u0627 \u0627\u0686 \u0627\u0646\u062a\u062e\u0627\u0628\u06cc \u0645\u06cc\u0646\u0627\u0633\u062a\u00bb), #\u0633\u0644\u0641_\u0627\u0686 (4; \u00ab\u0645\u0632\u06cc\u062a \u0627\u0635\u0644\u06cc \u0633\u0644\u0641 \u0627\u0686 \u062d\u0633\u0627\u0633\u06cc\u062a \u06a9\u0645\u062a\u0631 \u0628\u0647 \u0631\u0637\u0648\u0628\u062a \u0639\u0627\u062c \u0627\u0633\u062a\u00bb), #\u0627\u0686_\u0627\u0646\u062f_\u0631\u06cc\u0646\u0633 (4; \u00ab\u062f\u0631 \u062a\u0648\u062a\u0627\u0644 \u0627\u0686\u060c \u0639\u0627\u062c \u2026 \u0628\u0627\u06cc\u062f \u06a9\u0645\u06cc \u0645\u0631\u0637\u0648\u0628 \u0628\u0645\u0627\u0646\u062f\u00bb), #\u0628\u0627\u0646\u062f\u06cc\u0646\u06af (umbrella). --reach REACHABLE (#\u0646\u0633\u0644_\u0628\u0627\u0646\u062f\u06cc\u0646\u06af #2 of 2). bridge: no new row; P2970/P2971/P2972/P0346 reachable via \u0646\u0633\u0644 \u0628\u0627\u0646\u062f\u06cc\u0646\u06af/\u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644 \u0628\u0627\u0646\u062f/\u0633\u0644\u0641 \u0627\u0686/\u0627\u0686 \u0627\u0646\u062f \u0631\u06cc\u0646\u0633; build_cabinet_papers --check OK"
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: brain entry appended at array end (id 66, keys = share-65 keyset), pillar bonding/strategies, hashtags = 5.0 list; --sync + --check OK"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: pathway_place: placed STRONG biomimetic (after notecast/episode-5) and ceramics (after notecast/episode-5); not placed (third-pathway cap, founder may ask): fixed-pros, esthetic, post-and-core (all STRONG); ASK not placed: operative-cariology; coverage 1.53/item (baseline 1.38). 4.12-\u0628: 6 founder-approved MCQs written r-79a4beae,r-aa297a7a,r-61c6343e,r-a9d6415d,r-1b0d06cc,r-b01142f9; validate 0 errors; drawn by biomimetic, ceramics",
                "C.5.6-b: bundles: bundle-bonding \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f3: episode-4/5 already cover generations & strategies); bundle-biomimetic \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f3: not a biomimetic core sub-topic); bundle-ceramic-select \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f3); bundle-ceramic-cement \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f3: cementation bundle, adhesive classification not a gap)"
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /sharehub/share-66.html"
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
          "readpack:pack.txt read once top to bottom"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase0: text (artifact doc) + 4 attached papers -> normal publish + 4.10 all parts"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed: 662 entries, sharehub latest id 65 keyset; PILLARS read from origin/main state"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "type sharehub (founder: \u0634\u06cc\u0631\u0647\u0627\u0628)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "next number 66 (max sharehub id 65)"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "text: claude.ai artifact 1k5PLw4LjFdPLkmBudRvVE rev 58 (founder doc)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (no genuine AI tell; plain founder register)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "media: 12 images in bonding-images.zip (5 diagrams, Arandi fig1 CC BY-NC, 6 product photos)"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "paper files attached: 4 PDFs (Arandi 2023, Sofan 2017, Dental Advisor 2025 42(2), Dental Advisor 2014 31(7)); 4.10 active"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "basket 2 RESEARCH: references list with DOIs/PDF links, papers attached"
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
          "Pulse: agent title-only line (standing acceptance); M2: 6 MCQs approved verbatim by founder, written at 5.6"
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
        "reason": "LiteCast branch not applicable (category sharehub)",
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
          "template sharehub/share-65.html locked (git diff --quiet checked at C.4)"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "cloned share-65 -> share-66; body from artifact rev58 (every block sha256 matches doc hash); 12 webp figures; toggle -> dc-lang-toggle:off; presentation layer: 2 author-labelled boxes (3M note, \u062e\u0644\u0627\u0635\u0647\u200c\u06cc \u0628\u0627\u0644\u06cc\u0646\u06cc), 3 key frames, 3 chips; presentation_lint clean"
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
          "pillar bonding, subtopic strategies (\u0627\u0633\u062a\u0631\u0627\u062a\u0698\u06cc\u200c\u0647\u0627 \u0648 \u0646\u0633\u0644\u200c\u0647\u0627): page classifies adhesives by strategy and generation; competing: bonding/basics (concepts section) \u2014 strategies is the core subject"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dc-related-section: \u062f\u0627\u0646\u0634\u0646\u0627\u0645\u0647 + /pillar/bonding/; cloned share-65 content links removed (template enrichment, Hard Rule 11); related_cap 2/5"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "sharehub/index.html hand-maintained: one <li> added at top, sibling label pattern"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "datePublished=dateModified=2026-12-02; no visible date in template body"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- sharehub/share-65.html: clean"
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
        "evidence": [
          "Drive: founder uploads found in cabinet root (Arandi 1Td_4PRXbvEXqSzTHFZfdqwtGWht7Ry82, Miller 12H7Em2rb7yz06hQ93WfFjVpOeVMLQeCp, DA2014 1XMxOPqwlKMteDLFa2LQ7X2Y7_GOnxSmK; Sofan dup 1wz3JK0F_UtIcvIhLbptZJCXVr8L7UhfG, already P0346); connector canMoveItemWithinDrive=false -> move/rename into biomimetic/Bonding asked of founder (M1, capability protocol)"
        ],
        "id": "C.4.10.1",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "catalog: P2970 Arandi (doi 10.2147/CCIDE.S425024), P2971 DA 2025 42(2), P2972 DA 2014 31(7) appended (biomimetic/Bonding, enriched shape, linked sharehub/share-66); P0346 Sofan already present -> linked_episodes += sharehub/share-66; total_papers 2134->2137 (no 2200 claim change); step 9 enrichment Sonnet proposer + Opus judge, merged/published, key_finding/clinical_bottom_line filled, coverage --check green; step 8 bridge deferred to 5.0"
        ],
        "id": "C.4.10.2",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "credit: numbered \u0645\u0646\u0627\u0628\u0639 list (share-62 style), first author anchors -> doi.org for Arandi and Sofan; Dental Advisor items (no DOI) anchor -> founder PDF links; template has no isBasedOn"
        ],
        "id": "C.4.10.3",
        "module": "06-paper-ingestion.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "DES v3.7, 4 SOURCE calls (claude -p, opus -> claude-opus-5-5, system prompt .dentcast/des-v3.7-knowledge.md sha256 709be964\u2026): Arandi 5/E, Sofan 4/E, DA2025 4/E, DA2014 13/E, all FULL_TEXT, des_repair no UNVERIFIED, guard ok, des-text ok (1 interpretation_fa sentence fixed in src4: two-year -> one-year follow-up). Fidelity: orphan sweep (4 opus calls, plan recorded), 4 sweeper runs, --vote, --accept 77/77 passed, installed; levels HIGH 99/98/100/100; ALTERED u4,u36,u112 -> M3b"
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "glossary-room scanned; linked (1 capsule each, label \u00ab\u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u0628\u0627\u0646\u062f\u06cc\u0646\u06af\u200c\u0647\u0627: \u0627\u0632 \u0631\u0648\u0634 \u0627\u0633\u062a\u0641\u0627\u062f\u0647 \u062a\u0627 \u0646\u0633\u0644\u200c\u0647\u0627\u00bb): bonding-generations, bonding-strategy, etch-and-rinse, selective-etch, self-etch, universal-adhesive, ph-of-adhesive-systems, three-step-adhesive-system, two-step-adhesive-system; skipped borderline: smear-layer, mdp, two-bottle-adhesive-systems, silane, lithium-disilicate, isolation; hybrid-layer at cap"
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
          "15 inline glossary links on first technical occurrence: smear-layer, hybrid-layer, etch-and-rinse, selective-etch, self-etch, two-step, three-step, ph-of-adhesive-systems, bonding-generations, universal-adhesive, mdp, lithium-disilicate, silane, bond-strength, isolation; skipped borderline: dual-cure-resin-cement (cements mentioned generically), brain-entry inline links (body never refers to a specific page)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "free 3 slots filled: notecast/episode-4 (strategies & generations), notecast/episode-5 (universal adhesives), dentai/dentai-5 (SE vs E&R 14 yr); skipped: episodes/episode-4 (twin of notecast-4), sharehub/share-23 (contamination, narrower); now 5/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "8 authored DefinedTerms #flashcards-c1..c8 in plus/faq-corpus.json (hybrid layer, smear layer, primer vs bond, three methods, SE pH classes, generation components, acetone vs ethanol, universal capabilities); no FAQ pair reused (all binary verdict questions, not definition-shaped)"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "FAQPage 8 binary questions, each \u0622\u06cc\u0627\u2026\u061f with \u0628\u0644\u0647/\u062e\u06cc\u0631 first clause, no deixis, grounded in locked body (Q1 answer worded without \u00ab\u0641\u0642\u0637\u00bb per the founder-approved fix); 4.12-\u0628: written at 5.6"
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
          "questions: \u00ab\u0628\u0627\u0646\u062f\u06cc\u0646\u06af \u0646\u0633\u0644 \u0686\u0646\u062f \u0628\u062e\u0631\u0645\u061f\u00bb\u060c \u00ab\u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644 \u0631\u0648 \u0633\u0644\u0641 \u0627\u0686 \u0628\u0632\u0646\u0645 \u06cc\u0627 \u062a\u0648\u062a\u0627\u0644 \u0627\u0686\u061f\u00bb\u060c \u00ab\u0633\u0644\u0641 \u0627\u0686 \u0631\u0648\u06cc \u0645\u06cc\u0646\u0627 \u0686\u0642\u062f\u0631 \u0628\u0627\u0646\u062f \u0645\u06cc\u062f\u0647\u061f\u00bb\u060c \u00ab\u0628\u0627\u0646\u062f\u06cc\u0646\u06af \u0627\u0633\u062a\u0648\u0646\u06cc \u0631\u0648 \u0631\u0648\u06cc \u0639\u0627\u062c \u062e\u0634\u06a9 \u0628\u0632\u0646\u0645\u061f\u00bb. tags (all reused, no mint): #\u0645\u0631\u0648\u0631_\u0645\u0646\u0627\u0628\u0639 #Curated_Content (series), #\u0646\u0633\u0644_\u0628\u0627\u0646\u062f\u06cc\u0646\u06af (decision, 1 page; \u00ab\u0628\u0631\u0627\u06cc \u0627\u0646\u062a\u062e\u0627\u0628 \u0628\u0627\u0646\u062f\u06cc\u0646\u06af\u060c \u0628\u0647\u200c\u062c\u0627\u06cc \u0627\u06cc\u0646\u06a9\u0647 \u0628\u067e\u0631\u0633\u06cc\u0645 \u0646\u0633\u0644 \u0686\u0646\u062f \u0627\u0633\u062a\u2026\u00bb), #\u067e\u0631\u0648\u062a\u06a9\u0644_\u0628\u0627\u0646\u062f (mid; step lists per method), #\u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644_\u0628\u0627\u0646\u062f (4; \u00ab\u0631\u0648\u0634 \u067e\u06cc\u0634\u0646\u0647\u0627\u062f\u06cc \u0628\u0631\u0627\u06cc \u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644\u200c\u0647\u0627 \u0627\u0686 \u0627\u0646\u062a\u062e\u0627\u0628\u06cc \u0645\u06cc\u0646\u0627\u0633\u062a\u00bb), #\u0633\u0644\u0641_\u0627\u0686 (4; \u00ab\u0645\u0632\u06cc\u062a \u0627\u0635\u0644\u06cc \u0633\u0644\u0641 \u0627\u0686 \u062d\u0633\u0627\u0633\u06cc\u062a \u06a9\u0645\u062a\u0631 \u0628\u0647 \u0631\u0637\u0648\u0628\u062a \u0639\u0627\u062c \u0627\u0633\u062a\u00bb), #\u0627\u0686_\u0627\u0646\u062f_\u0631\u06cc\u0646\u0633 (4; \u00ab\u062f\u0631 \u062a\u0648\u062a\u0627\u0644 \u0627\u0686\u060c \u0639\u0627\u062c \u2026 \u0628\u0627\u06cc\u062f \u06a9\u0645\u06cc \u0645\u0631\u0637\u0648\u0628 \u0628\u0645\u0627\u0646\u062f\u00bb), #\u0628\u0627\u0646\u062f\u06cc\u0646\u06af (umbrella). --reach REACHABLE (#\u0646\u0633\u0644_\u0628\u0627\u0646\u062f\u06cc\u0646\u06af #2 of 2). bridge: no new row; P2970/P2971/P2972/P0346 reachable via \u0646\u0633\u0644 \u0628\u0627\u0646\u062f\u06cc\u0646\u06af/\u06cc\u0648\u0646\u06cc\u0648\u0631\u0633\u0627\u0644 \u0628\u0627\u0646\u062f/\u0633\u0644\u0641 \u0627\u0686/\u0627\u0686 \u0627\u0646\u062f \u0631\u06cc\u0646\u0633; build_cabinet_papers --check OK"
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain entry appended at array end (id 66, keys = share-65 keyset), pillar bonding/strategies, hashtags = 5.0 list; --sync + --check OK"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar bonding/strategies verified in live PILLARS; capsule /pillar/bonding/ matches; no new subtopic"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pathway_place: placed STRONG biomimetic (after notecast/episode-5) and ceramics (after notecast/episode-5); not placed (third-pathway cap, founder may ask): fixed-pros, esthetic, post-and-core (all STRONG); ASK not placed: operative-cariology; coverage 1.53/item (baseline 1.38). 4.12-\u0628: 6 founder-approved MCQs written r-79a4beae,r-aa297a7a,r-61c6343e,r-a9d6415d,r-1b0d06cc,r-b01142f9; validate 0 errors; drawn by biomimetic, ceramics"
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundles: bundle-bonding \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f3: episode-4/5 already cover generations & strategies); bundle-biomimetic \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f3: not a biomimetic core sub-topic); bundle-ceramic-select \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f3); bundle-ceramic-cement \u0631\u062f \u0634\u062f (\u06af\u06cc\u062a \u06f3: cementation bundle, adhesive classification not a gap)"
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
      ".dentcast/cabinet-enrichment/results.jsonl",
      ".dentcast/des-fidelity-plans/sharehub/share-66.json",
      "dentcast-brain.json",
      "dentcast-hashtag-reference.json",
      "dentcast_cabinet_enrichment.json",
      "dentcast_cabinet_full_catalog.json",
      "glossary/bonding-generations.html",
      "glossary/bonding-strategy.html",
      "glossary/etch-and-rinse.html",
      "glossary/ph-of-adhesive-systems.html",
      "glossary/selective-etch.html",
      "glossary/self-etch.html",
      "glossary/three-step-adhesive-system.html",
      "glossary/two-step-adhesive-system.html",
      "glossary/universal-adhesive.html",
      "index.html",
      "plus/cabinet-papers.json",
      "plus/cabinet-search.json",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json",
      "sharehub/index.html",
      "sharehub/share-66.html",
      "sharehub/share66-fig1.webp",
      "sharehub/share66-fig10.webp",
      "sharehub/share66-fig11.webp",
      "sharehub/share66-fig12.webp",
      "sharehub/share66-fig2.webp",
      "sharehub/share66-fig3.webp",
      "sharehub/share66-fig4.webp",
      "sharehub/share66-fig5.webp",
      "sharehub/share66-fig6.webp",
      "sharehub/share66-fig7.webp",
      "sharehub/share66-fig8.webp",
      "sharehub/share66-fig9.webp"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/cabinet-enrichment/results.jsonl, .dentcast/des-fidelity-plans/sharehub/share-66.json, dentcast-brain.json, dentcast-hashtag-reference.json, dentcast_cabinet_enrichment.json, dentcast_cabinet_full_catalog.json, glossary/bonding-generations.html, glossary/bonding-strategy.html, glossary/etch-and-rinse.html, glossary/ph-of-adhesive-systems.html, glossary/selective-etch.html, glossary/self-etch.html, glossary/three-step-adhesive-system.html, glossary/two-step-adhesive-system.html, glossary/universal-adhesive.html, index.html, plus/cabinet-papers.json, plus/cabinet-search.json, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json, sharehub/index.html, sharehub/share-66.html, sharehub/share66-fig1.webp, sharehub/share66-fig10.webp, sharehub/share66-fig11.webp, sharehub/share66-fig12.webp, sharehub/share66-fig2.webp, sharehub/share66-fig3.webp, sharehub/share66-fig4.webp, sharehub/share66-fig5.webp, sharehub/share66-fig6.webp, sharehub/share66-fig7.webp, sharehub/share66-fig8.webp, sharehub/share66-fig9.webp"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
