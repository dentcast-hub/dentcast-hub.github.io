# Publication handoff

Semantic progress and evidence; current Git facts are read from Git.
- Schema: publish-handoff-v3
- Content: "episodes/episode-165"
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
    "category": "dentcast",
    "content_id": "episodes/episode-165",
    "context": {
      "approvals": [
        {
          "decision": "Food Impaction in Dentistry: Revisited :part3",
          "evidence": [
            "agent proposal under standing acceptance (Hard Rule 14)"
          ],
          "scope": "title",
          "status": "confirmed"
        },
        {
          "decision": "\u06af\u06cc\u0631 \u063a\u0630\u0627\u06cc\u06cc \u062f\u0631 \u062f\u0646\u062f\u0627\u0646\u067e\u0632\u0634\u06a9\u06cc | \u0642\u0633\u0645\u062a \u0633\u0648\u0645\n\n\u062f\u0631 \u0633\u0648\u0645\u06cc\u0646 \u0648 \u0622\u062e\u0631\u06cc\u0646 \u0642\u0633\u0645\u062a \u0627\u0632 \u0628\u0631\u0631\u0633\u06cc \u0645\u0642\u0627\u0644\u0647 Food Impaction in Dentistry\u060c \u0633\u0631\u0627\u063a \u0631\u0648\u0634\u200c\u0647\u0627\u06cc \u062f\u0631\u0645\u0627\u0646 \u06af\u06cc\u0631 \u063a\u0630\u0627\u06cc\u06cc \u0645\u06cc\u200c\u0631\u06cc\u0645\u061b \u0645\u0634\u06a9\u0644\u06cc \u06a9\u0647 \u062a\u0634\u062e\u06cc\u0635 \u0639\u0644\u062a \u0648 \u0627\u0646\u062a\u062e\u0627\u0628 \u062f\u0631\u0645\u0627\u0646 \u0645\u0646\u0627\u0633\u0628 \u0628\u0631\u0627\u06cc \u0627\u0648\u0646\u060c \u0647\u0645\u06cc\u0634\u0647 \u0628\u0647 \u0633\u0627\u062f\u06af\u06cc \u0686\u06cc\u0632\u06cc \u06a9\u0647 \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0647 \u0646\u06cc\u0633\u062a.\n\n\u062f\u0631 \u0627\u06cc\u0646 \u0642\u0633\u0645\u062a\u060c \u0636\u0645\u0646 \u0645\u0631\u0648\u0631 \u062a\u0648\u0635\u06cc\u0647\u200c\u0647\u0627\u06cc \u0645\u0642\u0627\u0644\u0647\u060c \u0628\u0639\u0636\u06cc \u0627\u0632 \u0627\u0648\u0646\u200c\u0647\u0627 \u0631\u0648 \u0627\u0632 \u062f\u06cc\u062f\u06af\u0627\u0647 \u06a9\u0644\u06cc\u0646\u06cc\u06a9\u06cc \u0647\u0645 \u0628\u0631\u0631\u0633\u06cc \u0648 \u0646\u0642\u062f \u0645\u06cc\u200c\u06a9\u0646\u06cc\u0645.",
          "evidence": [
            "founder-supplied, copied verbatim (Hard Rule 16)"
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
          "decision": "Founder authored three exact MCQ stems/options/keys, source message 2027-01-01 founder chat, supplied three questions; all three are scoped approval; draft-check on founder text q2/q3 length >1.25, preserve founder wording unless a later explicit edit is approved",
          "evidence": [
            "Founder message 2027-01-01 founder chat, supplied three questions; Q1 key B, Q2 key C, Q3 key A; draft-check: q1 pass, q2 and q3 option length flags"
          ],
          "kind": "m2_exam_questions_v1",
          "status": "confirmed",
          "step": "B.5"
        },
        {
          "decision": "Wired 165 prev to 164, 164 next to 165; repaired existing 164 caption self-link to actual 163. Ledger auto-skips C.4.6 for dentcast; explicit series navigation covered here.",
          "evidence": [
            "git diff scoped prev-next and caption anchor, unchanged caption text"
          ],
          "kind": "episode-series-navigation"
        },
        {
          "decision": "Founder explicitly approved exact three option wording edits: Q2 A \u0627\u0641\u0632\u0627\u06cc\u0634 \u0641\u0634\u0627\u0631 \u0628\u0631 \u067e\u0627\u067e\u06cc\u0644\u0627 \u0628\u0631\u0627\u06cc \u0631\u0634\u062f \u0622\u0646; Q2 C \u06a9\u0627\u0647\u0634 \u0627\u0628\u0639\u0627\u062f \u0627\u0645\u0628\u0631\u0627\u0698\u0648\u0631 \u062f\u0631 \u0646\u0627\u062d\u06cc\u0647 \u062c\u06cc\u0646\u062c\u06cc\u0648\u0627\u0644; Q3 B \u0631\u0627\u0628\u0637\u0647 \u0627\u06a9\u0644\u0648\u0632\u0627\u0644\u06cc \u0627\u0632 \u0646\u0648\u0639 Cusp\u2013Fossa. Keys unchanged B/C/A.",
          "evidence": [
            "2027-01-01 founder chat, option length edits: \u0627\u0639\u0645\u0627\u0644 \u06a9\u0646",
            "draft-check 0 errors 0 warnings"
          ],
          "kind": "m2_founder_length_edits",
          "status": "confirmed",
          "step": "B.5"
        },
        {
          "decision": "Founder explicitly requested ep163/164 marked first/second; 164 already part2 and existing 163 gets :part1 consistently in FA+existing EN mirror and data; article citation unchanged. New ep165 has no EN mirror.",
          "evidence": [
            "Founder request 2027-01-01 13:53 Tehran"
          ],
          "kind": "founder_series_title_update"
        },
        {
          "evidence": [
            "first paragraph of episodes/episode-165.html"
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
                "C.4.13: DES v3.7 reused exact from episodes/episode-164 (source DOI 10.3290/j.ohpd.b4172837, full paper 14-page cabinet P2957 PDF). Both stored hashes identical. des_repair 0 repairs, 0 unverified quotes; des_record_guard check PASS; verify_publish --des-text PASS. 22/D ETIOLOGY, nonprovisional, no Fidelity field (audio episode). No DOI or quartile guessed."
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
                "C.2.4: PILLARS live: treatment-planning / comprehensive-diagnosis, strongest as etiologic diagnosis and treatment decision, matching ep163/164; fixed-pros and occlusion narrower alternatives"
              ],
              "scope": "taxonomy",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.4.7: related_cap --glossary-room reviewed: 0 clinically matched available terms; no food-impaction/occlusion/papilla/proximal-contact terms with free slot; unrelated bonding, ceramics and material terms skipped",
                "C.4.8: Reviewed exact caption against glossary and existing entry concepts, no standalone technical concept with an exact distinct page match; generic words diagnosis/treatment not linked. Prior parts named only implicitly, so reserved for related block.",
                "C.4.9: Related block 1 pillar +4 strong links exactly cap 5: siblings ep163,164 first; insight73 treating inflammation from food impaction, insight69 proximal contact management. Further meta12 and chairside62,77 not added because cap reached."
              ],
              "scope": "links",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.0: 8 existing canonical tags (no mint/bridge): #\u062f\u0646\u062a\u06a9\u0633\u062a #\u06af\u06cc\u0631_\u063a\u0630\u0627\u06cc\u06cc #\u062a\u0634\u062e\u06cc\u0635_\u0627\u0641\u062a\u0631\u0627\u0642\u06cc #\u0628\u0633\u062a\u0646_\u06a9\u0627\u0646\u062a\u06a9\u062a #\u06a9\u0627\u0646\u062a\u06a9\u062a_\u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644 #\u06a9\u0627\u0646\u062a\u0648\u0631_\u062a\u0631\u0645\u06cc\u0645 #\u067e\u0627\u067e\u06cc\u0644\u0627 #\u062a\u0646\u0638\u06cc\u0645_\u0627\u06a9\u0644\u0648\u0698\u0646. Questions: \u0639\u0644\u062a \u06af\u06cc\u0631 \u063a\u0630\u0627\u06cc\u06cc \u0648\u0642\u062a\u06cc \u06a9\u0627\u0646\u062a\u06a9\u062a \u0628\u0633\u062a\u0647 \u0627\u0633\u062a\u061f \u06a9\u062f\u0627\u0645 \u062f\u0631\u0645\u0627\u0646 \u062f\u0631 \u06a9\u0627\u0646\u062a\u06a9\u062a \u0628\u0627\u0632\u061f \u062f\u0631 \u062a\u062d\u0644\u06cc\u0644 \u067e\u0627\u067e\u06cc\u0644\u0627 \u0627\u0635\u0644\u0627\u062d \u06a9\u0627\u0646\u062a\u0648\u0631 \u0686\u06af\u0648\u0646\u0647\u061f \u0686\u0647 \u0631\u0627\u0628\u0637\u0647 \u0627\u06a9\u0644\u0648\u0632\u0627\u0644\u06cc \u0628\u0627 \u067e\u0627\u06cc\u062f\u0627\u0631\u06cc \u062a\u0645\u0627\u0633 \u0645\u0631\u062a\u0628\u0637 \u0627\u0633\u062a\u061f Caption diagnosis/treatment and founder MCQs plus full article rationale. Specific tag \u0628\u0633\u062a\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a has 2 existing pages and matches source restorative interventions, rank 3 REACHABLE. All existing canonical concepts."
              ],
              "scope": "hashtags",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5: Exact same brain and feed key order, 165 appended absolute tail; title and exact Persian founder caption, 27:03 source URL; changed only corresponding 163 title surfaces incl existing EN (user scoped). Tags synced, hashtag_ref check PASS, cabinet check PASS; no local generators."
              ],
              "scope": "content_record",
              "status": "resolved"
            },
            {
              "evidence": [
                "C.5.6: Strong actual sibling pathways fixed-pros and treatment-planning placed after ep164, no milestone. Other scored STRONG outputs false series matches (implant-prosthetic/esthetic/occlusion/implant-surgical/digital/biomimetic) not placed: different conceptual series and two-full-pathway cap. All 3 founder-supplied MCQs written exact with 3 exact approved length edits, draft-check PASS (0/0) and validate_exam_questions --content PASS. Published pathway bank draws in both pathways.",
                "C.5.6-b: bundle-crown-prep rejected at gate 2: part3 of 3, part1 absent in bundle, deep continuation. No other candidate bundles for full pathways joined; no bundle updates."
              ],
              "scope": "pathways",
              "status": "resolved"
            },
            {
              "evidence": [
                "first Pulse line of index.html links /episodes/episode-165.html"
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
          "Read canonical dentcast no attached paper, no Challenge, research, single source pack; latest origin/main 7821fcc"
        ],
        "id": "rules",
        "module": "01-hard-rules.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Founder provided original caption, audio URL and duration; no article attached (existing paper cabinet P2957)"
        ],
        "id": "0",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Parsed brain once: most recent dentcast episode 164, 9 exact keys, exact dentcast.json schema; live PILLARS reviewed"
        ],
        "id": "A",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "dentcast: explicitly new podcast episode"
        ],
        "id": "B.1",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "165 = latest 164 +1; founder explicitly identified 165"
        ],
        "id": "B.2",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Founder provided exact Persian caption in chat 2027-01-01 13:57 Tehran"
        ],
        "id": "B.3",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Caption natural; founder caption is literal, no rewrite (Hard Rule 16)"
        ],
        "id": "B.3.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Founder provided duration 27:03 and ArvanCloud URL; direct download from cloud returned 503; founder supplied 27:03, not estimated"
        ],
        "id": "B.4",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "No accompanying article attachment; existing cabinet P2957"
        ],
        "id": "B.4.7",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Research basket 2: Truong et al 2023 DOI 10.3290/j.ohpd.b4172837, existing full-text DES for ep163,164; exact paper recovered from cabinet drive, 14-page PDF"
        ],
        "id": "B.4.8",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Ordinary audio episode, not Challenge"
        ],
        "id": "B.4.9",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Founder provided exact questions and keys; M2 answered (his own authored wording). Pulse draft: \u0627\u067e\u06cc\u0632\u0648\u062f \u06f1\u06f6\u06f5 \u062f\u0646\u062a\u200c\u06a9\u0633\u062a \u0628\u0627 \u0639\u0646\u0648\u0627\u0646\u0650 \u00abFood Impaction in Dentistry: Revisited :part3\u00bb \u0645\u0646\u062a\u0634\u0631 \u0634\u062f."
        ],
        "id": "B.5",
        "module": "02-routing-intake.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Not LiteCast: normal core audio episode"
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
          "Template locked episodes/episode-164.html, git diff --quiet clean (same-type)"
        ],
        "id": "C.1",
        "module": "03-litecast-and-page.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Cloned same-type page, correct canonical .org, 27:03 all displays, exact caption, article source, no English toggle; presentation_lint PASS; no template changes yet"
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
          "PILLARS live: treatment-planning / comprehensive-diagnosis, strongest as etiologic diagnosis and treatment decision, matching ep163/164; fixed-pros and occlusion narrower alternatives"
        ],
        "id": "C.2.4",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Exactly one existing related block /pillar/treatment-planning/ canonical root; core episode no separate dc-related-section"
        ],
        "id": "C.2.5",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "episodes.html generated by build_episodes.py from dentcast.json and brain; runner C.8 regenerates, not manual"
        ],
        "id": "C.2.6",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "datePublished/dateModified 2027-01-01, visible Fri 01 Jan 2027, duration PT27M3S verified"
        ],
        "id": "C.3",
        "module": "04-taxonomy-and-navigation.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "git diff --quiet -- episodes/episode-164.html PASS before authorized prev-next update"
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
          "DES v3.7 reused exact from episodes/episode-164 (source DOI 10.3290/j.ohpd.b4172837, full paper 14-page cabinet P2957 PDF). Both stored hashes identical. des_repair 0 repairs, 0 unverified quotes; des_record_guard check PASS; verify_publish --des-text PASS. 22/D ETIOLOGY, nonprovisional, no Fidelity field (audio episode). No DOI or quartile guessed."
        ],
        "id": "C.4.13",
        "module": "08-des-fidelity.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "related_cap --glossary-room reviewed: 0 clinically matched available terms; no food-impaction/occlusion/papilla/proximal-contact terms with free slot; unrelated bonding, ceramics and material terms skipped"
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
          "Reviewed exact caption against glossary and existing entry concepts, no standalone technical concept with an exact distinct page match; generic words diagnosis/treatment not linked. Prior parts named only implicitly, so reserved for related block."
        ],
        "id": "C.4.8",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Related block 1 pillar +4 strong links exactly cap 5: siblings ep163,164 first; insight73 treating inflammation from food impaction, insight69 proximal contact management. Further meta12 and chairside62,77 not added because cap reached."
        ],
        "id": "C.4.9",
        "module": "05-semantic-linking.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "3 authored atomic DefinedTerm cards: food escape grooves, gingival embrasure modification, long-term proximal contact stability; IDs flashcards-c1-c3; based on founder-authored exam concepts and source article. Separate wording, no FAQ near-copy."
        ],
        "id": "C.4.11",
        "module": "07-flashcards-and-quiz.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "3 self-contained yes/no FAQ (answers explicit \u0628\u0644\u0647/\u062e\u06cc\u0631); question concepts from founder supplied exact questions and full source. No article deixis. FAQ separate from flashcards; exam rows at C.5.6."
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
          "8 existing canonical tags (no mint/bridge): #\u062f\u0646\u062a\u06a9\u0633\u062a #\u06af\u06cc\u0631_\u063a\u0630\u0627\u06cc\u06cc #\u062a\u0634\u062e\u06cc\u0635_\u0627\u0641\u062a\u0631\u0627\u0642\u06cc #\u0628\u0633\u062a\u0646_\u06a9\u0627\u0646\u062a\u06a9\u062a #\u06a9\u0627\u0646\u062a\u06a9\u062a_\u067e\u0631\u0648\u06af\u0632\u06cc\u0645\u0627\u0644 #\u06a9\u0627\u0646\u062a\u0648\u0631_\u062a\u0631\u0645\u06cc\u0645 #\u067e\u0627\u067e\u06cc\u0644\u0627 #\u062a\u0646\u0638\u06cc\u0645_\u0627\u06a9\u0644\u0648\u0698\u0646. Questions: \u0639\u0644\u062a \u06af\u06cc\u0631 \u063a\u0630\u0627\u06cc\u06cc \u0648\u0642\u062a\u06cc \u06a9\u0627\u0646\u062a\u06a9\u062a \u0628\u0633\u062a\u0647 \u0627\u0633\u062a\u061f \u06a9\u062f\u0627\u0645 \u062f\u0631\u0645\u0627\u0646 \u062f\u0631 \u06a9\u0627\u0646\u062a\u06a9\u062a \u0628\u0627\u0632\u061f \u062f\u0631 \u062a\u062d\u0644\u06cc\u0644 \u067e\u0627\u067e\u06cc\u0644\u0627 \u0627\u0635\u0644\u0627\u062d \u06a9\u0627\u0646\u062a\u0648\u0631 \u0686\u06af\u0648\u0646\u0647\u061f \u0686\u0647 \u0631\u0627\u0628\u0637\u0647 \u0627\u06a9\u0644\u0648\u0632\u0627\u0644\u06cc \u0628\u0627 \u067e\u0627\u06cc\u062f\u0627\u0631\u06cc \u062a\u0645\u0627\u0633 \u0645\u0631\u062a\u0628\u0637 \u0627\u0633\u062a\u061f Caption diagnosis/treatment and founder MCQs plus full article rationale. Specific tag \u0628\u0633\u062a\u0646 \u06a9\u0627\u0646\u062a\u06a9\u062a has 2 existing pages and matches source restorative interventions, rank 3 REACHABLE. All existing canonical concepts."
        ],
        "id": "C.5.0",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Exact same brain and feed key order, 165 appended absolute tail; title and exact Persian founder caption, 27:03 source URL; changed only corresponding 163 title surfaces incl existing EN (user scoped). Tags synced, hashtag_ref check PASS, cabinet check PASS; no local generators."
        ],
        "id": "C.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Brain primary treatment-planning / comprehensive-diagnosis exact match to C.2.4 decision; related pillar root capsule verified; no new taxonomy"
        ],
        "id": "C.5.5",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "Strong actual sibling pathways fixed-pros and treatment-planning placed after ep164, no milestone. Other scored STRONG outputs false series matches (implant-prosthetic/esthetic/occlusion/implant-surgical/digital/biomimetic) not placed: different conceptual series and two-full-pathway cap. All 3 founder-supplied MCQs written exact with 3 exact approved length edits, draft-check PASS (0/0) and validate_exam_questions --content PASS. Published pathway bank draws in both pathways."
        ],
        "id": "C.5.6",
        "module": "10-brain-and-pathways.md",
        "reason": null,
        "status": "completed"
      },
      {
        "evidence": [
          "bundle-crown-prep rejected at gate 2: part3 of 3, part1 absent in bundle, deep continuation. No other candidate bundles for full pathways joined; no bundle updates."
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
      "dentcast.json",
      "episodes/en/episode-163.html",
      "episodes/episode-163.html",
      "episodes/episode-164.html",
      "episodes/episode-165.html",
      "index.html",
      "plus/des-scores.json",
      "plus/exam-questions.json",
      "plus/faq-corpus.json",
      "plus/pathways.json"
    ]
  },
  "reconciliation": {
    "note": "Index-only refresh after staging delivery paths: dentcast-brain.json, dentcast-hashtag-reference.json, dentcast.json, episodes/en/episode-163.html, episodes/episode-163.html, episodes/episode-164.html, episodes/episode-165.html, index.html, plus/des-scores.json, plus/exam-questions.json, plus/faq-corpus.json, plus/pathways.json"
  },
  "schema": "publish-handoff-v3"
}
```
<!-- /dentcast-publish-state-v1 -->
