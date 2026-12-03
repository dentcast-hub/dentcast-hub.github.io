"""--merge --base (founder decisions, publish-queue item 59): on a POOLED page an edit
re-judges only the new or edited units; every other unit keeps its stored verdict. A
flagged sentence that was fixed is judged by the source that flagged it alone; any
other edited or new unit by every source."""
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools'))
import des_fidelity_units as units

TAGS = ['S1', 'S2']


def u(i, text):
    return {'id': f'u{i}', 'text': text}


def claim(i, text, verdict, ref=None):
    return {'id': f'u{i}', 'claim_quote': text, 'verdict': verdict,
            'change_kind': 'HEDGE_REMOVED' if verdict == 'ALTERED' else None,
            'source_quote': 'q' if ref else '', 'source_ref': ref, 'note': ''}


BASE_CLAIMS = [claim(1, 'عنوان', 'NOT_A_CLAIM'), claim(2, 'جمله‌ی اول.', 'MATCHES', 'S1'),
               claim(3, 'جمله‌ی دوم.', 'ALTERED', 'S2'), claim(4, 'جمله‌ی سوم.', 'NOT_IN_SOURCE')]
BASE = units.refold({'des_version': '3.7', 'mode': 'FIDELITY', 'scope': 'POOLED', 'text_basis': 'FULL_TEXT',
                     'source_conclusion': ''}, BASE_CLAIMS)
PAGE = [u(1, 'عنوان'), u(2, 'جمله‌ی اول.'), u(3, 'جمله‌ی دوم.'), u(4, 'جمله‌ی سوم.')]


def page(**edits):
    return [u(int(x['id'][1:]), edits.get(x['id'], x['text'])) for x in PAGE]


def part(ids_texts, verdict):
    return {'des_version': '3.7', 'text_basis': 'FULL_TEXT',
            'claims': [{'id': i, 'claim_quote': t, 'verdict': verdict, 'change_kind': None,
                        'source_quote': 'q' if verdict == 'MATCHES' else '', 'note': ''} for i, t in ids_texts]}


class PooledRecheck(unittest.TestCase):
    def test_unchanged_page_rejudges_nothing(self):
        carried, todo, vanished = units.pooled_carry(BASE, PAGE, TAGS)
        self.assertEqual((todo, vanished), ({}, []))
        out = units.pooled_splice(BASE, PAGE, {}, 'FULL_TEXT', TAGS)
        self.assertEqual([c['verdict'] for c in out['claims']], [c['verdict'] for c in BASE_CLAIMS])
        self.assertEqual(out['fidelity_score'], BASE['fidelity_score'])

    def test_a_fixed_flagged_sentence_goes_to_its_own_source_only(self):
        pg = page(u3='جمله‌ی دوم اصلاح‌شده.')
        _, todo, _ = units.pooled_carry(BASE, pg, TAGS)
        self.assertEqual(todo, {'S2': ['u3']})
        out = units.pooled_splice(BASE, pg, {'S2': part([('u3', 'جمله‌ی دوم اصلاح‌شده.')], 'MATCHES')},
                                  'FULL_TEXT', TAGS)
        self.assertEqual([c['verdict'] for c in out['claims']], ['NOT_A_CLAIM', 'MATCHES', 'MATCHES', 'NOT_IN_SOURCE'])
        self.assertEqual(out['claims'][2]['source_ref'], 'S2')
        self.assertEqual(out['claims'][1], BASE_CLAIMS[1])
        self.assertEqual(out['fidelity_score'], 100)
        self.assertEqual(out['recheck'][-1], {'rejudged': {'S2': ['u3']}, 'carried': 3})

    def test_an_edited_sentence_no_source_addressed_goes_to_every_source(self):
        pg = page(u4='جمله‌ی سوم تازه.')
        _, todo, _ = units.pooled_carry(BASE, pg, TAGS)
        self.assertEqual(todo, {'S1': ['u4'], 'S2': ['u4']})
        parts = {'S1': part([('u4', 'جمله‌ی سوم تازه.')], 'MATCHES'),
                 'S2': part([('u4', 'جمله‌ی سوم تازه.')], 'NOT_IN_SOURCE')}
        out = units.pooled_splice(BASE, pg, parts, 'FULL_TEXT', TAGS)
        self.assertEqual(out['claims'][3]['verdict'], 'MATCHES')
        # the sentence the founder kept («ادامه بده») is not judged again
        self.assertEqual(out['claims'][2]['verdict'], 'ALTERED')

    def test_a_new_sentence_goes_to_every_source_and_the_rest_are_rekeyed(self):
        pg = [u(1, 'عنوان'), u(2, 'جمله‌ی تازه.'), u(3, 'جمله‌ی اول.'), u(4, 'جمله‌ی دوم.'), u(5, 'جمله‌ی سوم.')]
        carried, todo, _ = units.pooled_carry(BASE, pg, TAGS)
        self.assertEqual(todo, {'S1': ['u2'], 'S2': ['u2']})
        self.assertEqual(carried['u4']['verdict'], 'ALTERED')

    def test_parts_must_match_the_units_to_judge(self):
        pg = page(u3='جمله‌ی دوم اصلاح‌شده.')
        with self.assertRaises(SystemExit):  # S1 was not owed
            units.pooled_splice(BASE, pg, {'S1': part([('u3', 'x')], 'MATCHES'),
                                           'S2': part([('u3', 'x')], 'MATCHES')}, 'FULL_TEXT', TAGS)
        with self.assertRaises(SystemExit):  # wrong units
            units.pooled_splice(BASE, pg, {'S2': part([('u2', 'x'), ('u3', 'x')], 'MATCHES')}, 'FULL_TEXT', TAGS)


if __name__ == '__main__':
    unittest.main()
