"""--merge --base (founder decision, publish-queue item 59): on a POOLED page an edit
re-judges only the new or edited units; every other unit keeps its stored verdict."""
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools'))
import des_fidelity_units as units


def u(i, text):
    return {'id': f'u{i}', 'text': text}


def claim(i, text, verdict, ref=None):
    return {'id': f'u{i}', 'claim_quote': text, 'verdict': verdict, 'change_kind': 'HEDGE_REMOVED' if verdict == 'ALTERED' else None,
            'source_quote': 'q' if ref else '', 'source_ref': ref, 'note': ''}


BASE_CLAIMS = [claim(1, 'عنوان', 'NOT_A_CLAIM'), claim(2, 'جمله‌ی اول.', 'MATCHES', 'S1'),
               claim(3, 'جمله‌ی دوم.', 'ALTERED', 'S2'), claim(4, 'جمله‌ی سوم.', 'NOT_IN_SOURCE')]
BASE = units.refold({'des_version': '3.7', 'mode': 'FIDELITY', 'scope': 'POOLED', 'text_basis': 'FULL_TEXT',
                     'source_conclusion': ''}, BASE_CLAIMS)


def part(ids_texts, verdict):
    return {'des_version': '3.7', 'text_basis': 'FULL_TEXT',
            'claims': [{'id': i, 'claim_quote': t, 'verdict': verdict, 'change_kind': None,
                        'source_quote': 'q' if verdict == 'MATCHES' else '', 'note': ''} for i, t in ids_texts]}


class PooledRecheck(unittest.TestCase):
    def test_unchanged_page_rejudges_nothing(self):
        page = [u(1, 'عنوان'), u(2, 'جمله‌ی اول.'), u(3, 'جمله‌ی دوم.'), u(4, 'جمله‌ی سوم.')]
        carried, todo, vanished = units.pooled_carry(BASE, page)
        self.assertEqual((todo, vanished), ([], []))
        out = units.pooled_splice(BASE, page, {}, 'FULL_TEXT')
        self.assertEqual([c['verdict'] for c in out['claims']], [c['verdict'] for c in BASE_CLAIMS])
        self.assertEqual(out['fidelity_score'], BASE['fidelity_score'])

    def test_only_the_edited_unit_is_rejudged(self):
        page = [u(1, 'عنوان'), u(2, 'جمله‌ی اول.'), u(3, 'جمله‌ی دوم اصلاح‌شده.'), u(4, 'جمله‌ی سوم.')]
        carried, todo, _ = units.pooled_carry(BASE, page)
        self.assertEqual(todo, ['u3'])
        parts = {'S1': part([('u3', 'جمله‌ی دوم اصلاح‌شده.')], 'NOT_IN_SOURCE'),
                 'S2': part([('u3', 'جمله‌ی دوم اصلاح‌شده.')], 'MATCHES')}
        out = units.pooled_splice(BASE, page, parts, 'FULL_TEXT')
        self.assertEqual([c['verdict'] for c in out['claims']], ['NOT_A_CLAIM', 'MATCHES', 'MATCHES', 'NOT_IN_SOURCE'])
        self.assertEqual(out['claims'][2]['source_ref'], 'S2')
        self.assertEqual(out['claims'][1], BASE_CLAIMS[1])
        self.assertEqual(out['fidelity_score'], 100)
        self.assertEqual(out['recheck'][-1], {'rejudged': ['u3'], 'carried': 3})

    def test_a_flagged_sentence_left_alone_keeps_its_flag(self):
        # the founder's «ادامه بده» sentence is not judged again when another one is edited
        page = [u(1, 'عنوان'), u(2, 'جمله‌ی اول.'), u(3, 'جمله‌ی دوم.'), u(4, 'جمله‌ی سوم تازه.')]
        _, todo, _ = units.pooled_carry(BASE, page)
        self.assertEqual(todo, ['u4'])
        parts = {'S1': part([('u4', 'جمله‌ی سوم تازه.')], 'MATCHES')}
        out = units.pooled_splice(BASE, page, parts, 'FULL_TEXT')
        self.assertEqual(out['claims'][2]['verdict'], 'ALTERED')

    def test_units_that_moved_are_rekeyed(self):
        page = [u(1, 'عنوان'), u(2, 'جمله‌ی تازه.'), u(3, 'جمله‌ی اول.'), u(4, 'جمله‌ی دوم.'), u(5, 'جمله‌ی سوم.')]
        carried, todo, _ = units.pooled_carry(BASE, page)
        self.assertEqual(todo, ['u2'])
        self.assertEqual(carried['u4']['verdict'], 'ALTERED')

    def test_parts_must_cover_exactly_the_rejudged_units(self):
        page = [u(1, 'عنوان'), u(2, 'جمله‌ی اول.'), u(3, 'جمله‌ی دوم اصلاح‌شده.'), u(4, 'جمله‌ی سوم.')]
        parts = {'S1': part([('u2', 'جمله‌ی اول.'), ('u3', 'جمله‌ی دوم اصلاح‌شده.')], 'MATCHES')}
        with self.assertRaises(SystemExit):
            units.pooled_splice(BASE, page, parts, 'FULL_TEXT')


if __name__ == '__main__':
    unittest.main()
