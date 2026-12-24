"""Queue lane: byte-preserving writers, manifest refusals, deterministic pieces."""
import hashlib
import re
import json
import struct
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))

import dentcast_text_io as tio  # noqa: E402
import queue_apply as qa  # noqa: E402
import queue_manifest as qm  # noqa: E402


def additions_only(old, new):
    return qa.additions_only(old.encode(), new.encode())


class JsonAppendTests(unittest.TestCase):
    CRLF = '{\r\n  "byContent": {\r\n    "a/b-1": {\r\n      "x": 1\r\n    }\r\n  },\r\n  "list": [\r\n    1,\r\n    2\r\n  ]\r\n}\r\n'
    LF = CRLF.replace("\r\n", "\n")

    def test_object_key_crlf_only_additions(self):
        new = tio.json_append(self.CRLF, ["byContent"], {"q": [1]}, key="a/b-2")
        self.assertEqual(json.loads(new)["byContent"]["a/b-2"], {"q": [1]})
        self.assertTrue(additions_only(self.CRLF, new))
        self.assertNotIn("\n", new.replace("\r\n", ""))

    def test_object_key_lf(self):
        new = tio.json_append(self.LF, ["byContent"], {"q": 1}, key="a/b-2")
        self.assertNotIn("\r", new)
        self.assertTrue(additions_only(self.LF, new))

    def test_array_append_and_after(self):
        new = tio.json_append(self.CRLF, ["list"], 3)
        self.assertEqual(json.loads(new)["list"], [1, 2, 3])
        new = tio.json_append(self.CRLF, ["list"], 9, after=0)
        self.assertEqual(json.loads(new)["list"], [1, 9, 2])
        self.assertTrue(additions_only(self.CRLF, new))

    def test_refuses_existing_key(self):
        with self.assertRaises(KeyError):
            tio.json_append(self.CRLF, ["byContent"], {}, key="a/b-1")

    def test_replace_scalar(self):
        s = '{\n  "n": 41,\n  "t": {"k": 2}\n}\n'
        new = tio.json_replace_scalar(s, ["n"], 42)
        self.assertEqual(new, s.replace("41", "42"))

    def test_mixed_file_follows_last_child_newline(self):
        s = '{\r\n  "a": 1,\n  "b": 2\n}\n'
        new = tio.json_append(s, [], 3, key="c")
        self.assertIn(',\n  "c": 3', new)

    def test_real_repository_files_round_trip(self):
        for rel, path, key in (("dentcast-brain.json", [], None), ("plus/faq-corpus.json", ["byContent"], "__t"),
                               ("plus/exam-questions.json", ["byContent"], "__t"),
                               ("plus/des-scores.json", [], "__t"), ("plus/pathways.json", [], None)):
            old = tio.read_raw(ROOT / rel)
            new = tio.json_append(old, path, {"probe": True}, key=key)
            self.assertTrue(additions_only(old, new), rel)
            self.assertEqual(len(new.splitlines()) - len(old.splitlines()), 3, rel)


class TailAndRenderTests(unittest.TestCase):
    def test_sources_tail_split(self):
        body, tail = qm.split_sources_tail("متن\n\n---\n\n[doi:10.1/x](https://doi.org/10.1/x)\n")
        self.assertEqual(body, "متن")
        self.assertEqual(tail, ["[doi:10.1/x](https://doi.org/10.1/x)"])

    def test_divider_with_prose_is_body(self):
        md = "الف\n\n---\n\nیک جملهٔ واقعی\n"
        self.assertEqual(qm.split_sources_tail(md), (md, []))

    def test_residue_scan_skips_own_links_to_the_template_page_only(self):
        # queue 19 → share-50 cloned from share-49 while its frozen 4.9 links to share-49
        title = "نسبت تاج به ریشه"
        cap = f'<a href="/sharehub/share-49.html" class="dc-related-capsule">{title}</a>'
        doc = f'<p>متن</p>\n{cap}\n'
        scan = qa.own_links_out(doc, "share-49.html", [("/sharehub/share-49.html", title)], None, "متن")
        self.assertNotIn(title, scan)
        self.assertNotIn("share-49.html", scan)
        linker = qa.Linker([{"phrase": "متن", "href": "/sharehub/share-49.html"}])
        body = qa.render_body("متن", {}, None, linker)
        self.assertEqual(qa.own_links_out(body, "share-49.html", [], linker, "متن").count("share-49"), 0)
        # a leftover the tool did not put there is still seen
        left = f'<title>{title}</title>\n<link rel="canonical" href="https://x/sharehub/share-49.html">\n{cap}'
        scan = qa.own_links_out(left, "share-49.html", [("/sharehub/share-49.html", title)], None, "")
        self.assertIn(title, scan)
        self.assertIn("share-49.html", scan)
        # no own link to the template page: the page is read as it is
        self.assertEqual(qa.own_links_out(doc, "share-49.html", [("/sharehub/share-43.html", "x")], None, ""), doc)

    def test_links_first_occurrence_not_in_heading(self):
        md = "## سایلن\n\nاول سایلن و باز سایلن.\n\n- سایلن\n"
        out = qa.render_body(md, {}, None, qa.Linker([{"phrase": "سایلن", "href": "/glossary/silane.html"}]))
        self.assertEqual(out.count('href="/glossary/silane.html"'), 1)
        self.assertIn("<h2>سایلن</h2>", out)
        self.assertIn('<p>اول <a href="/glossary/silane.html">سایلن</a> و باز سایلن.</p>', out)

    def test_note_list_bold_image(self):
        md = "**بند**: متن\n\n- یک\n- دو\n\n> (توضیح)\n\n[[تصویر:01]]\n"
        imgs = {"01": {"alt_fa": "الت", "caption_fa": "زیرنویس", "w": 10, "h": 20}}
        out = qa.render_body(md, imgs, lambda k: f"/x/fig{int(k)}.webp", qa.Linker([]))
        self.assertIn("<p><strong>بند</strong>: متن</p>", out)
        self.assertIn("<ul><li>یک</li><li>دو</li></ul>", out)
        self.assertIn('role="note"', out)
        self.assertIn('<img src="/x/fig1.webp" alt="الت" width="10" height="20"', out)
        self.assertIn("<figcaption>زیرنویس</figcaption>", out)

    def test_unknown_image_marker_refuses(self):
        with self.assertRaises(qm.QueueRefusal):
            qa.render_body("[[تصویر:02]]", {}, lambda k: "", qa.Linker([]))

    def test_sharehub_body_end_with_and_without_author_block(self):
        live = (qa.ROOT / "sharehub/share-60.html").read_text(encoding="utf-8").replace("\r\n", "\n")
        bare_fa = '<div class="sh-dialogue">\n<p>x</p>\n</div>\n</div>\n\n\n<div class="dc-related-section">\n'
        bare_en = '<div class="sh-dialogue">\n<p>x</p>\n</div>\n</div>\n</main>\n'
        for name, doc, bare in (("share-60", live, False), ("bare fa", bare_fa, True), ("bare en", bare_en, True)):
            pat, got = qa.body_end_pattern(doc, '<div class="sh-dialogue">')
            self.assertEqual(got, bare, name)
            start = doc.index('<div class="sh-dialogue">\n') + len('<div class="sh-dialogue">\n')
            self.assertIsNotNone(re.search(pat, doc[start:], re.S), name)

    def test_webp_size_vp8x(self):
        data = b"RIFF" + b"\0" * 4 + b"WEBPVP8X" + b"\0" * 8 + (247).to_bytes(3, "little") + (392).to_bytes(3, "little")
        self.assertEqual(qa.webp_size(data), (248, 393))

    def test_exam_id_minting(self):
        self.assertEqual("r-" + hashlib.sha1(b"sharehub/share-44|publish-1").hexdigest()[:8], "r-741513d1")


class PulseTests(unittest.TestCase):
    def test_top_in_bottom_out_seven(self):
        lis = "".join(f"          <li>L{i}</li>\r\n" for i in range(7))
        doc = f'<ul class="dc-pulse-list">\r\n{lis}</ul>'
        w = qa.Writes()
        w.put("index.html", doc)
        r = qa.pulse(w, "sharehub", "sharehub/share-9", {"pulse": {"link_phrase": "عنوان", "text": None}})
        new = w.text("index.html")
        self.assertEqual(new.count("<li>"), 7)
        self.assertIn('<li><a href="/sharehub/share-9.html">عنوان</a></li>\r\n          <li>L0</li>', new)
        self.assertNotIn("L6", new)
        self.assertIn("L6", r["dropped"])

    def test_wrong_count_refuses(self):
        w = qa.Writes()
        w.put("index.html", '<ul class="dc-pulse-list">\n<li>a</li>\n</ul>')
        with self.assertRaises(qm.QueueRefusal):
            qa.pulse(w, "sharehub", "sharehub/share-9", {"pulse": {"link_phrase": "x", "text": None}})


class ManifestTests(unittest.TestCase):
    def make_item(self, status="آماده", lock="", extra=None):
        d = Path(tempfile.mkdtemp()) / "07-sharehub-test"
        (d / "05-DES-Fidelity").mkdir(parents=True)
        files = {"01-متن.md": "متن بدنه.\n", "02-عنوان-کپشن.md": "## عنوان\nعنوان یک\n\n## کپشن\nکپشن یک\n",
                 "05-DES-Fidelity/des.json": "{}"}
        files.update(extra or {})
        for rel, t in files.items():
            (d / rel).parent.mkdir(parents=True, exist_ok=True)
            (d / rel).write_text(t, encoding="utf-8")
        (d / "00-وضعیت.md").write_text(f"- وضعیت: {status}\n- قفل: {lock}\n", encoding="utf-8")
        sums = "".join(f"{hashlib.sha256((d / r).read_bytes()).hexdigest()}  {r}\n" for r in sorted(files))
        (d / "SHA256SUMS").write_text(sums, encoding="utf-8")
        return d

    def test_ready_item_loads(self):
        info = qm.load_item(self.make_item())
        self.assertEqual(info["nn"], "07")

    def test_hash_mismatch_refuses(self):
        d = self.make_item()
        (d / "01-متن.md").write_text("تغییر\n", encoding="utf-8")
        with self.assertRaises(qm.QueueRefusal) as e:
            qm.load_item(d)
        self.assertEqual(e.exception.code, "SHA256_MISMATCH")

    def test_status_row_in_sums_is_tolerated(self):
        d = self.make_item()
        with open(d / "SHA256SUMS", "a", encoding="utf-8") as f:
            f.write("0" * 64 + "  00-وضعیت.md\n")
        self.assertEqual(qm.load_item(d)["sums"]["tolerated"][0]["matches"], False)

    def test_not_ready_and_foreign_lock_refuse(self):
        with self.assertRaises(qm.QueueRefusal):
            qm.load_item(self.make_item(status="در حال آماده‌سازی"))
        with self.assertRaises(qm.QueueRefusal) as e:
            qm.load_item(self.make_item(lock="Codex Work"))
        self.assertEqual(e.exception.code, "FOREIGN_LOCK")
        self.assertTrue(qm.load_item(self.make_item(lock="Claude Code"), agent="Claude Code"))

    def test_missing_fields_are_named_never_inferred(self):
        d = qm.draft(self.make_item())
        miss = qm.missing(d)
        for k in ("credit", "hashtags", "pillar"):
            self.assertIn(k, miss)
        # Hard Rule 12: an item without 06-انگلیسی.md is Persian-only, its English fields are not owed
        self.assertTrue(qm.english_off(d))
        for k in ("title_en", "caption_en", "body_en"):
            self.assertNotIn(k, miss)
        # a 06 that is present but incomplete still owes every English field
        d = qm.draft(self.make_item(extra={"06-انگلیسی.md": "## Caption\nA caption\n"}))
        self.assertFalse(qm.english_off(d))
        for k in ("title_en", "body_en"):
            self.assertIn(k, qm.missing(d))
        self.assertEqual(d["title_fa"]["value"], "عنوان یک")
        # unfrozen 4.7/4.9 and the catalog fall to a recorded mechanical default, never to a guess
        defaults = {x["field"] for x in qm.defaults_of(d)}
        self.assertTrue({"explore_49", "backlinks_47"} <= defaults)

    def test_sharehub_landing_credit_is_read_from_07_never_guessed(self):
        d = qm.draft(self.make_item(extra={"07-ورودی‌ها.md": "سطر\n- فهرست مرور منابع: مطلبی از «Dr. Jane Roe»\n"}))
        self.assertEqual(d["landing_credit"]["value"], "Dr. Jane Roe")
        self.assertEqual(d["landing_credit"]["from"], "07-ورودی‌ها.md:2")
        self.assertIn("landing_credit", qm.PAGE_TEXT)
        d = qm.draft(self.make_item())
        self.assertIsNone(d["landing_credit"]["value"])

    def test_sharehub_paper_abstract_row_is_declared_in_07(self):
        line = "- فهرست مرور منابع: خلاصهٔ ابسترکت از «JPD» با تاریخ «2026-12-11»"
        d = qm.draft(self.make_item(extra={"07-ورودی‌ها.md": "سطر\n" + line + "\n"}))
        self.assertEqual(d["landing_paper"]["value"], {"journal": "JPD", "date": "2026-12-11"})
        self.assertEqual(d["landing_paper"]["from"], "07-ورودی‌ها.md:2")
        self.assertIn("landing_paper", qm.PAGE_TEXT)
        self.assertIsNone(qm.draft(self.make_item())["landing_paper"]["value"])
        self.assertNotIn("landing_paper", {x["field"] for x in qm.defaults_of(qm.draft(self.make_item()))})
        bad = line.replace("2026-12-11", "2026-13-40")
        with self.assertRaises(qm.QueueRefusal) as e:
            qm.draft(self.make_item(extra={"07-ورودی‌ها.md": "سطر\n" + bad + "\n"}))
        self.assertEqual(e.exception.code, "LANDING_PAPER")

    def test_supplement_cannot_override_frozen_value(self):
        item = self.make_item()
        d = qm.draft(item)
        with self.assertRaises(qm.QueueRefusal) as e:
            qm.merge_supplement(item, d, {"title_fa": {"value": "دیگر", "from": "publish-day: x"}})
        self.assertEqual(e.exception.code, "SUPPLEMENT_OVERRIDES_FROZEN")

    def test_supplement_claiming_a_file_must_be_verbatim(self):
        item = self.make_item()
        d = qm.draft(item)
        with self.assertRaises(qm.QueueRefusal):
            qm.merge_supplement(item, d, {"title_en": {"value": "Invented", "from": "02-عنوان-کپشن.md:2"}})
        # page text never comes from publish day (the agent writes no text)
        with self.assertRaises(qm.QueueRefusal) as e:
            qm.merge_supplement(item, d, {"title_en": {"value": "Title", "from": "publish-day: translation"}})
        self.assertEqual(e.exception.code, "SUPPLEMENT_TEXT_NOT_FROZEN")
        # a non-text fact from outside the item is a recorded manual step
        out = qm.merge_supplement(item, d, {"author": {"value": {"name": "x"}, "from": "publish-day: brain"}})
        self.assertEqual(out["_manual"]["value"][0]["field"], "author")

    def test_supplement_origin_may_be_a_line_range(self):
        item = self.make_item()
        (item / "07-ورودی‌ها.md").write_text("سطر\n- `#الف`\n- `#ب`\n", encoding="utf-8")
        d = qm.draft(item)
        out = qm.merge_supplement(item, d, {"hashtags": {"value": ["#الف", "#ب"], "from": "07-ورودی‌ها.md:2-3"}})
        self.assertEqual(out["hashtags"]["value"], ["#الف", "#ب"])
        with self.assertRaises(qm.QueueRefusal):
            qm.merge_supplement(item, d, {"hashtags": {"value": ["#ج"], "from": "07-ورودی‌ها.md:2-3"}})

    def test_keywords_in_prose_file_only_from_list(self):
        self.assertEqual(qm.keyword_lines(["# سر", "", "توضیح", "- a", "- b"]), ["a", "b"])
        self.assertEqual(qm.keyword_lines(["a", "b"]), ["a", "b"])
        self.assertIsNone(qm.keyword_lines(["# سر", "توضیح"]))


class CategoryPiecesTests(unittest.TestCase):
    def test_enabled_categories(self):
        self.assertEqual(set(qa.CATEGORIES), {"sharehub", "notecast", "insight", "chairside", "metanote"})

    def test_metanote_requires_its_page_fields(self):
        d = {"category": {"value": "metanote", "from": "x"}}
        miss = qm.missing(d)
        for k in ("alt_headline_fa", "alt_headline_en", "article_section", "keywords_fa", "keywords_en"):
            self.assertIn(k, miss)
        d["category"]["value"] = "insight"
        self.assertNotIn("alt_headline_fa", qm.missing(d))

    def test_persian_cardinals(self):
        self.assertEqual([qa.fa_cardinal(n) for n in (1, 10, 19, 20, 22, 23)],
                         ["یک", "ده", "نوزده", "بیست", "بیست\u200cودو", "بیست\u200cوسه"])

    def test_persian_ordinals(self):
        self.assertEqual([qa.fa_ordinal(n) for n in (3, 21, 30, 40, 44)],
                         ["سوم", "بیست\u200cویکم", "سی\u200cام", "چهلم", "چهل\u200cوچهارم"])

    def test_bold_line_heading_only_when_text_follows(self):
        b = qa.blocks("**بخش**\nمتن بخش.\n\n**جملهٔ پررنگ مستقل**\n")
        self.assertEqual(b[0], ("h", 4, "بخش"))
        self.assertEqual(b[-1][0], "p")

    def test_insight_and_chairside_figures(self):
        imgs = {"01": {"alt_fa": "الت", "caption_fa": "زیر", "w": 3, "h": 4}}
        out = qa.render_insight("[[تصویر:01]]", imgs, lambda k: "/insight/insight9-1.webp", None, "fa")
        self.assertIn('<figure style="margin:1.25rem auto', out)
        self.assertIn("<figcaption", out)
        out = qa.render_chairside("- یک\n- دو", {}, None, None, "fa")
        self.assertEqual(out, "<ul>\n  <li>یک</li>\n  <li>دو</li>\n</ul>")


class EnglishBodyTests(ManifestTests):
    def test_english_body_stops_after_the_persian_sections(self):
        d = self.make_item(extra={
            "01-متن.md": "مقدمه.\n\n## الف\n\nمتن.\n",
            "06-انگلیسی.md": "## Title\nT\n\n## Caption\nC\n\n## Body\nIntro.\n\n## A\n\nText.\n\n## Translator notes\n- x\n"})
        body = qm.draft(d)["body_en"]["value"]
        self.assertIn("## A", body)
        self.assertNotIn("Translator", body)


class LeadParagraphTests(ManifestTests):
    def test_body_opening_with_a_list_refuses_before_any_write(self):
        d = self.make_item(extra={"01-متن.md": "## شرح حال\n\n- یک\n- دو\n\nپاراگراف.\n"})
        kinds = [b[0] for b in qa.blocks(qm.split_sources_tail((d / "01-متن.md").read_text(encoding="utf-8"))[0])]
        self.assertLess(kinds.index("ul"), kinds.index("p"))


class LegacyFormsTests(ManifestTests):
    """Frozen files written in the other layouts preparation agents used."""

    def test_bullet_images_and_english_metadata(self):
        d = self.make_item(extra={
            "03-تصاویر/تصاویر.md": "## تصویر 01\n- فایل: `01-a.webp`\n- Alt فارسی: الت (عیناً از alt داک)\n"
                                    "- زیرنویس: ندارد: داک زیرنویس نداشت.\n",
            "06-انگلیسی.md": "# Title\nT\n\n# Caption\nC\n\n# Article\nBody.\n\n[[Image:01]]\n\n## Image metadata\n"
                              "- Alt: An alt\n\n---\nوضعیت: تأییدشده\n"})
        (d / "03-تصاویر" / "01-a.webp").write_bytes(b"RIFF")
        dr = qm.draft(d)
        img = qm.plain(dr)["images"][0]
        self.assertEqual((img["file"], img["alt_fa"], img["alt_en"], img["caption_fa"], img["caption_en"]),
                         ("03-تصاویر/01-a.webp", "الت", "An alt", "", ""))
        self.assertEqual((dr["title_en"]["value"], dr["caption_en"]["value"]), ("T", "C"))
        self.assertNotIn("وضعیت", dr["body_en"]["value"])
        self.assertNotIn("Image metadata", dr["body_en"]["value"])

    def test_image_without_a_row_is_still_supplementable(self):
        d = self.make_item(extra={"03-تصاویر/تصاویر.md": "بدون جدول\n"})
        (d / "03-تصاویر" / "01-a.webp").write_bytes(b"RIFF")
        dr = qm.draft(d)
        self.assertIn("images.01.alt_fa", qm.missing(dr))
        (d / "03-تصاویر/تصاویر.md").write_text("الت فارسی\n", encoding="utf-8")
        out = qm.merge_supplement(d, dr, {"images": {"01": {"alt_fa": {"value": "الت فارسی", "from": "03-تصاویر/تصاویر.md:1"}}}})
        self.assertEqual(qm.plain(out)["images"][0]["alt_fa"], "الت فارسی")

    def test_title_heading_level_one_and_provenance_line(self):
        d = self.make_item(extra={"02-عنوان-کپشن.md": "# عنوان\n\nعنوان\n\nمنشأ: بنیان‌گذار\n\n# کپشن\n\nکپشن\n"})
        dr = qm.draft(d)
        self.assertEqual((dr["title_fa"]["value"], dr["caption_fa"]["value"]), ("عنوان", "کپشن"))

    def test_link_pathway_explore_and_backlink_forms(self):
        d = self.make_item(extra={
            "11-لینک‌های-گلاسری.md": (
                "## 4.7 — بک‌لینک\n\n- **`scanner` — `/glossary/scanner.html`: لینک.** متن لینک در «کاوش بیشتر»: «انتقال».\n\n"
                "## 4.8 — لینک\n\n- **عبارت:** «اسکن» (اول)\n- **مقصد:** `/glossary/scanner.html`\n- **تصمیم:** لینک خودکار\n"
                "- لینک ۲ (مرزی): نخستین «طرح» در «…» ← /episodes/episode-1.html\n\n"
                "## 4.9 — کاوش\n\n1. `/insight/insight-6.html` — «عنوان شش». تصمیم ثبت‌شده: لینک.\n"),
            "07-ورودی‌ها.md": "## مسیرهای یادگیری\n- انتخاب روشن: `occlusion`، درج پس از `insight/insight-1` («x»).\n"
                              "- `digital` پیشنهاد نمی‌شود: درج پس از `insight/insight-2`.\n"})
        dr = qm.plain(qm.draft(d))
        self.assertEqual([(x["phrase"], x["href"]) for x in dr["links_48"]],
                         [("اسکن", "/glossary/scanner.html"), ("طرح", "/episodes/episode-1.html")])
        self.assertEqual([(x["term"], x["anchor"]) for x in dr["backlinks_47"]], [("scanner", "انتقال")])
        self.assertEqual([(x["href"], x["label"]) for x in dr["explore_49"]], [("/insight/insight-6.html", "عنوان شش")])
        self.assertEqual([(x["id"], x["after"]) for x in dr["pathway"]], [("occlusion", "insight/insight-1")])

    def test_frozen_batch_orders_the_mint_and_bridge(self):
        d = self.make_item(extra={
            "12-batch.json": json.dumps({"concepts": [{"tag": "#نو"}], "articles": {}}),
            "07-ورودی‌ها.md": "- فهرست: #قدیم #نو\n- bridge: کلید «نو» به library tags موجود full-arch و bar؛ شاهد.\n"})
        dr = qm.plain(qm.draft(d))
        self.assertEqual((dr["mint"], dr["mint_batch"]), (["#نو"], "12-batch.json"))
        self.assertEqual(dr["bridge"], {"map": {"نو": ["full-arch", "bar"]}})

    def test_frozen_catalog_file_is_read(self):
        d = self.make_item(extra={"04-منبع/کاتالوگ.json": json.dumps([{"doi": "10.1/x", "title": "T"}])})
        self.assertEqual(qm.plain(qm.draft(d))["catalog"], [{"doi": "10.1/x", "title": "T"}])

    def test_catalogued_doi_links_the_page_instead_of_duplicating(self):
        text = json.dumps({"papers": [{"id": "P1", "doi": "10.1/X", "linked_episodes": ["a/b"]}],
                           "tag_index": {}, "total_papers": 1}, indent=2)

        class W:
            t = None

            def text(self, rel):
                return W.t

            def put(self, rel, t):
                W.t = t
        W.t = text
        out = qa.catalog(W(), "sharehub/share-9", {"catalog": [{"doi": "10.1/x", "link_existing": True}]})
        self.assertEqual(out["entries"], [{"linked": "P1"}])
        data = json.loads(W.t)
        self.assertEqual((data["papers"][0]["linked_episodes"], data["total_papers"], len(data["papers"])),
                         (["a/b", "sharehub/share-9"], 1, 1))


class RenderFixesTests(unittest.TestCase):
    def test_pipe_table_without_outer_pipes_is_a_table(self):
        md = "نتایج:\n\nنوع| نیرو\nالف| ۹۰۰\nب| ۱۵۵۰\n\nپایان."
        kinds = [b[0] for b in qa.blocks(md)]
        self.assertEqual(kinds, ["p", "table", "p"])
        html_ = qa.render_body(md, {}, None, None)
        self.assertIn("<thead><tr><th>نوع</th><th>نیرو</th></tr></thead>", html_)
        self.assertIn("<tr><td>ب</td><td>۱۵۵۰</td></tr>", html_)
        md2 = "| A | B |\n|---|---|\n| 1 | 2 |"
        self.assertEqual(qa.blocks(md2), [("table", [["A", "B"], ["1", "2"]])])

    def test_labelled_quote_block_is_a_callout_box_in_every_renderer(self):
        md = "متن.\n\n> **نتیجه**\n>\n> جملهٔ نویسنده.\n\n> جملهٔ پایانی."
        box = ('<p style="margin:0;"><strong>نتیجه</strong></p>', '<p style="margin:0;">جملهٔ نویسنده.</p>')
        for out in (qa.render_body(md, {}, None, None), qa.render_insight(md, {}, None, None, "fa"),
                    qa.render_chairside(md, {}, None, None, "fa"), qa.render_metanote(md, {}, None, None, "fa")):
            self.assertIn(qa.NOTE_OPEN, out)
            for p in box:
                self.assertIn(p, out)
        # MetaNote keeps an unlabelled `>` block as the series' closing blockquote
        self.assertIn("<blockquote>\nجملهٔ پایانی.\n</blockquote>", qa.render_metanote(md, {}, None, None, "fa"))

    def test_italic_line_after_an_image_is_its_caption(self):
        md = "متن.\n\n[[تصویر:01]]\n\n*تصویر: زیرنویس متن*\n\nادامه."
        self.assertEqual(qa.blocks(md)[1], ("img", "01", "تصویر: زیرنویس متن"))
        self.assertEqual(qa.blocks("[[Image:01]]")[0][:2], ("img", "01"))
        imgs = {"01": {"alt_fa": "الت", "caption_fa": "زیرنویس ۰۳", "w": 1, "h": 1}}
        out = qa.render_insight(md, imgs, lambda k: "/x.webp", None, "fa")
        self.assertIn("تصویر: زیرنویس متن</figcaption>", out)
        self.assertNotIn("زیرنویس ۰۳", out)

    def test_text_check_reads_table_cells_and_italics(self):
        import queue_install_des as qid
        d = Path(tempfile.mkdtemp())
        (d / "01-متن.md").write_text("نوع| نیرو\nالف| ۹۰۰\n\n*تصویر: زیر*\n\nیک *کج* واژه.\n", encoding="utf-8")
        self.assertEqual(qid.body_lines(d), ["نوع", "نیرو", "الف", "۹۰۰", "تصویر: زیر", "یک کج واژه."])

    def test_exam_question_without_kind(self):
        d = Path(tempfile.mkdtemp())
        (d / "08-سؤال‌های-آزمون.json").write_text(json.dumps({"questions": [
            {"prompt_fa": "س", "options": ["a", "b"], "correct": 0}]}), encoding="utf-8")

        class W:
            def __init__(self):
                self.t = json.dumps({"byContent": {}})

            def text(self, rel):
                return self.t

            def put(self, rel, t):
                self.t = t
        w = W()
        qa.exam(w, "insight/insight-9", d)
        self.assertEqual(json.loads(w.t)["byContent"]["insight/insight-9"]["questions"][0]["kind"], "mcq")

    def test_faq_object_and_content_id_placeholder(self):
        d = Path(tempfile.mkdtemp())
        (d / "10-فلش‌کارت-FAQ.json").write_text(json.dumps({"faqPage": {"@id": "https://dentcast.org/insight/insight-{content_id}.html#faq",
                                                                     "mainEntity": [{"name": "q"}]}}), encoding="utf-8")

        class W:
            t = '{\n  "byContent": {}\n}\n'

            def text(self, rel):
                return self.t

            def put(self, rel, t):
                W.t = t
        out = qa.faq(W(), "insight/insight-9", d, {})
        self.assertEqual(out["faq"], 1)
        self.assertIn("https://dentcast.org/insight/insight-9.html#faq", W.t)

    def test_faq_page_url_placeholder_is_substituted_and_leftovers_refused(self):
        # queue_stamp.py allows {{PAGE_URL}} in 10; items 17–22 use it (share-46 once reached the corpus verbatim)
        d = Path(tempfile.mkdtemp())
        node = {"faqPages": [{"@id": "{{PAGE_URL}}#faq", "mainEntity": [{"name": "q"}]}],
                "definedTermSets": [{"@id": "{{PAGE_URL}}#flashcards",
                                     "hasDefinedTerm": [{"@id": "{{PAGE_URL}}#flashcards-c1", "name": "t"}]}]}
        (d / "10-فلش‌کارت-FAQ.json").write_text(json.dumps(node), encoding="utf-8")

        class W:
            t = '{\n  "byContent": {}\n}\n'

            def text(self, rel):
                return self.t

            def put(self, rel, t):
                W.t = t
        out = qa.faq(W(), "sharehub/share-46", d, {})
        self.assertEqual((out["faq"], out["flashcards"]), (1, 1))
        self.assertNotIn("{{", W.t)
        self.assertIn("https://dentcast.org/sharehub/share-46.html#flashcards-c1", W.t)
        node["definedTermSets"][0]["hasDefinedTerm"][0]["@id"] = "{{OTHER}}#x"
        (d / "10-فلش‌کارت-FAQ.json").write_text(json.dumps(node), encoding="utf-8")
        with self.assertRaises(qm.QueueRefusal) as e:
            qa.faq(W(), "sharehub/share-46", d, {})
        self.assertEqual(e.exception.code, "FAQ_PLACEHOLDER")


class LinkerAndTemplateTests(unittest.TestCase):
    def test_link_inside_a_bold_run_keeps_the_bold(self):
        """queue item 35: `**۳. … اوردنچر …:**` with a 4.8 link on «اوردنچر» left a literal `**` on the page."""
        ln = qa.Linker([{"phrase": "اوردنچر", "href": "/glossary/overdenture.html"}])
        html_ = ln.apply("**۳. کانین به عنوان اباتمنت اوردنچر:** کشیدن پرمولر")
        self.assertNotIn("**", html_)
        self.assertEqual(html_, '<strong>۳. کانین به عنوان اباتمنت <a href="/glossary/overdenture.html">اوردنچر</a>:</strong> کشیدن پرمولر')
        self.assertEqual(qa.Linker([{"phrase": "b", "href": "/x.html"}]).apply("a b c"), 'a <a href="/x.html">b</a> c')

    def test_chairside_builds_from_a_hand_published_template(self):
        """chairside-56/57 have no blank line after the toggle (and en-57 an indented
        disclaimer); the builder refused every chairside item with TEMPLATE_REGION."""
        prev = qa.next_number("chairside")[1]
        item = Path(tempfile.mkdtemp()) / "90-chairside-test"
        item.mkdir()
        (item / "01-متن.md").write_text("پاراگراف آغازین این ویزیت آزمایشی است.\n\nپاراگراف دوم.\n", encoding="utf-8")
        m = {"category": "chairside", "title_fa": "عنوان آزمایشی ویزیت", "caption_fa": "کپشن آزمایشی ویزیت",
             "title_en": "A test visit title", "caption_en": "A test visit caption", "body_en": "First paragraph.\n\nSecond.",
             "keywords": ["کلیدواژه"], "credit": {"mode": "none"}, "images": [], "links_48": [],
             "pillar": {"primary": "treatment-planning", "subtopic": None, "secondary": []}, "explore_49": []}
        for lang in ("fa", "en"):
            # Hard Rule 12: the newest page may be Persian-only, so the English
            # page is cloned from the newest English page, as queue_apply does.
            tpl = prev if lang == "fa" else qa.english_template_number("chairside", prev + 1)
            page, _, _ = qa.build_chairside_page(prev + 1, tpl, m, "2026-11-27", item, lang)
            page = page.replace("\r\n", "\n")
            self.assertTrue(re.search(r'(?s)<a class="lang-btn".*?\n  </a>\n\n<p>', page), lang)
            self.assertTrue('\n\n  <p class="dc-disclaimer">' in page, lang)
            self.assertFalse(f"chairside-{tpl}.html" in page, lang)

    def test_probe_matches_the_builder(self):
        """presentation_lint probes each section's newest page before Push 2 (chairside-81
        closed its last box right on the disclaimer and the contract test went red after
        delivery 3, when the page could no longer change)."""
        for cat in qa.CATEGORIES:
            prev = qa.next_number(cat)[1]
            self.assertIsNone(qa.probe_template(cat, prev), cat)
        prev = qa.next_number("chairside")[1]
        real = qa.read_template
        try:
            qa.read_template = lambda rel: real(rel).replace('<p class="dc-disclaimer">', '<p class="x">')
            self.assertIn("TEMPLATE_REGION", qa.probe_template("chairside", prev))
        finally:
            qa.read_template = real


class InsightSocialImageTests(unittest.TestCase):
    """An image is optional on an Insight item: a template with a social image
    (insight-122) or without one (insight-121) builds an item with or without
    images, and no template image is left behind (TEMPLATE_RESIDUE)."""

    def build(self, prev, with_img, lang="fa"):
        item = Path(tempfile.mkdtemp()) / "90-insight-test"
        item.mkdir()
        fig = "[[تصویر:01]]\n\n" if with_img else ""
        (item / "01-متن.md").write_text("پاراگراف آغازین.\n\n" + fig + "پاراگراف دوم.\n", encoding="utf-8")
        images = []
        if with_img:
            (item / "03-تصاویر").mkdir()
            (item / "03-تصاویر" / "01.webp").write_bytes((qa.ROOT / "chairside" / "cs59-2.webp").read_bytes())
            images = [{"n": "01", "file": "03-تصاویر/01.webp", "alt_fa": "الت", "alt_en": "alt",
                       "caption_fa": "زیرنویس", "caption_en": "caption"}]
        m = {"category": "insight", "title_fa": "عنوان آزمایشی", "caption_fa": "کپشن آزمایشی",
             "title_en": "Test title", "caption_en": "Test caption", "body_en": "First.\n\n" + fig + "Second.",
             "keywords": ["کلیدواژه"], "credit": {"mode": "none"}, "images": images, "links_48": [],
             "pillar": {"primary": "treatment-planning", "subtopic": None, "secondary": []}, "explore_49": []}
        page, files, _ = qa.build_insight_page(123, prev, m, "2026-11-28", item, lang)
        return page, files

    def test_image_is_optional_whatever_the_template(self):
        url = "https://dentcast.org/insight/insight123-1.webp"
        for prev in (121, 122):
            page, files = self.build(prev, True)
            self.assertEqual(page.count(f'"image": "{url}"'), 1, prev)
            self.assertEqual(page.count(f'<meta property="og:image" content="{url}">'), 1, prev)
            self.assertEqual(page.count(f'<meta name="twitter:image" content="{url}">'), 1, prev)
            self.assertEqual(list(files), ["insight/insight123-1.webp"], prev)
            page, files = self.build(prev, False)
            self.assertNotIn("og:image", page, prev)
            self.assertNotIn("twitter:image", page, prev)
            self.assertNotRegex(page, r"insight\d+-\d+\.webp", prev)
            self.assertEqual(files, {}, prev)
            for s in re.findall(r'<script type="application/ld\+json">(.*?)</script>', page, re.S):
                json.loads(s)


class SwapTextTests(unittest.TestCase):
    """Title/caption swap is context-aware: JSON-LD gets JSON escaping, markup
    gets HTML escaping (insight/insight-104 shipped a raw newline in JSON-LD)."""

    OLD = "کپشن قالب بدون نویسهٔ خاص"
    NEW = 'خط اول با "نقل قول" و & نشانه\nخط دوم <b>'
    DOC = ('<meta name="description" content="{d}">\n'
           '<meta property="og:description" content="{d}">\n'
           '<script type="application/ld+json">\n{{"@type": "Article", "description": "{j}"}}\n</script>\n'
           '<script type="application/ld+json">{{"@graph": [{{"description": "{j}"}}]}}</script>\n'
           '<script>var d = "{j}";</script>\n<p>{t}</p>\n')

    def _ld(self, doc):
        import re as _re
        return [json.loads(b) for b in _re.findall(
            r'<script type="application/ld\+json">(.*?)</script>', doc, _re.S)]

    def test_newline_and_quote_keep_json_ld_valid_and_meta_attribute_escaped(self):
        import html as _html
        doc = self.DOC.format(d=self.OLD, j=self.OLD, t=self.OLD)
        out = qa.swap_text(doc, self.OLD, self.NEW)
        first, second = self._ld(out)
        self.assertEqual(first["description"], self.NEW)
        self.assertEqual(second["@graph"][0]["description"], self.NEW)
        esc_attr = _html.escape(self.NEW, quote=True)
        self.assertIn(f'<meta name="description" content="{esc_attr}">', out)
        self.assertIn(f'<meta property="og:description" content="{esc_attr}">', out)
        self.assertNotIn("&quot;", "".join(json.dumps(x) for x in (first, second)))
        self.assertNotIn(self.OLD, out)

    def test_outside_json_ld_is_the_previous_three_replaces(self):
        old, new = 'عنوان "قدیم" & بس', "عنوان <نو>"
        doc = self.DOC.format(d=qa.attr(old), j=json.dumps(old, ensure_ascii=False)[1:-1], t=old)
        out = qa.swap_text(doc, old, new)
        legacy = doc.replace(qa.attr(old), qa.attr(new)).replace(
            json.dumps(old, ensure_ascii=False)[1:-1], json.dumps(new, ensure_ascii=False)[1:-1]).replace(old, new)
        self.assertEqual(out, legacy)
        self.assertEqual(self._ld(out)[0]["description"], new)

    def test_template_broken_by_the_old_swap_is_repaired(self):
        broken = self.DOC.format(d=qa.attr(self.NEW), j=qa.attr(self.NEW), t=self.NEW)
        with self.assertRaises(ValueError):
            self._ld(broken)
        out = qa.swap_text(broken, self.NEW, self.OLD)
        self.assertEqual([x.get("description") or x["@graph"][0]["description"] for x in self._ld(out)],
                         [self.OLD, self.OLD])


class LedgerAndTextIoTests(unittest.TestCase):
    def test_init_input_refuses_a_bare_number(self):
        import queue_ledger as ql
        with self.assertRaises(qm.QueueRefusal) as e:
            ql.init_input("45")
        self.assertEqual(e.exception.code, "CONTENT_ID_INVALID")
        self.assertEqual(ql.init_input("sharehub/share-45")["content_id"], "sharehub/share-45")

    def test_merge_records_replaces_by_kind_and_scope(self):
        import queue_ledger as ql
        pub = {"target_paths": ["a"], "context": {"decisions": [{"kind": "queue_lane_v1"}, {"kind": "x", "v": 1}],
                                                  "approvals": [{"scope": "title", "decision": "old"}]}}
        rec = {"decisions": [{"kind": "x", "v": 2}], "approvals": [{"scope": "title", "decision": "new"}],
               "target_paths": ["b"]}
        out = ql.merge_records(pub, rec)
        self.assertEqual(out["context"]["decisions"], [{"kind": "queue_lane_v1"}, {"kind": "x", "v": 2}])
        self.assertEqual(out["context"]["approvals"], [{"scope": "title", "decision": "new"}])
        self.assertEqual(out["target_paths"], ["a", "b"])

    def test_json_replace_value_keeps_mixed_line_endings(self):
        text = '[\r\n  {\r\n    "hashtags": [\r\n      "#x"\r\n    ]\n  },\n  {"hashtags": ["#y"]}\n]\n'
        new = tio.json_replace_value(text, [0, "hashtags"], ["#x", "#z"])
        self.assertEqual(new, text.replace('"#x"\r\n', '"#x",\r\n      "#z"\r\n'))
        new = tio.json_replace_value(new, [1, "hashtags"], ["#q"])
        self.assertTrue(new.endswith('{"hashtags": ["#q"]}\n]\n'))


class ShareHubPaperRowTests(unittest.TestCase):
    """The paper-abstract row kind: marker row, no number, no credit; the review counter ignores it."""
    PAPER = {"journal": "JPD", "date": "2026-12-11"}
    LIST = ('<ul>\r\n    <li><a href="share-71.html">مرور منابع ۱۰۹ — عنوان ۷۱ (مطلبی از دکتر فواد شهابیان)</a></li>\r\n'
            '    <li><a href="share-70.html">مرور منابع ۱۰۸ — عنوان ۷۰ (مطلبی از دکتر فواد شهابیان)</a></li>\r\n</ul>\r\n')

    def run_row(self, doc, n, prev, title, prev_title, paper=None, credit=None):
        w = qa.Writes()
        w.put("sharehub/index.html", doc)
        qa.landing_row(w, "sharehub", n, prev, title, prev_title, credit, paper)
        return w.text("sharehub/index.html")

    def test_paper_row_has_marker_no_number_no_credit_and_sits_on_top(self):
        new = self.run_row(self.LIST, 72, 71, "خلاصهٔ یک مقاله", "عنوان ۷۱", self.PAPER)
        row = new.split("\r\n")[1].strip()
        self.assertTrue(row.startswith('<li><a href="share-72.html"><span class="dc-paper-row" data-journal="JPD" data-paper-date="2026-12-11" title='))
        self.assertTrue(row.endswith("</span>JPD | دسامبر ۲۰۲۶: خلاصهٔ یک مقاله</a></li>"))
        self.assertIsNone(re.search(r"مرور منابع\s*[۰-۹]", row))  # the tooltip names the series, a number never
        self.assertNotIn("مطلبی از", row)
        self.assertNotIn("—", row)
        self.assertEqual(new.replace(row + "\r\n    ", "", 1), self.LIST)
        self.assertNotIn("\n", new.replace("\r\n", ""))

    def test_next_review_after_a_paper_row_continues_the_counter_without_a_gap(self):
        with_paper = self.run_row(self.LIST, 72, 71, "خلاصهٔ یک مقاله", "عنوان ۷۱", self.PAPER)
        new = self.run_row(with_paper, 73, 72, "بررسی تازه", "خلاصهٔ یک مقاله", credit="Dr. Jane Roe")
        lines = [l.strip() for l in new.split("\r\n")]
        self.assertEqual(lines[1], '<li><a href="share-73.html">مرور منابع ۱۱۰ — بررسی تازه (مطلبی از Dr. Jane Roe)</a></li>')
        self.assertIn("dc-paper-row", lines[2])
        self.assertIn("share-71.html\">مرور منابع ۱۰۹", lines[3])

    def test_two_papers_in_a_row_then_a_review(self):
        d = self.run_row(self.LIST, 72, 71, "الف", "عنوان ۷۱", self.PAPER)
        d = self.run_row(d, 73, 72, "ب", "الف", {"journal": "JOP", "date": "2027-01-05"})
        self.assertIn("JOP | ژانویه ۲۰۲۷: ب</a></li>", d)
        d = self.run_row(d, 74, 73, "ج", "ب")
        self.assertIn('<a href="share-74.html">مرور منابع ۱۱۰ — ج', d)

    def test_ordinary_review_row_is_unchanged(self):
        new = self.run_row(self.LIST, 72, 71, "عنوان تازه", "عنوان ۷۱")
        self.assertEqual(new.split("\r\n")[1],
                         '    <li><a href="share-72.html">مرور منابع ۱۱۰ — عنوان تازه (مطلبی از دکتر فواد شهابیان)</a></li>')

    def test_paper_only_on_sharehub(self):
        w = qa.Writes()
        w.put("insight/index.html", '<li><a href="insight-9.html">نکتهٔ کلینیکی ۹ — الف</a></li>\n')
        with self.assertRaises(qa.QueueRefusal if hasattr(qa, "QueueRefusal") else Exception):
            qa.landing_row(w, "insight", 10, 9, "ب", "الف", None, self.PAPER)


class QueuePublishTests(ManifestTests):
    def test_pick_oldest_ready_and_lock_commits(self):
        import subprocess
        import queue_publish as qp
        a = self.make_item(status="در حال آماده‌سازی")
        b = self.make_item()
        root = Path(tempfile.mkdtemp())
        (root / "queue").mkdir()
        a.rename(root / "queue" / "03-sharehub-a")
        b.rename(root / "queue" / "05-sharehub-b")
        for c in (["init", "-q", "-b", "queue"], ["config", "user.name", "t"], ["config", "user.email", "t@x"],
                  ["add", "-A"], ["commit", "-qm", "init"]):
            subprocess.run(["git", *c], cwd=root, check=True)
        out = qp.pick(root)
        self.assertEqual((Path(out["item"]).name, out["older_not_ready"][0]["item"]), ("05-sharehub-b", "03-sharehub-a"))
        with self.assertRaises(qp.Stop):
            qp.pick(root, "03")
        qp.lock(out["item"], "Claude Code")
        st = qm.status_fields(Path(out["item"]))
        self.assertEqual(st["status"], "در حال انتشار")
        self.assertTrue(st["lock"].startswith("Claude Code، "))
        log = subprocess.run(["git", "log", "--format=%s", "-1"], cwd=root, capture_output=True, text=True).stdout
        self.assertEqual(log.strip(), "queue: 05 lock for publishing")
        self.assertTrue(qm.load_item(out["item"], agent="Claude Code"))

    def _queue_repo(self, *folders):
        import subprocess
        root = Path(tempfile.mkdtemp())
        (root / "queue").mkdir()
        for name, kw in folders:
            self.make_item(**kw).rename(root / "queue" / name)
        for c in (["init", "-q", "-b", "queue"], ["config", "user.name", "t"], ["config", "user.email", "t@x"],
                  ["add", "-A"], ["commit", "-qm", "init"]):
            subprocess.run(["git", *c], cwd=root, check=True)
        return root

    def _subject(self, root):
        import subprocess
        return subprocess.run(["git", "log", "--format=%s", "-1"], cwd=root, capture_output=True,
                              text=True).stdout.strip()

    def test_unlock_is_the_inverse_of_lock(self):
        import queue_publish as qp
        root = self._queue_repo(("05-sharehub-b", {}))
        item = root / "queue" / "05-sharehub-b"
        before = (item / "00-وضعیت.md").read_text(encoding="utf-8")
        qp.lock(item, "GitHub Actions")
        with self.assertRaises(qp.Stop) as e:
            qp.pick(root)
        self.assertEqual(e.exception.detail["code"], "NO_READY_ITEM")
        out = qp.unlock(item, "GitHub Actions")
        self.assertEqual((out["status"], out["forced"]), ("unlocked", False))
        self.assertTrue(out["previous_lock"].startswith("GitHub Actions، "))
        self.assertEqual(self._subject(root), "queue: 05 unlock (publish run aborted)")
        st = qm.status_fields(item)
        self.assertEqual((st["status"], st["lock"]), ("آماده", None))
        self.assertEqual((item / "00-وضعیت.md").read_text(encoding="utf-8"),
                         before.replace("- قفل: \n", "- قفل: ندارد\n"))
        self.assertEqual(Path(qp.pick(root)["item"]).name, "05-sharehub-b")
        self.assertTrue(qm.load_item(item))
        with self.assertRaises(qp.Stop) as e:
            qp.unlock(item, "GitHub Actions")
        self.assertEqual(e.exception.detail["code"], "NOT_PUBLISHING")

    def test_unlock_refuses_a_foreign_lock_unless_forced(self):
        import queue_publish as qp
        root = self._queue_repo(("05-sharehub-b", {}))
        item = root / "queue" / "05-sharehub-b"
        qp.lock(item, "Codex")
        with self.assertRaises(qp.Stop) as e:
            qp.unlock(item, "Claude Code")
        self.assertEqual(e.exception.detail["code"], "FOREIGN_LOCK")
        self.assertEqual(self._subject(root), "queue: 05 lock for publishing")
        self.assertEqual(qm.status_fields(item)["status"], "در حال انتشار")
        out = qp.unlock(item, "Founder", force=True)
        self.assertTrue(out["forced"])
        self.assertEqual(qm.status_fields(item)["lock"], None)


class QueueStatusTests(ManifestTests):
    """`queue_publish.py status` against a fake origin (bare repo) and a stubbed GitHub API."""
    BRANCH = "queue-publish/05-sharehub-b"

    def git(self, cwd, *args):
        import subprocess
        return subprocess.run(["git", *args], cwd=cwd, check=True, capture_output=True, text=True).stdout.strip()

    def setUp(self):
        import queue_publish as qp
        self.qp = qp
        self.origin = Path(tempfile.mkdtemp()) / "origin.git"
        self.git(self.origin.parent, "init", "-q", "--bare", self.origin.name)
        work = self.work = Path(tempfile.mkdtemp())
        self.git(work, "init", "-q", "-b", "main")
        self.git(work, "config", "user.name", "t")
        self.git(work, "config", "user.email", "t@x")
        self.git(work, "remote", "add", "origin", str(self.origin))
        (work / "index.html").write_text("site\n", encoding="utf-8")
        self.git(work, "add", "-A")
        self.git(work, "commit", "-qm", "site")
        self.git(work, "push", "-q", "origin", "main")
        # the queue branch: one item locked by the publish run
        self.git(work, "checkout", "-q", "--orphan", "queue")
        self.git(work, "rm", "-rq", "--cached", ".")
        (work / "index.html").unlink()
        (work / "queue").mkdir()
        self.make_item(status="در حال انتشار", lock="GitHub Actions، 2026-11-06").rename(
            work / "queue" / "05-sharehub-b")
        self.make_item().rename(work / "queue" / "06-sharehub-c")
        self.git(work, "add", "-A")
        self.git(work, "commit", "-qm", "queue")
        self.git(work, "push", "-q", "origin", "queue")
        self.git(work, "checkout", "-q", "main")
        self.site = Path(tempfile.mkdtemp()) / "site"
        self.git(self.site.parent, "clone", "-q", str(self.origin), "site")
        self.runs, self.prs = [], []
        self.publish_runs = []  # queue-publish.yml runs; None = API unavailable

    def api(self, path):
        if "/actions/workflows/queue-publish.yml/runs?" in path:
            return None if self.publish_runs is None else {"workflow_runs": self.publish_runs}
        if "/actions/workflows/post-cut2-mechanical.yml/runs?" in path:
            self.assertIn("branch=queue-publish%2F05-sharehub-b", path)
            return None if self.runs is None else {"workflow_runs": self.runs}
        if "/pulls?" in path:
            self.assertIn("head=o%3Aqueue-publish%2F05-sharehub-b", path)
            return self.prs
        raise AssertionError(path)

    def push2(self):
        w = self.work
        self.git(w, "checkout", "-q", "-b", self.BRANCH, "main")
        (w / ".dentcast").mkdir(exist_ok=True)
        (w / ".dentcast" / "PUBLISH-HANDOFF.md").write_text("handoff\n", encoding="utf-8")
        (w / "sharehub").mkdir(exist_ok=True)
        (w / "sharehub" / "share-9.html").write_text("page\n", encoding="utf-8")
        self.git(w, "add", "-A")
        self.git(w, "commit", "-qm", "sharehub/share-9: publish queue item 05 (queue lane, Push 2)")
        self.git(w, "push", "-q", "origin", self.BRANCH)
        return self.git(w, "rev-parse", "HEAD")

    def status(self):
        return self.qp.status(repo=self.site, slug="o/r", api=self.api)

    def test_idle_when_nothing_is_locked(self):
        root = Path(tempfile.mkdtemp())
        (root / "queue").mkdir()
        self.make_item().rename(root / "queue" / "06-sharehub-c")
        self.make_item(status="در حال آماده‌سازی", lock="Codex Work، 2026-11-01").rename(root / "queue" / "07-sharehub-d")
        out = self.qp.status(root, repo=self.site, slug="o/r", api=self.api)
        self.assertEqual((out["state"], out["items"]), ("IDLE", []))
        self.assertEqual([x["item"] for x in out["other_locks"]], ["07-sharehub-d"])

    def test_locked_without_branch(self):
        out = self.status()
        self.assertEqual(out["queue"]["source"], "origin/queue")
        self.assertEqual((out["locked"], out["state"]), (1, "LOCKED_NO_BRANCH"))
        self.assertIn("unlock queue/05-sharehub-b", out["next_step"])

    def test_live_publish_run_is_never_unlocked_or_dispatched_under(self):
        # between the lock push and Push 2 (no branch yet) …
        self.publish_runs = [{"id": 7, "status": "in_progress", "html_url": "qp7", "conclusion": None}]
        out = self.status()
        self.assertEqual(out["state"], "QUEUE_PUBLISH_RUN_IN_PROGRESS")
        self.assertIn("qp7", out["next_step"])
        self.assertNotIn("queue_publish.py unlock", out["next_step"])
        # … and between Push 2 and the PR (await-delivery-3 running): wait, do not dispatch post-cut2
        self.push2()
        out = self.status()
        self.assertEqual(out["state"], "QUEUE_PUBLISH_RUN_IN_PROGRESS")
        self.assertNotIn("dispatch", out["items"][0])
        # a completed run is not live
        self.publish_runs = [{"id": 7, "status": "completed", "conclusion": "failure"}]
        self.assertEqual(self.status()["state"], "PUSH2_NO_RUN")
        # unknown API: the no-branch case keeps LOCKED_NO_BRANCH but says to check the Actions tab first
        self.publish_runs = None
        self.git(self.work, "push", "-q", "origin", "--delete", self.BRANCH)
        out = self.status()
        self.assertEqual(out["state"], "LOCKED_NO_BRANCH")
        self.assertIn("Actions tab", out["next_step"])

    def test_push2_without_run_prints_exact_dispatch_inputs(self):
        head = self.push2()
        out = self.status()
        row = out["items"][0]
        self.assertEqual(out["state"], "PUSH2_NO_RUN")
        self.assertEqual((row["branch"], row["head"], row["push2_sha"], row["content_id"]),
                         (self.BRANCH, head, head, "sharehub/share-9"))
        self.assertEqual(row["dispatch"]["inputs"], {"target_branch": self.BRANCH, "expected_head": head})
        self.assertEqual(row["dispatch"]["ref"], self.BRANCH)

    def test_run_states_and_unknown_api(self):
        head = self.push2()
        self.runs = [{"id": 1, "head_sha": head, "status": "in_progress", "html_url": "u1"}]
        self.assertEqual(self.status()["state"], "PUSH2_RUN_IN_PROGRESS")
        self.runs = [{"id": 2, "head_sha": head, "status": "completed", "conclusion": "failure", "html_url": "u2"}]
        out = self.status()
        self.assertEqual(out["state"], "PUSH2_RUN_FAILED")
        self.assertEqual(out["items"][0]["post_cut2"]["for_head"]["id"], 2)
        self.runs = None
        self.assertEqual(self.status()["state"], "PUSH2_RUN_UNKNOWN")

    def test_commit_after_the_handoff_needs_reconciliation(self):
        handoff_commit = self.push2()
        (self.work / "index.html").write_text("repaired\n", encoding="utf-8")
        self.git(self.work, "commit", "-qam", "repair bytes")
        self.git(self.work, "push", "-q", "origin", self.BRANCH)
        self.runs = [{"id": 3, "head_sha": handoff_commit, "status": "completed", "conclusion": "failure"}]
        row = self.status()["items"][0]
        self.assertEqual(row["state"], "PUSH2_RECONCILIATION_REQUIRED")
        self.assertEqual(row["handoff_commit"], handoff_commit)
        self.assertEqual(row["commits_after_handoff"], [row["head"]])
        self.assertIn("--reconcile-note", row["next_step"])

    def test_delivery3_and_pr_states(self):
        self.push2()
        w = self.work
        self.git(w, "rm", "-q", ".dentcast/PUBLISH-HANDOFF.md")
        rep = w / ".dentcast" / "publication-reports" / "sharehub"
        rep.mkdir(parents=True)
        (rep / "share-9.completion.json").write_text("{}\n", encoding="utf-8")
        self.git(w, "add", "-A")
        self.git(w, "commit", "-qm", "delivery 3")
        self.git(w, "push", "-q", "origin", self.BRANCH)
        self.assertEqual(self.status()["state"], "DELIVERY3_NO_PR")
        self.prs = None
        self.assertEqual(self.status()["state"], "PR_UNKNOWN")
        self.prs = [{"number": 7, "state": "open", "merged_at": None}]
        self.assertEqual(self.status()["state"], "PR_OPEN")
        self.prs = [{"number": 7, "state": "closed", "merged_at": "2026-11-06T10:00:00Z"}]
        out = self.status()
        self.assertEqual(out["state"], "PR_MERGED_ITEM_IN_QUEUE")
        self.assertIn("--content-id sharehub/share-9 --pr 7", out["next_step"])

    def test_status_never_mutates_the_queue_or_branches(self):
        self.push2()
        before = self.git(self.site, "ls-remote", "origin")
        self.status()
        self.assertEqual(self.git(self.site, "ls-remote", "origin"), before)
        self.assertEqual(self.git(self.site, "status", "--porcelain"), "")



class JournalAbstractQueueTests(unittest.TestCase):
    """journal-abstract.md applies to a queue item whose 07 declares the paper row (landing_paper)."""
    PAPER = {"journal": "JPD", "date": "2026-12-11"}
    ROWS = ("Candidates\n   90 | STRONG  | pw-a                     | after step-a\n   80 | STRONG  | pw-b                     | after (end)\n"
            "   40 | ASK     | pw-c                     | after step-c\n")
    ASK_ONLY = "Candidates\n   40 | ASK     | pw-c                     | after step-c\n"

    def placed(self, rows, m):
        import pathway_place as pp
        from unittest import mock
        with mock.patch.object(pp, "propose", lambda cid: print(rows)):
            return qa.pathway("sharehub/share-99", m, "sharehub")

    def test_pathway_journal_abstract_takes_only_the_best_strong(self):
        self.assertEqual(self.placed(self.ROWS, {"landing_paper": self.PAPER}),
                         [("pw-a", "step-a", "STRONG")])

    def test_paper_source_ld_replaces_the_cloned_paper_and_stays_valid_json(self):
        doc = (ROOT / "sharehub/share-73.html").read_bytes().decode("utf-8").replace("\r\n", "\n")
        out = qa.paper_source_ld(doc, "https://doi.org/10.1016/j.prosdent.2026.99.001")
        self.assertEqual(out.count('"isBasedOn"'), 1)
        self.assertNotIn("10.1016/j.prosdent.2026.11.005", re.sub(r'<div class="author">.*?</div>', "", out, flags=re.S))
        self.assertNotIn('"datePublished": "2026-12-11"', out)
        for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', out, re.S):
            node = json.loads(block)
        src = next(n for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', out, re.S)
                   for n in (json.loads(b).get("@graph") or []) if "isBasedOn" in n)["isBasedOn"]
        self.assertEqual(src["identifier"][0]["value"], "10.1016/j.prosdent.2026.99.001")
        with self.assertRaises(BaseException):
            qa.paper_source_ld(doc, "10.1016/no-url")

    def test_cloned_isbasedon_is_dropped_for_normal_items_and_replaced_for_paper_items(self):
        import inspect
        doc = (ROOT / "sharehub/share-73.html").read_bytes().decode("utf-8").replace("\r\n", "\n")
        self.assertEqual(doc.count('"isBasedOn"'), 1)
        normal = qa.drop_cloned_paper_source(doc)
        self.assertNotIn("isBasedOn", normal)
        paper = qa.paper_source_ld(doc, "https://doi.org/10.1016/j.prosdent.2026.99.001")
        self.assertEqual(paper.count('"isBasedOn"'), 1)
        self.assertIn("10.1016/j.prosdent.2026.99.001", paper)
        self.assertNotIn("11.005", re.sub(r'<div class="author">.*?</div>', "", paper, flags=re.S))
        for out in (normal, paper):
            for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', out, re.S):
                json.loads(b)
        # a template whose isBasedOn is the last property keeps valid JSON after the drop
        last = '{\n  "a": 1,\n  "isBasedOn": {"@type": "ScholarlyArticle"}\n}'
        self.assertEqual(json.loads(qa.drop_cloned_paper_source(last)), {"a": 1})
        # every cloning builder drops it; NoteCast pages legitimately carry their own
        for fn in (qa.build_page, qa.build_insight_page, qa.build_chairside_page, qa.build_metanote_page):
            self.assertIn("drop_cloned_paper_source(doc)", inspect.getsource(fn), fn.__name__)
        self.assertNotIn("drop_cloned_paper_source", inspect.getsource(qa.build_notecast_page))

    def test_sharehub_article_schema_uses_only_current_credit_and_figures(self):
        doc = (ROOT / "sharehub/share-84.html").read_text(encoding="utf-8")
        def article(text):
            return next(n for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', text, re.S)
                        for n in json.loads(b).get("@graph", [])
                        if n.get("@id", "").endswith("#creativework"))
        before = article(doc)
        self.assertEqual(before["@type"], "Article")
        self.assertIn("citation", before)
        self.assertIn("image", before)
        self.assertEqual(before["author"][0]["@id"], "https://dentcast.org/#person-foad")
        without = qa.sharehub_article_details(qa.drop_cloned_paper_source(doc), {"mode": "none"}, [])
        self.assertNotIn("citation", article(without))
        self.assertNotIn("image", article(without))
        credit = {"mode": "references", "items": [
            {"href": "https://doi.org/10.1016/j.prosdent.2026.99.001"},
            {"href": "https://example.com/not-a-verified-paper-link"},
            {"href": "https://doi.org/10.1016/j.prosdent.2026.99.001"},
        ]}
        figure = "https://dentcast.org/sharehub/share999-fig1.webp"
        out = qa.sharehub_article_details(qa.drop_cloned_paper_source(doc), credit, [figure])
        self.assertEqual(article(out)["citation"], ["https://doi.org/10.1016/j.prosdent.2026.99.001"])
        self.assertEqual(article(out)["image"], [figure])
        self.assertEqual(article(out)["@id"], before["@id"])
        self.assertEqual(qa.LD_JSON_BLOCK_RE.sub("", doc), qa.LD_JSON_BLOCK_RE.sub("", out))
        self.assertNotIn("citation", article(qa.drop_cloned_paper_source(out)))

    def test_pathway_journal_abstract_without_strong_places_nowhere(self):
        self.assertEqual(self.placed(self.ASK_ONLY, {"landing_paper": self.PAPER}), [])

    def test_pathway_ordinary_item_is_unchanged(self):
        self.assertEqual([p[0] for p in self.placed(self.ROWS, {})], ["pw-a", "pw-b"])
        top = self.placed(self.ASK_ONLY, {})
        self.assertEqual(top, [("pw-c", "step-c", "top candidate (mechanical default)")])

    def test_no_strong_candidate_is_recorded_as_without_pathway_byte_preserving(self):
        from unittest import mock
        root = Path(tempfile.mkdtemp())
        (root / ".dentcast").mkdir()
        old = '{\n  "a/b-1": {\n    "content_id": "a/b-1"\n  }\n}\n'
        (root / ".dentcast/pathway-exclusions.json").write_text(old, encoding="utf-8", newline="")
        with mock.patch.object(qa, "ROOT", root):
            qa.exclude_pathway("sharehub/share-99", "بدون مسیر: x", "evidence")
        new = (root / ".dentcast/pathway-exclusions.json").read_bytes()
        self.assertTrue(additions_only(old, new.decode("utf-8")))
        e = json.loads(new)["sharehub/share-99"]
        self.assertEqual((e["content_id"], e["reason"], e["approval"]["status"]),
                         ("sharehub/share-99", "founder_no_pathway", "confirmed"))
        self.assertTrue(e["approval"]["decision"] and e["approval"]["evidence"])

    class W:
        def __init__(self):
            self.t, self.puts = json.dumps({"byContent": {}}), 0

        def text(self, rel):
            return self.t

        def put(self, rel, t):
            self.t, self.puts = t, self.puts + 1

    def item(self, questions):
        d = Path(tempfile.mkdtemp())
        (d / "08-سؤال‌های-آزمون.json").write_text(json.dumps({"questions": questions}), encoding="utf-8")
        return d

    def test_exam_not_required_for_a_journal_abstract_item(self):
        w = self.W()
        out = qa.exam(w, "sharehub/share-99", self.item([]), journal_abstract=True)
        self.assertIn("skip", out)
        self.assertEqual(w.puts, 0)
        q = [{"prompt_fa": "س", "options": ["a", "b"], "correct": 0}]
        with self.assertRaises(qm.QueueRefusal) as e:
            qa.exam(self.W(), "sharehub/share-99", self.item(q), journal_abstract=True)
        self.assertEqual(e.exception.code, "EXAM_NOT_FOR_JOURNAL_ABSTRACT")

    def test_exam_still_written_for_an_ordinary_item(self):
        w = self.W()
        q = [{"prompt_fa": "س", "options": ["a", "b"], "correct": 0}]
        out = qa.exam(w, "sharehub/share-98", self.item(q))
        self.assertEqual(w.puts, 1)
        self.assertEqual(len(json.loads(w.t)["byContent"]["sharehub/share-98"]["questions"]), 1)
        self.assertEqual(list(out), ["sharehub/share-98"])

    def test_manifest_does_not_require_exam_questions_but_requires_ordinary_fields(self):
        self.assertFalse(any("exam" in k or "question" in k for k in qm.REQUIRED + qm.REQUIRED_BY_CATEGORY.get("sharehub", ())))

    def test_view_box_is_declared_by_the_label_line(self):
        md = "متن اول.\n\n> [[+]] **نگاه دنتکست**\n>\n> برداشت دنتکست."
        out = qa.render_body(md, {}, None, None)
        self.assertIn('<div role="note" class="dc-box dc-box-view">', out)
        self.assertIn('<p class="dc-box-label" data-dc-presentation><strong>نگاه دنتکست</strong></p>', out)
        self.assertIn("<p>برداشت دنتکست.</p></div>", out)
        self.assertEqual(out.count("dc-box-view"), 1)

if __name__ == "__main__":
    unittest.main()


def _md_from_metanote_body(html_body):
    """meta-22's body back to queue markdown: <p>, <hr>, <h4>, <blockquote>, one
    <figure>. Returns (markdown, links) with links as {phrase, href}."""
    import re as _re
    links = []
    out = []
    for blk in _re.split(r"\n\n+", html_body.strip()):
        b = blk.strip()
        if b.startswith("<figure>"):
            out.append("[[تصویر:01]]")
        elif b == "<hr>":
            out.append("---")
        elif m := _re.fullmatch(r"<h4>(.*)</h4>", b):
            out.append("#### " + m.group(1))
        elif m := _re.fullmatch(r"<blockquote>\n(.*)\n</blockquote>", b, _re.S):
            out.append("> " + m.group(1))
        elif m := _re.fullmatch(r"<p>\n(.*)\n</p>", b, _re.S):
            t = m.group(1)
            for href, phrase in _re.findall(r'<a href="([^"]+)">([^<]+)</a>', t):
                links.append({"phrase": phrase, "href": href})
            out.append(_re.sub(r'<a href="[^"]+">([^<]+)</a>', r"\1", t))
        else:
            raise AssertionError("unexpected block " + b[:40])
    return "\n\n".join(out) + "\n", links


class MetaNoteGoldenReplayTests(unittest.TestCase):
    """metanotes/meta-22 (fa and en) rebuilt from meta-21 out of a queue item
    holding meta-22's own words is byte-identical to the live page."""

    def setUp(self):
        import html as _html
        import re as _re
        fa = (ROOT / "metanotes/meta-22.html").read_bytes().decode("utf-8").replace("\r\n", "\n")
        en = (ROOT / "metanotes/en/meta-22.html").read_bytes().decode("utf-8").replace("\r\n", "\n")
        body = lambda d: d[d.index("</a>", d.index('<a class="lang-btn"')) + 4:d.index('\n  <p class="dc-disclaimer">')]
        md_fa, links = _md_from_metanote_body(body(fa))
        md_en = _md_from_metanote_body(_re.sub(r'<a href="([^"]+)">([^<]+)</a>', r"[\2](\1)", body(en)))[0]
        self.item = Path(tempfile.mkdtemp()) / "15-metanote-golden"
        (self.item / "03-تصاویر").mkdir(parents=True)
        (self.item / "01-متن.md").write_text(md_fa, encoding="utf-8")
        (self.item / "03-تصاویر/01.webp").write_bytes((ROOT / "metanotes/meta-22.webp").read_bytes())
        brain = json.loads((ROOT / "dentcast-brain.json").read_text(encoding="utf-8"))
        e = next(x for x in brain if x.get("id") == "meta-22")
        grab = lambda d, pat: _html.unescape(_re.search(pat, d).group(1))
        kw_fa = grab(fa, r'"keywords": "([^"]*)"').split(", ")[:-2]
        cap = lambda d: grab(d, r'<figcaption[^>]*>([^<]*)</figcaption>')
        alt = lambda d: grab(d, r'<img loading="lazy" src="/metanotes/meta-22.webp" alt="([^"]*)"')
        self.m = {"category": "metanote", "title_fa": e["title"], "caption_fa": e["caption"],
                  "title_en": grab(en, r'"headline": "([^"]*)"'),
                  "caption_en": grab(en, r'<meta name="description" content="([^"]*)"'),
                  "alt_headline_fa": grab(fa, r'"alternativeHeadline": "([^"]*)"'),
                  "alt_headline_en": grab(en, r'"alternativeHeadline": "([^"]*)"'),
                  "article_section": grab(fa, r'"articleSection": "([^"]*)"'),
                  "keywords_fa": kw_fa, "keywords_en": json.loads(_re.search(r'"keywords": (\[.*?\])', en, _re.S).group(1)),
                  "keywords": e["keywords"], "body_en": md_en, "credit": {"mode": "none"},
                  "images": [{"n": "01", "file": "03-تصاویر/01.webp", "alt_fa": alt(fa), "alt_en": alt(en),
                              "caption_fa": cap(fa), "caption_en": cap(en)}],
                  "links_48": links, "pillar": e["pillar"],
                  "explore_49": [{"href": h, "label": _html.unescape(t)} for h, t in _re.findall(
                      r'<a href="([^"]+)" class="dc-related-capsule">([^<]+)</a>', fa)[2:]]}

    def test_fa_page_is_byte_identical(self):
        page, files, info = qa.build_metanote_page(22, 21, self.m, "2026-10-08", self.item, "fa")
        self.assertEqual(page.encode("utf-8"), (ROOT / "metanotes/meta-22.html").read_bytes())
        self.assertEqual(list(files), ["metanotes/meta-22.webp"])
        self.assertEqual(info["links_not_found"], [])

    def test_en_page_is_byte_identical(self):
        page, _, _ = qa.build_metanote_page(22, 21, self.m, "2026-10-08", self.item, "en")
        self.assertEqual(page.encode("utf-8"), (ROOT / "metanotes/en/meta-22.html").read_bytes())

    def test_persian_only_template_then_english_item(self):
        """Hard Rule 12: the page before this one was published Persian-only (its
        toggle is the TOGGLE_OFF marker and it has no English page). An item that
        still has its English builds the same Persian page, byte for byte, and
        clones its English page from the newest English sibling."""
        import shutil
        tmp = Path(tempfile.mkdtemp())
        (tmp / "metanotes/en").mkdir(parents=True)
        for rel in ("dentcast-brain.json", "metanotes/meta-20.html", "metanotes/meta-21.html",
                    "metanotes/en/meta-20.html"):
            shutil.copy(ROOT / rel, tmp / rel)
        for x in self.m["explore_49"]:  # the builder keeps a capsule only when its page is on disk
            (tmp / x["href"].lstrip("/")).parent.mkdir(parents=True, exist_ok=True)
            (tmp / x["href"].lstrip("/")).touch()
        live21 = (ROOT / "metanotes/meta-21.html").read_bytes().decode("utf-8")
        off21 = qa.toggle_off(live21)
        self.assertNotIn('class="lang-btn"', off21)
        self.assertEqual(off21.count(qa.TOGGLE_OFF), 1)
        (tmp / "metanotes/meta-21.html").write_bytes(off21.encode("utf-8"))
        old_root, qa.ROOT = qa.ROOT, tmp
        try:
            self.assertEqual(qa.read_template("metanotes/meta-21.html"), live21)
            page, _, _ = qa.build_metanote_page(22, 21, self.m, "2026-10-08", self.item, "fa")
            self.assertEqual(page.encode("utf-8"), (ROOT / "metanotes/meta-22.html").read_bytes())
            self.assertEqual(qa.english_template_number("metanote", 22), 20)
            en, _, _ = qa.build_metanote_page(22, 20, self.m, "2026-10-08", self.item, "en")
            self.assertIn('href="../meta-22.html"', en)
            self.assertNotIn("meta-20", en)
            # and the Persian-only page of an item without English
            fa_only, _, _ = qa.build_metanote_page(22, 21, {**self.m, "_english": False, "alt_headline_en": None,
                                                            "keywords_en": None}, "2026-10-08", self.item, "fa")
            fa_only = qa.toggle_off(fa_only)
            self.assertEqual(fa_only, page.replace(qa.TOGGLE_RE.search(page).group(0), qa.TOGGLE_OFF))
        finally:
            qa.ROOT = old_root
            shutil.rmtree(tmp)

    def test_landing_row_and_itemlist(self):
        w = qa.Writes()
        before = (ROOT / "metanotes/index.html").read_bytes().decode("utf-8")
        # the landing page as it was when meta-22 was the newest MetaNote: later
        # rows and ListItems (meta-23, queue item 15, and after) are dropped first
        import re as _re0
        before = _re0.sub(r',\r\n\s*\{\r\n\s*"@type": "ListItem",\r\n\s*"position": (\d+),[^}]*\}',
                          lambda m: "" if int(m.group(1)) > 22 else m.group(0), before)
        before = _re0.sub(r'\r\n[ \t]*<li><a href="meta-(\d+)\.html">[^\n]*</li>',
                          lambda m: "" if int(m.group(1)) > 22 else m.group(0), before)
        cut = before.replace(
            before[before.index('{\r\n            "@type": "ListItem",\r\n            "position": 22,'):].split("}", 1)[0] + "}", "")
        # rebuild the 22 row/item from the 21 ones and compare with the live landing page
        cut = cut.replace(",\r\n          \r\n", "\r\n", 1)
        import re as _re
        cut = _re.sub(r"\r\n[ \t]*<li><a href=\"meta-22\.html\">[^\n]*</li>", "", cut)
        cut = _re.sub(r'(meta-21\.html"\r\n\s*\}),\s*(\r\n\s*\])', r"\1\2", cut)
        # numberOfItems as it stood with 22 MetaNotes, and with 21 before the rebuild
        before = _re.sub(r'"numberOfItems": \d+,', '"numberOfItems": 22,', before)
        cut = _re.sub(r'"numberOfItems": \d+,', '"numberOfItems": 21,', cut)
        w.files["metanotes/index.html"] = cut.encode("utf-8")
        qa.landing_row(w, "metanote", 22, 21, self.m["title_fa"], "رابردم موقع تراش فضای پست؛ سؤالی که کسی درست اندازه‌اش نگرفته")
        self.assertEqual(w.files["metanotes/index.html"].decode("utf-8"), before)

    def test_landing_rows_newest_first_numbered_and_quote_safe(self):
        """Every feed: the new row goes on top as «<label> <number> — <title>», a second
        publish chains, and a title with " & < > survives (MetaNote ItemList JSON too)."""
        class W:
            files = {}
            def __init__(s): s.files = {}
            def text(s, rel): return s.files.get(rel) or (ROOT / rel).read_bytes().decode("utf-8")
            def put(s, rel, x): s.files[rel] = x
        import re as _r
        for cat, c in qa.CATEGORIES.items():
            doc = (ROOT / c["landing"]).read_bytes().decode("utf-8")
            m0 = _r.search(r'<li><a href="%s(\d+)\.html">%s ([۰-۹]+) — ([^<]*)</a></li>' % (c["stem"], c["row_label"]), doc)
            n, num, tail = int(m0.group(1)), m0.group(2), m0.group(3)
            prev_title = _r.sub(r" \(مطلبی از[^)]*\)$", "", tail)
            w = W()
            t1 = 'الف "ب" & <ج>'
            qa.landing_row(w, cat, n + 1, n, t1, prev_title)
            qa.landing_row(w, cat, n + 2, n + 1, "دوم", t1)
            new = w.files[c["landing"]]
            rows = _r.findall(r'<li><a href="%s(\d+)\.html">([^<]*)</a></li>' % c["stem"], new)
            self.assertEqual([int(r[0]) for r in rows[:3]], [n + 2, n + 1, n], cat)
            base = qa.fa_digits(int(num.translate(str.maketrans("۰۱۲۳۴۵۶۷۸۹", "0123456789"))))
            self.assertTrue(rows[2][1].startswith(f"{c['row_label']} {base} — "), cat)
            self.assertTrue(rows[1][1].startswith(f"{c['row_label']} "), cat)
            self.assertIn("&amp; &lt;ج&gt;", rows[1][1])
            self.assertEqual(len(new.replace("\r\n", "\n").split("\n")), len(doc.replace("\r\n", "\n").split("\n")) + 2
                             + (12 if cat == "metanote" else 0), cat)
            if cat == "metanote":
                self.assertIn('"numberOfItems": %d,' % (n + 2), new)

    def test_sharehub_row_credit_is_its_own_never_the_previous_rows(self):
        class W:
            def __init__(s): s.files = {}
            def text(s, rel): return s.files.get(rel) or (ROOT / rel).read_bytes().decode("utf-8")
            def put(s, rel, x): s.files[rel] = x
        import re as _r
        c = qa.CATEGORIES["sharehub"]
        doc = (ROOT / c["landing"]).read_bytes().decode("utf-8")
        m0 = _r.search(r'<li><a href="%s(\d+)\.html">%s [۰-۹]+ — ([^<]*)</a></li>' % (c["stem"], c["row_label"]), doc)
        n, prev_title = int(m0.group(1)), _r.sub(r" \(مطلبی از[^)]*\)$", "", m0.group(2))
        w = W()
        qa.landing_row(w, "sharehub", n + 1, n, "یک", prev_title)
        qa.landing_row(w, "sharehub", n + 2, n + 1, "دو", "یک", "Dr. A & B")
        qa.landing_row(w, "sharehub", n + 3, n + 2, "سه", "دو")
        rows = _r.findall(r'<li><a href="%s(\d+)\.html">([^<]*)</a></li>' % c["stem"], w.files[c["landing"]])
        self.assertTrue(rows[2][1].endswith(f"یک (مطلبی از {qa.SHAREHUB_DEFAULT_CREDIT})"))
        self.assertTrue(rows[1][1].endswith("دو (مطلبی از Dr. A &amp; B)"))
        self.assertTrue(rows[0][1].endswith(f"سه (مطلبی از {qa.SHAREHUB_DEFAULT_CREDIT})"))


class QueueRefTests(unittest.TestCase):
    def test_unpublished_sibling_is_not_linked(self):
        d = Path(tempfile.mkdtemp())
        m = {"links_48": [{"phrase": "الف", "href": "queue:12"}, {"phrase": "ب", "href": "/glossary/x.html"}],
             "explore_49": [{"href": "queue:12", "label": "ج"}], "body_en": "see [A](queue:12) and [B](/x.html)"}
        defaults = []
        qa.resolve_queue_refs(d, m, defaults)
        self.assertEqual(m["links_48"], [{"phrase": "ب", "href": "/glossary/x.html"}])
        self.assertEqual(m["explore_49"], [])
        self.assertEqual(m["body_en"], "see A and [B](/x.html)")
        self.assertEqual(len(defaults), 3)

    def test_published_sibling_resolves_from_the_queue_log(self):
        import subprocess as sp
        d = Path(tempfile.mkdtemp())
        sp.run(["git", "init", "-q", str(d)], check=True)
        sp.run(["git", "-C", str(d), "-c", "user.name=t", "-c", "user.email=t@t", "commit", "-q", "--allow-empty",
                "-m", "queue: 12 published as insight/insight-101 (PR #1)"], check=True)
        m = {"links_48": [{"phrase": "الف", "href": "queue:12"}], "explore_49": [{"href": "queue:12", "label": "ج"}],
             "body_en": "[A](queue:12)"}
        qa.resolve_queue_refs(d, m, [])
        self.assertEqual(m["links_48"][0]["href"], "/insight/insight-101.html")
        self.assertEqual(m["explore_49"][0]["href"], "/insight/insight-101.html")
        self.assertEqual(m["body_en"], "[A](/insight/en/insight-101.html)")


class QueueRefManifestTests(unittest.TestCase):
    def test_legacy_11_reads_queue_targets(self):
        d = Path(tempfile.mkdtemp()) / "15-metanote-x"
        d.mkdir()
        (d / "11-لینک‌های-گلاسری.md").write_text(
            "## 4.8\n\n| # | عبارت عیناً | هدف | تصمیم |\n|---|---|---|---|\n"
            "| 1 | الف | queue:12 | لینک |\n| 2 | ب | /glossary/x.html | لینک |\n\n"
            "## 4.9\n1. `queue:12` — «ج» — تصمیم ثبت‌شده: لینک.\n", encoding="utf-8")
        links = qm.draft_links(d)["value"]
        self.assertEqual([x["href"] for x in links], ["queue:12", "/glossary/x.html"])
        self.assertEqual(qm.draft_explore(d)["value"][0]["href"], "queue:12")


class ListInsideBoxTests(unittest.TestCase):
    """Queue item 55: a presentation box that wraps a whole list rendered the
    `- ` markers as text in a <p>, and the publish-day text check (which reads
    01-متن.md without the markers) refused the page as TEXT_MOVED."""

    def test_compact_box_renders_its_list_as_ul(self):
        md = ("پاراگراف.\n\n> [[+]] **نکته‌ی بالینی**\n>\n> - یک.\n> - دو.\n\nپاراگراف بعد.\n")
        html = qa.render_body(md, {}, None, None)
        self.assertIn("<ul><li>یک.</li><li>دو.</li></ul></div>", html)
        self.assertNotIn("<p>- ", html)

    def test_line_per_paragraph_box_renders_its_list_as_ul(self):
        html = qa.note_lines([qa.PRES + " **نکته‌ی بالینی**", "", "- الف", "- ب", "", "متن"], qa.inline)
        self.assertIn("<ul><li>الف</li><li>ب</li></ul>", html)
        self.assertIn("<p>متن</p>", html)

    def test_author_note_box_is_unchanged(self):
        self.assertEqual(qa.note_lines(["- x", "y"], qa.inline),
                         '<p style="margin:0;">- x</p><p style="margin:0;">y</p>')
