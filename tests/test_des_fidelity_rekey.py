"""--rekey (founder decision): units that only lost their place keep their verdicts;
a new or changed unit is refused, because that one needs a model."""
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools'))
import des_fidelity_units as units


def u(i, text):
    return {'id': f'u{i}', 'text': text}


OLD = [u(1, 'عنوان'), u(2, '۱.'), u(3, 'جمله‌ی اول.'), u(4, 'جمله‌ی دوم.'), u(5, '۲.'), u(6, 'جمله‌ی سوم.')]
NEW = [u(1, 'عنوان'), u(2, 'جمله‌ی اول.'), u(3, 'جمله‌ی دوم.'), u(4, 'جمله‌ی سوم.')]


def claim(i, text, verdict='MATCHES'):
    return {'id': f'u{i}', 'claim_quote': text, 'verdict': verdict, 'change_kind': None,
            'source_quote': 'x', 'source_ref': None, 'note': ''}


class Rekey(unittest.TestCase):
    def test_vanished_units_move_the_rest(self):
        mapping, vanished, problems = units.rekey_units(OLD, NEW)
        self.assertEqual(problems, [])
        self.assertEqual(vanished, ['u2', 'u5'])
        self.assertEqual(mapping, {'u1': 'u1', 'u3': 'u2', 'u4': 'u3', 'u6': 'u4'})

    def test_changed_text_is_refused(self):
        new = [dict(x) for x in NEW]
        new[2]['text'] = 'جمله‌ی دوم، عوض‌شده.'
        _m, _v, problems = units.rekey_units(OLD, new)
        self.assertTrue(problems and 'u3' in problems[0])

    def test_new_unit_is_refused(self):
        _m, _v, problems = units.rekey_units(OLD, NEW + [u(5, 'جمله‌ی تازه.')])
        self.assertTrue(problems)

    def test_slot_keeps_verdicts_under_new_ids(self):
        slot = {'des_version': '3.7', 'claims': [claim(3, 'جمله‌ی اول.'), claim(4, 'جمله‌ی دوم.', 'NOT_IN_SOURCE'),
                                                 claim(6, 'جمله‌ی سوم.')]}
        mapping, vanished, _p = units.rekey_units(OLD, NEW)
        got = units.rekey_slot(slot, mapping, vanished)
        self.assertEqual([(c['id'], c['verdict']) for c in got['claims']],
                         [('u2', 'MATCHES'), ('u3', 'NOT_IN_SOURCE'), ('u4', 'MATCHES')])

    def test_plan_moves_and_keeps_its_receipt(self):
        rec = {'content_id': 'x', 'origin': 'orphan_sweep', 'sweep': [{'found': {}}],
               'plan': {'0': ['u3', 'u4', 'u6']}}
        mapping, vanished, _p = units.rekey_units(OLD, NEW)
        got = units.rekey_plan(rec, mapping, vanished, 'abc123')
        self.assertEqual(got['plan'], {'0': ['u2', 'u3', 'u4']})
        self.assertEqual(got['sweep'], rec['sweep'])
        self.assertEqual(got['rekey'][-1]['vanished'], ['u2', 'u5'])


if __name__ == '__main__':
    unittest.main()
