"""queue-maintainer.md «DES و Fidelity صف»: a publish-queue item's DES/Fidelity never
blocks its publish, while a record changed after installation still fails."""
from pathlib import Path
import json
import sys
import unittest
from unittest import mock

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools'))
import verify_publish as vp  # noqa: E402
import queue_install_des as qi  # noqa: E402

CID = 'notecast/episode-999'
REC = {'scored_at': '2026-11-02', 'sources': [{'des_version': '3.5', 'des_score': 26, 'band': 'D'}]}


def files(rec, registry):
    return {'plus/des-scores.json': json.dumps({CID: rec}, ensure_ascii=False),
            vp.QUEUE_FROZEN: json.dumps(registry, ensure_ascii=False)}


def run(rec, registry):
    fs = files(rec, registry)
    rep = vp.Report(CID)
    rep.fail('4.13 DES', 'fid0 claim_quote is not on the page for [\'u2\']')
    rep.fail('8 pillar', 'not listed')
    with mock.patch.object(vp, 'exists', lambda p: p in fs), mock.patch.object(vp, 'read', lambda p: fs[p]):
        vp.apply_queue_frozen(rep, CID)
    return rep


class QueueFrozenTests(unittest.TestCase):
    def entry(self, sha, status='confirmed'):
        return {CID: {'queue_ref': 'queue/99-x', 'record_sha256': sha,
                      'approval': {'status': status, 'decision': 'd', 'evidence': ['e']}}}

    def test_same_hash_algorithm_in_both_tools(self):
        self.assertEqual(vp.queue_frozen_sha256(REC), qi.record_sha256(REC))

    def test_installed_record_turns_des_fails_into_warnings_only(self):
        rep = run(REC, self.entry(vp.queue_frozen_sha256(REC)))
        steps = [(r[0], r[1]) for r in rep.rows]
        self.assertIn(('WARN', '4.13 DES'), steps)
        self.assertIn(('FAIL', '8 pillar'), steps)          # other gates untouched
        self.assertNotIn(('FAIL', '4.13 DES'), steps)

    def test_changed_record_fails(self):
        changed = {**REC, 'scored_at': '2026-11-03'}
        rep = run(changed, self.entry(vp.queue_frozen_sha256(REC)))
        self.assertIn(('FAIL', '4.13 frozen'), [(r[0], r[1]) for r in rep.rows])
        self.assertIn(('FAIL', '4.13 DES'), [(r[0], r[1]) for r in rep.rows])

    def test_unconfirmed_approval_fails(self):
        rep = run(REC, self.entry(vp.queue_frozen_sha256(REC), status='pending'))
        self.assertIn(('FAIL', '4.13 frozen'), [(r[0], r[1]) for r in rep.rows])

    def test_no_registry_entry_changes_nothing(self):
        rep = run(REC, {})
        self.assertEqual([r[0] for r in rep.rows], ['FAIL', 'FAIL'])


TEXT_01 = open(ROOT / 'tests/fixtures/queue-05-text.md', encoding='utf-8').read()


class FrozenTextTests(unittest.TestCase):
    """queue-maintainer.md «روز انتشار صف»: on publish day the text does not move."""
    CID = 'notecast/episode-44'

    def guard(self, text, synced=(), added=()):
        import tempfile
        with tempfile.TemporaryDirectory() as t:
            Path(t, '01-متن.md').write_text(text, encoding='utf-8')
            units = qi.U.split_page(self.CID, [{'citation': {'doi': '10.1080/23337931.2017.1301211'}}])
            return qi.body_guard(Path(t), self.CID, units, list(synced), list(added))

    def test_published_page_carries_its_frozen_text(self):
        self.assertEqual(self.guard(TEXT_01), [])

    def test_a_line_missing_from_the_page_is_reported(self):
        self.assertTrue(self.guard(TEXT_01 + '\n\nجمله‌ای که روی صفحه نیست.'))

    def test_a_date_change_is_not_a_text_change(self):
        s = [{'before': 'تاریخ انتشار: 2026-10-29', 'after': 'تاریخ انتشار: 2026-11-02'}]
        self.assertEqual(self.guard(TEXT_01, synced=s), [])

    def test_a_reworded_body_sentence_is_reported(self):
        s = [{'before': 'اعمال سایلن', 'after': 'اعمال سایلن با دقت'}]
        self.assertTrue(self.guard(TEXT_01, synced=s))

    def test_record_synced_to_the_approved_text_is_not_a_text_change(self):
        # the page follows 01-متن.md; only the stored claim held an older wording
        s = [{'before': 'جملهٔ قدیمی که دیگر در متن نیست.', 'after': 'اعمال سایلن'}]
        self.assertEqual(self.guard(TEXT_01, synced=s), [])


class FrozenFigureCaptionTests(unittest.TestCase):
    """The figure caption has its own frozen text; it is not inserted prose."""
    CID = "sharehub/share-999"
    CAP = ("تصویر ۱. نمونهٔ یک بیمار از مطالعه. "
           "اعداد روی تصویر مربوط به همین یک بیمار است و با میانگین کل بیماران فرق دارد. "
           "منبع: نویسنده، شکل ۱")
    MD = "متن اول.\n\n[[تصویر:01]]\n\nمتن بعد."

    def guard(self, page, md=None, frozen=None):
        import tempfile
        with tempfile.TemporaryDirectory() as t:
            root = Path(t)
            item = root / "60-sharehub-caption"
            item.mkdir()
            (item / "01-متن.md").write_text(md or self.MD, encoding="utf-8")
            (item / "12-انتشار.json").write_text(json.dumps({
                "schema": "dentcast-queue-manifest/1",
                "images": {"value": [{"n": "01", "caption_fa": {"value": frozen or self.CAP}}]}
            }), encoding="utf-8")
            doc = "<h1>عنوان</h1><main>" + page + "</main>"
            target = root / (self.CID + ".html")
            target.parent.mkdir()
            target.write_text(doc, encoding="utf-8")
            units = qi.U.split_html(doc, [])
            # Simulate gaps in an older multi-source Fidelity record: the
            # second sentence of a caption can be new to the alignment.
            added = [u["id"] for u in units if u.get("caption") or "اضافی" in u["text"]]
            with mock.patch.object(qi, "ROOT", root):
                return qi.body_guard(item, self.CID, units, [], added)

    def page(self, cap=None, extra=""):
        return ('<p>متن اول.</p><figure><img src="/real.webp">'
                + ("<figcaption>" + cap + "</figcaption>" if cap else "")
                + "</figure>" + extra + "<p>متن بعد.</p>")

    def test_confirmed_multi_sentence_caption_passes_body_guard(self):
        self.assertEqual(self.guard(self.page(self.CAP)), [])

    def test_modified_caption_is_refused(self):
        self.assertTrue(self.guard(self.page(self.CAP + " جملهٔ اضافی.")))

    def test_missing_caption_is_refused(self):
        self.assertTrue(self.guard(self.page()))

    def test_approved_caption_cannot_be_moved_to_prose(self):
        self.assertTrue(self.guard(self.page(extra="<p>" + self.CAP + "</p>")))

    def test_extra_body_sentence_still_refused_with_valid_caption(self):
        self.assertTrue(self.guard(self.page(self.CAP, "<p>جملهٔ اضافی.</p>")))

    def test_inline_approved_caption_takes_precedence_over_image_metadata(self):
        inline = "تصویر: زیرنویس تأییدشدهٔ متن."
        md = "متن اول.\n\n[[تصویر:01]]\n\n*" + inline + "*\n\nمتن بعد."
        self.assertEqual(self.guard(self.page(inline), md=md), [])


class AppendEntriesRunnerPythonTests(unittest.TestCase):
    """append_entries must run on the Actions runner's Python (3.11): it once used
    Path.read_text(newline=...), a 3.13-only keyword, which refused every queue
    publish on GitHub Actions while passing in 3.13 sandboxes."""

    def test_append_keeps_bytes_and_crlf_on_any_python(self):
        import tempfile
        d = Path(tempfile.mkdtemp())
        for nl in ("\n", "\r\n"):
            f = d / f"scores-{len(nl)}.json"
            f.write_bytes(('{' + nl + '  "a": {"x": 1}' + nl + '}' + nl).encode("utf-8"))
            out = qi.append_entries(f, [("b", {"y": 2})])
            self.assertIn('{' + nl + '  "a": {"x": 1}', out)  # existing bytes and line ends kept
            self.assertEqual(json.loads(out), {"a": {"x": 1}, "b": {"y": 2}})
            self.assertEqual("\r\n" in out, nl == "\r\n")
            self.assertTrue(out.endswith(nl))


if __name__ == '__main__':
    unittest.main()
