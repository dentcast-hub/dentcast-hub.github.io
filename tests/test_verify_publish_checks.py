"""verify_publish: sub-episode ids, closed-section landing, LiteCast isolation."""
from pathlib import Path
import sys
import unittest
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools'))
import verify_publish as vp

BRAIN = [{'type': 'insight', 'page_url': '/insight/insight-1.html'},
         {'page_url': '/episodes/episode-1.html'},
         {'type': 'litecast', 'page_url': '/litecast/lite-CAST1.html'}]


def lite_doc(related, body=''):
    caps = ''.join(f'<a class="dc-related-capsule" href="{h}">x</a>' for h in related)
    return ('<main><h1>t</h1><p>lead ' + body + '</p>'
            '<div class="dc-related-section"><div class="dc-related-capsules">'
            + caps + '</div></div></main>')


class LandingTests(unittest.TestCase):
    def test_sub_episode_maps_to_dotted_number(self):
        self.assertIsNotNone(vp.episode_landing_title('episodes/episode-159-1'))
        self.assertIsNotNone(vp.episode_landing_title('episodes/episode-162'))

    def test_closed_sections_land_on_sharehub(self):
        for cid in ('dentai/dentai-35', 'photocast/episode-2'):
            rep = vp.verify(cid, vp.Report(cid), sweep=True)
            self.assertFalse([f for f in rep.failures if f[1] == '2.6 landing'], cid)

    def test_all_exit_code_is_documented(self):
        self.assertIn('always exits 0', vp.__doc__)


class LiteCastIsolationTests(unittest.TestCase):
    PAGE = 'litecast/lite-CAST2.html'

    def report(self, related, body=''):
        rep = vp.Report('fixture')
        vp.check_litecast_links(rep, lite_doc(related, body), self.PAGE, BRAIN)
        return rep

    def test_litecast_only_links_pass(self):
        rep = self.report(['/litecast/lite-CAST1.html', 'lite-CAST3.html',
                           'https://dentcast.ir/litecast/lite-CAST4.html'],
                          '<a href="/litecast/lite-CAST5.html">a</a> <a href="/about.html">b</a>'
                          ' <a href="tel:0612">c</a> <a href="https://ada.org/x">d</a>')
        self.assertFalse(rep.failures)

    def test_specialist_capsule_fails(self):
        self.assertTrue(self.report(['/litecast/lite-CAST1.html', '/pillar/']).failures)
        self.assertTrue(self.report(['/glossary/']).failures)
        self.assertTrue(self.report(['/insight/insight-1.html']).failures)

    def test_over_five_fails(self):
        self.assertTrue(self.report([f'/litecast/lite-CAST{n}.html' for n in (1, 3, 4, 5, 6, 7)]).failures)

    def test_self_link_fails(self):
        self.assertTrue(self.report(['/' + self.PAGE]).failures)

    def test_specialist_body_link_fails(self):
        for href in ('/glossary/resistance.html', 'https://dentcast.org/insight/insight-1.html',
                     '../episodes/episode-1.html', '/episodes.html'):
            self.assertTrue(self.report(['/litecast/lite-CAST1.html'],
                                        f'<a href="{href}">x</a>').failures, href)


class StampCatalogueTests(unittest.TestCase):
    def test_stamper_rewrites_catalogue_token(self):
        import importlib.util, tempfile
        from unittest.mock import patch
        spec = importlib.util.spec_from_file_location('stamper', ROOT / 'tools/stamp-version.py')
        mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
        with tempfile.TemporaryDirectory() as tmp:
            page = Path(tmp) / 'player.html'
            page.write_text('a="dentcast.json?v=3"; b="/dentcast-brain.json?v=old"; '
                            'c="my-dentcast.json?v=3"', encoding='utf-8')
            with patch.object(mod, 'ROOT', Path(tmp)):
                mod.stamp_brain_fetches('abc123')
            self.assertEqual(page.read_text(encoding='utf-8'),
                             'a="dentcast.json?v=abc123"; b="/dentcast-brain.json?v=abc123"; '
                             'c="my-dentcast.json?v=3"')


class CatalogueFetchTests(unittest.TestCase):
    def test_plus_modules_revalidate_the_episode_catalogue(self):
        import re
        for rel in ('plus/js/audio-hub.js', 'plus/js/clip-audio.js'):
            src = (ROOT / rel).read_text(encoding='utf-8')
            fetches = re.findall(r"fetch\('/dentcast\.json[^']*',\s*\{[^}]*\}\)", src)
            self.assertTrue(fetches, rel)
            for f in fetches:   # a frozen ?v= + force-cache hid new episodes forever
                self.assertNotIn('force-cache', f, rel)
                self.assertNotIn('?v=', f, rel)


class HiddenDirWalkTests(unittest.TestCase):
    """Builders never walk into hidden dirs: .claude/worktrees/agent-* holds
    full site copies that must not be stamped or scanned."""

    def load(self, name):
        import importlib.util
        spec = importlib.util.spec_from_file_location(name.replace('-', '_'), ROOT / 'tools' / name)
        mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
        return mod

    def test_walkers_skip_hidden_dirs(self):
        import tempfile
        from unittest.mock import patch
        token = '<script>fetch("/dentcast-brain.json?v=old")</script>'
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for rel in ('index.html', 'en/a.html',
                        '.claude/worktrees/agent-x/index.html',
                        '.claude/worktrees/agent-x/en/a.html'):
                (root / rel).parent.mkdir(parents=True, exist_ok=True)
                (root / rel).write_text(token, encoding='utf-8')
            stamper = self.load('stamp-version.py')
            with patch.object(stamper, 'ROOT', root):
                changed = stamper.stamp_brain_fetches('new')
            self.assertEqual(sorted(str(p) for p, _ in changed), ['en/a.html', 'index.html'])
            self.assertIn('?v=old', (root / '.claude/worktrees/agent-x/index.html').read_text())
            for name, fn in (('asset_version.py', 'html_pages'),
                             ('noindex_en_mirrors.py', 'iter_en_pages'),
                             ('faq_corpus_extract.py', 'iter_html_files'),
                             ('strip_faq_schema.py', 'iter_html_files')):
                mod = self.load(name)
                with patch.object(mod, 'ROOT', root):
                    found = [p[0] if isinstance(p, tuple) else p for p in getattr(mod, fn)()]
                self.assertFalse([p for p in found if '.claude' in p.parts], name)
                self.assertTrue(found, name)


def pulse_home(urls):
    return ('<ul class="dc-pulse-list">'
            + ''.join(f'<li><a href="{u}">x</a></li>' for u in urls) + '</ul>')


class PulseBaselineTests(unittest.TestCase):
    """Pulse is compared with the main commit the branch was cut from, not
    with whatever origin/main has become since (another publication)."""

    def setUp(self):
        import subprocess, tempfile
        self.sp = subprocess
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        self.git('init', '-q', '-b', 'main')
        self.git('config', 'user.email', 't@t'); self.git('config', 'user.name', 't')
        self.base = [f'/insight/insight-{n}.html' for n in range(1, 8)]
        self.commit(pulse_home(self.base), 'A')                        # main@A
        self.git('checkout', '-q', '-b', 'pub')
        self.mine = '/insight/insight-100.html'
        self.commit(pulse_home([self.mine] + self.base[:-1]), 'mine')  # correct vs A
        self.git('checkout', '-q', 'main')
        other = '/episodes/episode-200.html'
        self.commit(pulse_home([other] + self.base[:-1]), 'other')     # main advances
        self.git('update-ref', 'refs/remotes/origin/main', 'main')
        self.git('checkout', '-q', 'pub')

    def tearDown(self):
        self.tmp.cleanup()

    def git(self, *args):
        return self.sp.run(['git', '-C', str(self.root), *args], check=True,
                           capture_output=True, text=True).stdout

    def commit(self, home, msg):
        (self.root / 'index.html').write_text(home, encoding='utf-8')
        self.git('add', 'index.html'); self.git('commit', '-q', '-m', msg)

    def verdict(self, home):
        from unittest.mock import patch
        rep = vp.Report('fixture')
        with patch.object(vp, 'ROOT', self.root):
            vp.check_pulse(rep, home, self.mine, False, vp.pulse_baseline(rep))
        return rep

    def test_branch_cut_before_main_advanced_passes(self):
        rep = self.verdict((self.root / 'index.html').read_text(encoding='utf-8'))
        self.assertFalse(rep.failures, rep.rows)
        self.assertTrue(any('merge-base' in r[2] for r in rep.rows if r[0] == 'PASS'))

    def test_wrong_pulse_still_fails(self):
        wrong = pulse_home([self.mine] + self.base[1:])   # dropped the top, not the bottom
        self.assertTrue(self.verdict(wrong).failures)

    def test_falls_back_to_origin_main_without_merge_base(self):
        from unittest.mock import patch
        real = vp._git
        def no_merge_base(*args):
            if args[0] == 'merge-base':
                raise self.sp.CalledProcessError(1, 'git')
            return real(*args)
        with patch.object(vp, '_git', no_merge_base):
            rep = self.verdict((self.root / 'index.html').read_text(encoding='utf-8'))
        self.assertTrue(any(r[0] == 'WARN' and 'fell back' in r[2] for r in rep.rows))
        self.assertTrue(rep.failures)   # current main moved on: the old false FAIL, flagged


PB = '/dentai/promptologist/'
P_BRAIN = [{'type': 'promptologist', 'page_url': PB + 'prompt1-1.html'},
           {'type': 'promptologist', 'page_url': PB + 'prompt1-append1.html'},
           {'type': 'clinical', 'page_url': '/insight/insight-9.html'},
           {'type': 'promptologist', 'page_url': PB + 'prompt2-1.html'}]
EMPTY_PREV = '<span class="ep-nav-btn ep-nav-empty"></span>'
EMPTY_NEXT = '<span class="ep-nav-btn ep-nav-empty">قسمت بعدی &#8594;</span>'


def prev_a(slug):
    return f'<a href="{PB}{slug}.html" class="ep-nav-btn">&#8592; قسمت قبلی</a>'


def next_a(slug):
    return f'<a href="{PB}{slug}.html" class="ep-nav-btn">قسمت بعدی &#8594;</a>'


def prompt_doc(first, second, tail=''):
    return ('<main><div class="ep-box">x</div>\n<div class="ep-nav">\n  ' + first + '\n  '
            + second + '\n</div>\n' + tail + '</main>')


class SeriesNavigationTests(unittest.TestCase):
    """Steps 4.5 (NoteCast parent link) and 4.6 (Promptologist prev/next)."""

    def run_check(self, fn, files, *args):
        from unittest.mock import patch
        rep = vp.Report('fixture')
        with patch.object(vp, 'read', lambda p: files[p]), \
                patch.object(vp, 'exists', lambda p: p in files):
            fn(rep, *args)
        return rep

    def nav(self, cid, doc, files=None, sweep=False):
        return self.run_check(vp.check_promptologist_nav, files or {}, cid, doc, P_BRAIN, sweep)

    def test_new_part_wired_and_previous_next_slot_updated(self):
        files = {'dentai/promptologist/prompt1-append1.html':
                 prompt_doc(prev_a('prompt1-1'), next_a('prompt2-1'))}
        rep = self.nav('dentai/promptologist/prompt2-1',
                       prompt_doc(prev_a('prompt1-append1'), EMPTY_NEXT), files)
        self.assertFalse(rep.failures, rep.render())

    def test_any_numbered_series_with_the_bar_is_audited_not_only_promptologist(self):
        # 2026-11-06: module 04 step 4.6 gates on the series' template, not the category name,
        # so Phase F audits every type in SERIES_NAV_TYPES against that type's own brain order.
        self.assertEqual(vp.SERIES_NAV_TYPES, ('promptologist', 'plak_sefr', 'taraz'))
        pk = '/plak-sefr/'
        brain = [{'type': 'plak_sefr', 'page_url': pk + 'plak1-11.html'},
                 {'type': 'clinical', 'page_url': '/insight/insight-9.html'},
                 {'type': 'plak_sefr', 'page_url': pk + 'plak1-12.html'}]
        prev = f'<a href="{pk}plak1-11.html" class="ep-nav-btn">&#8592; قسمت قبلی</a>'
        nxt = f'<a href="{pk}plak1-12.html" class="ep-nav-btn">قسمت بعدی &#8594;</a>'
        files = {'plak-sefr/plak1-11.html': prompt_doc(EMPTY_PREV, nxt)}
        rep = self.run_check(vp.check_promptologist_nav, files, 'plak-sefr/plak1-12',
                             prompt_doc(prev, EMPTY_NEXT), brain, False, 'plak_sefr')
        self.assertFalse(rep.failures, rep.render())
        # the predecessor's dead «قسمت بعدی» placeholder is what the old category gate hid
        stale = {'plak-sefr/plak1-11.html': prompt_doc(EMPTY_PREV, EMPTY_NEXT)}
        rep = self.run_check(vp.check_promptologist_nav, stale, 'plak-sefr/plak1-12',
                             prompt_doc(prev, EMPTY_NEXT), brain, False, 'plak_sefr')
        self.assertTrue(rep.failures)

    def test_template_clone_with_both_slots_empty_fails(self):
        files = {'dentai/promptologist/prompt1-append1.html':
                 prompt_doc(prev_a('prompt1-1'), next_a('prompt2-1'))}
        rep = self.nav('dentai/promptologist/prompt2-1', prompt_doc(EMPTY_PREV, EMPTY_NEXT), files)
        self.assertEqual(len(rep.failures), 1, rep.render())

    def test_previous_part_next_slot_left_empty_fails(self):
        files = {'dentai/promptologist/prompt1-append1.html':
                 prompt_doc(prev_a('prompt1-1'), EMPTY_NEXT)}
        rep = self.nav('dentai/promptologist/prompt2-1',
                       prompt_doc(prev_a('prompt1-append1'), EMPTY_NEXT), files)
        self.assertEqual(len(rep.failures), 1, rep.render())
        self.assertIn('previous part', rep.failures[0][2])

    def test_wrong_target_extra_slot_and_misplaced_block_fail(self):
        cid = 'dentai/promptologist/prompt1-append1'
        files = {'dentai/promptologist/prompt1-1.html': prompt_doc(EMPTY_PREV, next_a('prompt1-append1'))}
        good = prompt_doc(prev_a('prompt1-1'), next_a('prompt2-1'))
        self.assertFalse(self.nav(cid, good, files).failures)
        for doc in (prompt_doc(prev_a('prompt1-1'), next_a('prompt1-1')),
                    prompt_doc(prev_a('prompt1-1'), next_a('prompt2-1') + EMPTY_NEXT),
                    prompt_doc(prev_a('prompt1-1'), next_a('prompt2-1'), '<p>after</p>'),
                    good + good):
            self.assertTrue(self.nav(cid, doc, files).failures, doc)

    def test_first_part_has_empty_previous_slot(self):
        ok = self.nav('dentai/promptologist/prompt1-1', prompt_doc(EMPTY_PREV, next_a('prompt1-append1')))
        self.assertFalse(ok.failures, ok.render())
        bad = self.nav('dentai/promptologist/prompt1-1',
                       prompt_doc(prev_a('prompt1-1'), next_a('prompt1-append1')))
        self.assertTrue(bad.failures)

    def test_sweep_reports_backlog_as_warn_not_fail(self):
        rep = self.nav('dentai/promptologist/prompt1-append1',
                       prompt_doc(EMPTY_PREV, EMPTY_NEXT), sweep=True)
        self.assertFalse(rep.failures)
        self.assertEqual(sum(r[0] == 'WARN' for r in rep.rows), 2)

    def parent(self, files, sweep=False):
        return self.run_check(vp.check_notecast_parent, files, 'notecast/episode-50', sweep)

    def test_notecast_parent_episode_links_back(self):
        block = ('<div class="ep-section">\n<h2 class="ep-section-label">محتوای مرتبط</h2>\n'
                 '<a href="/pillar/x/" class="ep-related-link">p</a>\n{}</div>')
        link = '<a href="/notecast/episode-50.html" class="ep-related-link">n</a>\n'
        self.assertFalse(self.parent({'episodes/episode-50.html': block.format(link)}).failures)
        self.assertTrue(self.parent({'episodes/episode-50.html': block.format('')}).failures)
        self.assertTrue(self.parent({'episodes/episode-50.html': block.format('') + link}).failures)
        self.assertTrue(self.parent({}).failures)
        self.assertFalse(self.parent({}, sweep=True).failures)

    def test_live_pages_pass(self):
        for cid in ('notecast/episode-43', 'dentai/promptologist/prompt-append2-6',
                    'dentai/promptologist/prompt2-1'):
            rep = vp.verify(cid, vp.Report(cid))
            self.assertFalse([f for f in rep.failures if f[1] in ('4.5 parent', '4.6 nav')], cid)
            self.assertTrue([r for r in rep.rows if r[1] in ('4.5 parent', '4.6 nav')], cid)


class DesPersianWordingTests(unittest.TestCase):
    """Part 3(6): founder vocabulary on v3.5+ DES text; older records untouched."""

    def rec(self, ver, text):
        return {'scored_at': 'x', 'sources': [{'des_version': ver, 'fact_fa': 'f',
                                               'interpretation_fa': text}]}

    def test_avoided_word_flagged_from_v35(self):
        bad = vp.des_fa_wording(self.rec('3.5', 'جایگاهش نسبت به ادبیات منتشرشده روشن نیست.'))
        self.assertEqual(bad, [('sources[0].interpretation_fa', 'ادبیات', 'منابع علمی')])

    def test_older_records_and_clean_text_pass(self):
        self.assertEqual(vp.des_fa_wording(self.rec('3.4', 'در ادبیات اکلوژن')), [])
        self.assertEqual(vp.des_fa_wording(self.rec('3.5', 'نسبت به منابع علمی منتشرشده')), [])

    def test_numeric_version_does_not_crash(self):
        self.assertEqual(vp.des_fa_wording(self.rec(3.5, 'ادبیات')), [])

    def test_only_prose_fields_and_default_version(self):
        src = {'citation_fa': 'تاریخ ادبیات', 'interpretation_fa': 'ادبیات'}
        self.assertEqual(vp.des_fa_wording(src), [])
        self.assertEqual(vp.des_fa_wording(src, default_ver='3.5'),
                         [('interpretation_fa', 'ادبیات', 'منابع علمی')])

    def test_sentences_listed_for_the_claim_check(self):
        got = vp.des_fa_sentences(self.rec('3.5', 'جمله‌ی اول. جمله‌ی دوم؟ جمله‌ی سوم.'))
        self.assertEqual(got, [('sources[0].interpretation_fa', ['جمله‌ی اول.', 'جمله‌ی دوم؟', 'جمله‌ی سوم.'])])



class ExamMandatoryTests(unittest.TestCase):
    """A full-pathway page without an approved exam question publishes with a warning."""

    def rows(self, cid, sweep):
        rep = vp.verify(cid, vp.Report(cid), sweep=sweep)
        return [f for f in rep.failures if f[1] == '4.12-ب exam']

    def test_new_publication_without_questions_only_warns(self):
        # The founder's «بدون سؤال» is final: insight-17 has no question and is a
        # full-pathway step; the row is a warning, never a failure.
        self.assertFalse(self.rows('insight/insight-17', sweep=False))
        rep = vp.verify('insight/insight-17', vp.Report('insight/insight-17'), sweep=False)
        self.assertTrue([r for r in rep.rows if r[0] == 'WARN' and r[1] == '4.12-ب exam'])

    def test_sweep_does_not_fail_older_pages(self):
        self.assertFalse(self.rows('insight/insight-17', sweep=True))

    def test_page_with_questions_passes_the_row(self):
        self.assertFalse(self.rows('plak-sefr/plak1-12', sweep=False))

if __name__ == '__main__':
    unittest.main()


class JournalAbstractTests(unittest.TestCase):
    def ld(self, node):
        import json
        return '<script type="application/ld+json">' + json.dumps({'@context': 'https://schema.org', '@graph': [node]}) + '</script>'

    def test_is_journal_abstract_page(self):
        self.assertTrue(vp.is_journal_abstract_page('sharehub/share-73.html'))
        self.assertFalse(vp.is_journal_abstract_page('sharehub/share-70.html'))
        self.assertFalse(vp.is_journal_abstract_page('insight/insight-1.html'))

    def test_source_doi_from_identifier_or_same_as(self):
        src = {'@type': 'ScholarlyArticle', 'identifier': [{'@type': 'PropertyValue', 'propertyID': 'DOI', 'value': '10.1016/x.1'}]}
        self.assertEqual(vp.paper_source_ld_doi(self.ld({'@type': 'CreativeWork', 'isBasedOn': src})), '10.1016/x.1')
        same = {'@type': 'ScholarlyArticle', 'sameAs': ['https://doi.org/10.1016/y.2']}
        self.assertEqual(vp.paper_source_ld_doi(self.ld({'@type': 'Article', 'isBasedOn': same})), '10.1016/y.2')

    def test_missing_or_doi_less_is_none(self):
        self.assertIsNone(vp.paper_source_ld_doi(self.ld({'@type': 'CreativeWork'})))
        self.assertIsNone(vp.paper_source_ld_doi(self.ld({'@type': 'CreativeWork', 'isBasedOn': {'@type': 'ScholarlyArticle', 'name': 'x'}})))
        self.assertIsNone(vp.paper_source_ld_doi(self.ld({'@type': 'CreativeWork', 'isBasedOn': {'@type': 'Thing', 'sameAs': 'https://doi.org/10.1/z'}})))

    def test_real_paper_pages_carry_it_and_skip_exam(self):
        for n in (72, 73):
            doc = (ROOT / f'sharehub/share-{n}.html').read_text(encoding='utf-8')
            self.assertTrue(vp.paper_source_ld_doi(doc).startswith('10.1016/'))
            rep = vp.verify(f'sharehub/share-{n}', vp.Report('x'))
            self.assertFalse([f for f in rep.failures if f[1] == '16 paper source'])
            self.assertTrue([r for r in rep.rows if r[1] == '16 paper source' and r[0] == 'PASS'])
            self.assertFalse([r for r in rep.rows if r[1] == '4.12-ب exam' and r[0] == 'WARN'])

    def test_has_paper_source_ld_with_or_without_doi(self):
        self.assertTrue(vp.has_paper_source_ld(self.ld({'@type': 'CreativeWork', 'isBasedOn': {'@type': 'ScholarlyArticle'}})))
        self.assertFalse(vp.has_paper_source_ld(self.ld({'@type': 'CreativeWork'})))
        self.assertFalse(vp.has_paper_source_ld(self.ld({'@type': 'CreativeWork', 'isBasedOn': {'@type': 'Thing'}})))

    def _verify_with(self, page, fn):
        """verify() on sharehub/share-73 with its page text replaced by fn(text) (in memory only)."""
        real = vp.read
        def fake(path, *a, **k):
            t = real(path, *a, **k)
            return fn(t) if path == page else t
        vp.read = fake
        try:
            return vp.verify('sharehub/share-73', vp.Report('x'))
        finally:
            vp.read = real

    def test_normal_sharehub_page_with_cloned_isbasedon_fails(self):
        import re as _re
        orig_is = vp.is_journal_abstract_page
        vp.is_journal_abstract_page = lambda p: False
        try:
            rep = self._verify_with('sharehub/share-73.html', lambda t: t)
        finally:
            vp.is_journal_abstract_page = orig_is
        self.assertTrue([r for r in rep.failures if r[1] == '16 paper source' and 'cloned template' in r[2]])

    def test_paper_page_with_stale_doi_fails_and_matching_passes(self):
        rep = self._verify_with('sharehub/share-73.html', lambda t: t)
        self.assertFalse([r for r in rep.failures if r[1] == '16 paper source'])
        stale = self._verify_with('sharehub/share-73.html', lambda t: t.replace('doi.org/10.1016/j.prosdent.2026.11.005"', 'doi.org/10.1016/other.1"'))
        self.assertTrue([r for r in stale.failures if r[1] == '16 paper source'])
