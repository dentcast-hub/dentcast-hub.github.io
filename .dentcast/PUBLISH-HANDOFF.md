# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "glossary/laminate-veneer"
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
    "content_id": "glossary/laminate-veneer",
    "context": {
      "approvals": [
        {
          "decision": "\u0644\u0645\u06cc\u0646\u06cc\u062a \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc",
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
          "from_step": "C.6",
          "kind": "dependency_invalidation_v1",
          "reason": "close froze glossary.json English title; Phase F compares fa_title (verify_publish normalization); tool aligned, C.6 rerun",
          "superseded": {
            "approvals": [
              {
                "decision": "Ceramic Laminate Veneer",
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
            "delivery": [],
            "inputs": [],
            "steps": [
              {
                "evidence": [
                  "C.6: Pulse line and the ten-scope lock (built by close)"
                ],
                "id": "C.6",
                "module": "11-build-and-version.md",
                "reason": null,
                "status": "completed"
              },
              {
                "evidence": [],
                "id": "C.8",
                "module": "11-build-and-version.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "C.7",
                "module": "11-build-and-version.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "D",
                "module": "12-english-notify-verify.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "E",
                "module": "12-english-notify-verify.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "F",
                "module": "12-english-notify-verify.md",
                "reason": null,
                "status": "pending"
              },
              {
                "evidence": [],
                "id": "G",
                "module": "12-english-notify-verify.md",
                "reason": null,
                "status": "pending"
              }
            ],
            "validation": []
          }
        },
        {
          "evidence": [
            "first paragraph of glossary/laminate-veneer.html"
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
                "C.4.13 skipped: 4.13: skipped \u2014 \u06a9\u0627\u0631\u0628\u0631 \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0631\u062f \u0628\u062f\u0648\u0646 DES \u0645\u0646\u062a\u0634\u0631 \u0634\u0648\u062f (founder standing decision 2026-11-15: glossary terms carry no DES); page-bound founder_without_des entry written to .dentcast/des-exemptions.json at the final page bytes before C.6"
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
                "C.2.4: pillar esthetic / subtopic veneers-laminates (\u00ab\u0648\u0646\u06cc\u0631 \u0648 \u0644\u0645\u06cc\u0646\u06cc\u062a\u00bb): one clear fit; competing fixed-pros/crowns-onlays rejected (laminate is an esthetic bonded veneer, the live esthetic pillar has a dedicated veneers subtopic)"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: 4.7: related_cap --glossary-room reviewed (49 with room). Linked: esthetic-resin-cements (\u00ab\u0644\u0645\u06cc\u0646\u06cc\u062a \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc\u00bb, page discusses laminate cementation 3x). Skipped borderline: light-cure-resin-cement, silica-based-ceramics, dental-ceramics, polycrystalline-ceramics, mdp (related material/cement concepts whose pages do not discuss veneers). lithium-disilicate, feldspathic-porcelain, smile-design, zirconia: at cap / not listed with room",
                "C.4.8: 4.8 inline links (first technical occurrence, plain <a> as glossary bodies use): \u0633\u0631\u0627\u0645\u06cc\u06a9\u200c\u0647\u0627\u06cc \u0633\u06cc\u0644\u06cc\u06a9\u0627\u200c\u0628\u06cc\u0633->silica-based-ceramics, \u0641\u0644\u062f\u0633\u067e\u0627\u062a\u06cc\u06a9->feldspathic-porcelain, \u0644\u06cc\u062a\u06cc\u0648\u0645 \u062f\u06cc\u200c\u0633\u06cc\u0644\u06cc\u06a9\u0627\u062a->lithium-disilicate, \u0633\u0627\u06cc\u0644\u0627\u0646->silane, \u0633\u0631\u0627\u0645\u06cc\u06a9 \u067e\u0644\u06cc\u200c\u06a9\u0631\u06cc\u0633\u062a\u0627\u0644\u06cc\u0646->polycrystalline-ceramics, \u0633\u0646\u062f\u0628\u0644\u0627\u0633\u062a->sandblasting, MDP->mdp, \u062d\u0644\u0642\u0647\u200c\u06cc \u0639\u0627\u062c\u06cc->ferrule-effect, \u0645\u0642\u0627\u0648\u0645\u062a->resistance, \u062f\u0646\u062f\u0627\u0646\u200c\u0642\u0631\u0648\u0686\u0647->bruxism. Skipped borderline: \u06af\u06cc\u0631->retention (generic-reading word, density), \u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627->zirconia (polycrystalline link covers it), \u0641\u0627\u0632 \u06af\u0644\u0627\u0633->glass-phase, \u0645\u0627\u06a9\u200c\u0622\u067e->smile-design, \u06af\u0627\u06cc\u062f \u0642\u062f\u0627\u0645\u06cc->canine-guidance (not the same concept), brain pages (go to 4.9)",
                "C.4.9: 4.9: section had 1 (pillar capsule), 4 free; added insight-121 (zirconia laminate, bond vs extended prep), dentai-30 (veneer on enamel/dentin/composite), episodes/episode-38 (mock-up driven laminate prep), share-60 (laminate material and longevity). Skipped for budget: share-27, share-8, episode-37, episode-148/149, insight-37, chairside-35, dentai-10, notecast-38 (twin of ep-38); litecast/lite-CAST7 excluded (Hard Rule 10). Now 5/5"
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0 skipped: Glossary publish writes no dentcast-brain.json entry (step 5.0 runs on every publish that writes a brain entry); the glossary.json schema template (latest entry icdas) has no hashtags key and the page template has no chip row, so there is no tag list to standardize (Hard Rule 5 parity)"
              ],
              "scope": "hashtags",
              "status": "not_applicable"
            },
            {
              "evidence": [
                "C.5: Glossary term record: glossary/glossary.json entry laminate-veneer with exact key set of latest entry (slug,title,fa_title,synonyms,url,pillar{primary,secondary,subtopic}); no dentcast-brain.json entry for glossary"
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6 skipped: Glossary term: reference type, writes no specialist brain entry and is not a pathway step (verify_publish 5.6 pathway skip); 4.12-\u0628 exam questions: documented skip for glossary terms (module 07), no M2",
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
          "readpack glossary/no/no/commentary isolated-call yes; pack.json 2eb059ae3c8b0946"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Phase 0: text yes (founder-approved glossary body in chat), paper no -> normal publish, no paper branch"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "brain parsed; glossary category registered in glossary/glossary.json (latest entry icdas, keys slug/title/fa_title/synonyms/url/pillar); template glossary/icdas.html; PILLARS read live"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Type: glossary (founder request \u00ab\u0628\u0647 \u0639\u0646\u0648\u0627\u0646 \u06af\u0644\u0648\u0633\u0627\u0631\u06cc \u0645\u0646\u062a\u0634\u0631 \u06a9\u0646\u00bb)"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Identifier: slug laminate-veneer (glossary terms are slug-identified, no number); content_id glossary/laminate-veneer"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Text: founder-approved body from chat (English term Ceramic Laminate Veneer, fa_title \u0644\u0645\u06cc\u0646\u06cc\u062a \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc, three sections; zirconia + mechanical-retention misconception added at founder request, founder: \u00ab\u0627\u0648\u06a9\u06cc\u0647\u00bb)"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q3.5: \u0645\u062a\u0646 \u0637\u0628\u06cc\u0639\u06cc \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647\u060c \u062a\u063a\u06cc\u06cc\u0631\u06cc \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a (text already reviewed and edited by founder in chat)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Media: latest glossary entry (icdas) populates no image/audio/video field; none asked"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "No paper attached; step 4.10 branch inactive"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "DES basket: founder standing decision 2026-11-15 \u00abglossary terms carry no DES\u00bb (recorded in .dentcast/des-exemptions.json for treatment-plan/implant-supported-crown/icdas) -> \u0628\u062f\u0648\u0646 DES, page-bound founder_without_des exemption at C.4.13"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "\u0645\u0637\u0644\u0628 \u0645\u0639\u0645\u0648\u0644\u06cc (glossary term, not a \u0686\u0627\u0644\u0634)"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Q5 Pulse: glossary terms not announced (documented skip). Q6 exam questions: not drafted for glossary terms (module 07 \u00a74.12-\u0628), no M2. No M1 (no open fact)."
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Not LiteCast: locked category glossary (module 03 step 0 applies only to LiteCast)"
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
          "Template glossary/icdas.html (latest glossary page); git diff --quiet confirmed unchanged"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Cloned icdas.html -> glossary/laminate-veneer.html via assert-count patch script; body = three founder-approved sections; meta/OG/Twitter/JSON-LD/breadcrumb adapted; .lang-btn replaced by <!-- dc-lang-toggle:off --> (Hard Rule 12); domain dentcast.org kept; presentation_lint clean"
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
          "pillar esthetic / subtopic veneers-laminates (\u00ab\u0648\u0646\u06cc\u0631 \u0648 \u0644\u0645\u06cc\u0646\u06cc\u062a\u00bb): one clear fit; competing fixed-pros/crowns-onlays rejected (laminate is an esthetic bonded veneer, the live esthetic pillar has a dedicated veneers subtopic)"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Glossary page: only the \u0641\u0647\u0631\u0633\u062a \u0645\u0648\u0636\u0648\u0639\u06cc capsule -> /pillar/esthetic/ in \u00ab\u06a9\u0627\u0648\u0634 \u0628\u06cc\u0634\u062a\u0631\u00bb"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Registered in glossary/glossary.json (json_append, +23 lines, schema keys of icdas entry); /glossary/index.html is generated by build_pillar.py glossary in the runner C.8"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Dates: datePublished=dateModified=lastReviewed=2026-11-30, visible trustline dates 2026-11-30"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- glossary/icdas.html passed"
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
        "reason": "4.13: skipped \u2014 \u06a9\u0627\u0631\u0628\u0631 \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0631\u062f \u0628\u062f\u0648\u0646 DES \u0645\u0646\u062a\u0634\u0631 \u0634\u0648\u062f (founder standing decision 2026-11-15: glossary terms carry no DES); page-bound founder_without_des entry written to .dentcast/des-exemptions.json at the final page bytes before C.6",
        "status": "skipped"
      },
      {
        "evidence": [
          "4.7: related_cap --glossary-room reviewed (49 with room). Linked: esthetic-resin-cements (\u00ab\u0644\u0645\u06cc\u0646\u06cc\u062a \u0633\u0631\u0627\u0645\u06cc\u06a9\u06cc\u00bb, page discusses laminate cementation 3x). Skipped borderline: light-cure-resin-cement, silica-based-ceramics, dental-ceramics, polycrystalline-ceramics, mdp (related material/cement concepts whose pages do not discuss veneers). lithium-disilicate, feldspathic-porcelain, smile-design, zirconia: at cap / not listed with room"
        ],
        "id": "C.4.7",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.7-\u0628 cross_link_candidates --slug laminate-veneer: 20 candidates (15 AUTO, 5 ASK). Applied 15 AUTO via cross_link_apply.py (chairside-1/32/35/45, dentai-10, insight-36/79/107/120/121, meta-1, notecast episode-37/38, share-22/60); text gate OK on all 15; applier LF-normalised 10 CRLF files, CRLF restored so each diff is 1/1 line. ASK not applied (standing acceptance): glued insight-37, share-8 (only suffixed occurrences); density video-15 (53.6/1k), insight-92 (21.9/1k), share-27 (12.7/1k). Re-run: 15 moved to already-links bucket"
        ],
        "id": "C.4.7-b",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.8 inline links (first technical occurrence, plain <a> as glossary bodies use): \u0633\u0631\u0627\u0645\u06cc\u06a9\u200c\u0647\u0627\u06cc \u0633\u06cc\u0644\u06cc\u06a9\u0627\u200c\u0628\u06cc\u0633->silica-based-ceramics, \u0641\u0644\u062f\u0633\u067e\u0627\u062a\u06cc\u06a9->feldspathic-porcelain, \u0644\u06cc\u062a\u06cc\u0648\u0645 \u062f\u06cc\u200c\u0633\u06cc\u0644\u06cc\u06a9\u0627\u062a->lithium-disilicate, \u0633\u0627\u06cc\u0644\u0627\u0646->silane, \u0633\u0631\u0627\u0645\u06cc\u06a9 \u067e\u0644\u06cc\u200c\u06a9\u0631\u06cc\u0633\u062a\u0627\u0644\u06cc\u0646->polycrystalline-ceramics, \u0633\u0646\u062f\u0628\u0644\u0627\u0633\u062a->sandblasting, MDP->mdp, \u062d\u0644\u0642\u0647\u200c\u06cc \u0639\u0627\u062c\u06cc->ferrule-effect, \u0645\u0642\u0627\u0648\u0645\u062a->resistance, \u062f\u0646\u062f\u0627\u0646\u200c\u0642\u0631\u0648\u0686\u0647->bruxism. Skipped borderline: \u06af\u06cc\u0631->retention (generic-reading word, density), \u0632\u06cc\u0631\u06a9\u0648\u0646\u06cc\u0627->zirconia (polycrystalline link covers it), \u0641\u0627\u0632 \u06af\u0644\u0627\u0633->glass-phase, \u0645\u0627\u06a9\u200c\u0622\u067e->smile-design, \u06af\u0627\u06cc\u062f \u0642\u062f\u0627\u0645\u06cc->canine-guidance (not the same concept), brain pages (go to 4.9)"
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.9: section had 1 (pillar capsule), 4 free; added insight-121 (zirconia laminate, bond vs extended prep), dentai-30 (veneer on enamel/dentin/composite), episodes/episode-38 (mock-up driven laminate prep), share-60 (laminate material and longevity). Skipped for budget: share-27, share-8, episode-37, episode-148/149, insight-37, chairside-35, dentai-10, notecast-38 (twin of ep-38); litecast/lite-CAST7 excluded (Hard Rule 10). Now 5/5"
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.11: 6 DefinedTerms in plus/faq-corpus.json byContent[glossary/laminate-veneer] (#flashcards-c1..c6; c1-c2 authored, c3-c6 from FAQ 0-3, rewritten as concept cards); FAQ 4-6 not carded (4 covered by c3/c1, 5 by c2, 6 decision-shaped); verify_publish 4.11 rows ok"
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "4.12: FAQPage 7 questions, self-contained; 6 binary with explicit verdict (5 \u062e\u06cc\u0631, 1 \u0628\u0644\u0647), 1 open decision question (excluded from scored bank by design); verify_publish 4.12 rows ok. 4.12-\u0628: documented skip for glossary terms"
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
        "reason": "Glossary publish writes no dentcast-brain.json entry (step 5.0 runs on every publish that writes a brain entry); the glossary.json schema template (latest entry icdas) has no hashtags key and the page template has no chip row, so there is no tag list to standardize (Hard Rule 5 parity)",
        "status": "skipped"
      },
      {
        "evidence": [
          "Glossary term record: glossary/glossary.json entry laminate-veneer with exact key set of latest entry (slug,title,fa_title,synonyms,url,pillar{primary,secondary,subtopic}); no dentcast-brain.json entry for glossary"
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "pillar esthetic/veneers-laminates verified against live PILLARS; C.2.5 capsule /pillar/esthetic/ matches; no new subtopic"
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
        "reason": "Glossary term: reference type, writes no specialist brain entry and is not a pathway step (verify_publish 5.6 pathway skip); 4.12-\u0628 exam questions: documented skip for glossary terms (module 07), no M2",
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
      "chairside/chairside-1.html",
      "chairside/chairside-32.html",
      "chairside/chairside-35.html",
      "chairside/chairside-45.html",
      "dentai/dentai-10.html",
      "glossary/esthetic-resin-cements.html",
      "glossary/glossary.json",
      "glossary/laminate-veneer.html",
      "insight/insight-107.html",
      "insight/insight-120.html",
      "insight/insight-121.html",
      "insight/insight-36.html",
      "insight/insight-79.html",
      "metanotes/meta-1.html",
      "notecast/episode-37.html",
      "notecast/episode-38.html",
      "plus/faq-corpus.json",
      "sharehub/share-22.html",
      "sharehub/share-60.html",
      "tools/dentcast_publish_shortcuts.py"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: .dentcast/des-exemptions.json, chairside/chairside-1.html, chairside/chairside-32.html, chairside/chairside-35.html, chairside/chairside-45.html, dentai/dentai-10.html, glossary/esthetic-resin-cements.html, glossary/glossary.json, glossary/laminate-veneer.html, insight/insight-107.html, insight/insight-120.html, insight/insight-121.html, insight/insight-36.html, insight/insight-79.html, metanotes/meta-1.html, notecast/episode-37.html, notecast/episode-38.html, plus/faq-corpus.json, sharehub/share-22.html, sharehub/share-60.html, tools/dentcast_publish_shortcuts.py"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
