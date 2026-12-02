# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "sharehub/share-66"
- Status: in_progress
- Next canonical step: "C.4.7"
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
      "approvals": [],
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
        }
      ],
      "delivery": [],
      "inputs": [],
      "pending_questions": [
        {
          "answered": false,
          "message": "M1",
          "question": "Drive connector cannot move/rename the founder uploads; founder moves 3 PDFs into biomimetic/Bonding and renames them",
          "step": "C.4.10.1"
        },
        {
          "answered": false,
          "message": "M3b",
          "question": "3 ALTERED sentences (u4, u36, u112): \u0627\u0635\u0644\u0627\u062d \u06a9\u0646 / \u062e\u0648\u062f\u0645 \u0645\u06cc\u200c\u0646\u0648\u06cc\u0633\u0645 / \u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647",
          "step": "C.4.13"
        }
      ],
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
        "evidence": [],
        "id": "C.4.7",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "started"
      }
    ],
    "target_paths": [
      ".dentcast/cabinet-enrichment/results.jsonl",
      ".dentcast/des-fidelity-plans/sharehub/share-66.json",
      "dentcast_cabinet_enrichment.json",
      "dentcast_cabinet_full_catalog.json",
      "plus/des-scores.json",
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
    "note": "Index-only refresh after staging delivery paths: .dentcast/cabinet-enrichment/results.jsonl, .dentcast/des-fidelity-plans/sharehub/share-66.json, dentcast_cabinet_enrichment.json, dentcast_cabinet_full_catalog.json, plus/des-scores.json, sharehub/index.html, sharehub/share-66.html, sharehub/share66-fig1.webp, sharehub/share66-fig10.webp, sharehub/share66-fig11.webp, sharehub/share66-fig12.webp, sharehub/share66-fig2.webp, sharehub/share66-fig3.webp, sharehub/share66-fig4.webp, sharehub/share66-fig5.webp, sharehub/share66-fig6.webp, sharehub/share66-fig7.webp, sharehub/share66-fig8.webp, sharehub/share66-fig9.webp"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
