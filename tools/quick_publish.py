#!/usr/bin/env python3
"""Git side of the emergency minimal publish («انتشار حداقلی» in /admin).

The API publishes straight to the Arvan bucket and records every page in
quick-publish/ledger.json there. This tool brings those pages into git and
keeps the deploys from erasing them first. Owner doc: .dentcast/quick-publish.md

  python3 tools/quick_publish.py status
  python3 tools/quick_publish.py import [--base-url https://dentcast.ir | --from-dir DIR] [--dry-run]
  python3 tools/quick_publish.py guard --bucket-ledger FILE
  python3 tools/quick_publish.py requested
  python3 tools/quick_publish.py complete <id>

import   fetches the bucket ledger, and for every item git does not have (or has
         an older edit of) writes the page, its images and its brain entry —
         appended at the tail, never re-serialising the rest of the file — and
         marks the item `imported` in the repo ledger. It commits nothing.
guard    exits 1 when the bucket ledger holds an item, or a newer edit of one,
         that the repo ledger lacks. deploy-frontend.sh and deploy-arvan.yml run
         it before their `aws s3 sync --delete`.
requested lists, in ledger order, the items the founder sent to the full
         workflow from the panel («بفرست تو ورک‌فلو») that are not completed yet.
         Nothing else goes to the workflow: an item without that flag stays a
         minimal publication.
complete marks an imported item `completed` once the full workflow has closed
         it (tools/verify_publish.py green).
"""
import argparse
import datetime as dt
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LEDGER = 'quick-publish/ledger.json'
BRAIN = 'dentcast-brain.json'
# Only what the API can write: never trust a ledger path to land anywhere else in the repo.
PAGE_RE = re.compile(r'^/(insight/insight|chairside/chairside|metanotes/meta|sharehub/share)-\d+\.html$')
MEDIA_RE = re.compile(r'^quick-publish/media/[a-z0-9-]+\.(webp|png|jpe?g|gif)$')
PULSE_LINES = 7  # the homepage Pulse list always has exactly this many lines
LANDING_FILES = {'insight/index.html', 'chairside/index.html', 'metanotes/index.html', 'sharehub/index.html'}


def check_item(item: dict) -> None:
    if not PAGE_RE.match(item.get('path', '')):
        raise SystemExit(f"✗ {item.get('id')}: unexpected page path {item.get('path')!r} in the ledger — refusing to write it")
    for m in item.get('media', []):
        if not MEDIA_RE.match(m):
            raise SystemExit(f"✗ {item.get('id')}: unexpected image path {m!r} in the ledger — refusing to write it")
    landing = item.get('landing')
    if landing and landing.get('file') not in LANDING_FILES:
        raise SystemExit(f"✗ {item.get('id')}: unexpected landing file {landing.get('file')!r} — refusing to write it")
    paper = item.get('paper')
    if paper is not None:
        # A journal-abstract item (Share Hub only): same checks as validatePaper in plus-api.
        try:
            ok = (item.get('type') == 'sharehub' and isinstance(paper, dict)
                  and re.fullmatch(r'[A-Z][A-Z0-9]{1,15}', paper.get('journal') or '')
                  and re.fullmatch(r'\d{4}-\d{2}-\d{2}', paper.get('date') or '')
                  and dt.date.fromisoformat(paper['date']))
        except (ValueError, TypeError, AttributeError):
            ok = False
        if not ok:
            raise SystemExit(f"✗ {item.get('id')}: unexpected paper field {paper!r} in the ledger — refusing to write it")
        # Its row is the unnumbered paper row, never a numbered review label.
        if landing and landing.get('line') != paper_row_line(landing.get('href', ''), paper['journal'], paper['date'], item.get('title', '')):
            raise SystemExit(f"✗ {item.get('id')}: the landing line of a paper item is not its paper row — refusing to write it")
    pulse = item.get('pulse')
    if pulse:
        ok = (pulse.get('file') == 'index.html' and pulse.get('href') == item['path']
              and re.fullmatch(r'<li>[^<>]*«<a href="' + re.escape(item['path']) + r'">[^<>]*</a>»[^<>]*</li>', pulse.get('line', '')))
        if not ok:
            raise SystemExit(f"✗ {item.get('id')}: unexpected Pulse line in the ledger — refusing to write it")


def read_ledger(path: Path) -> dict:
    if not path.exists():
        return {'version': 1, 'items': []}
    data = json.loads(path.read_text(encoding='utf-8'))
    if not isinstance(data, dict) or not isinstance(data.get('items'), list):
        raise SystemExit(f'✗ {path}: not a quick-publish ledger')
    return data


def write_ledger(path: Path, ledger: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(ledger, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def stale_content(bucket_item: dict, tree: dict) -> bool:
    """git lacks this page, or holds an older edit of it."""
    have = {i['id']: i.get('updated_at') for i in tree['items']}
    return have.get(bucket_item['id'], object()) != bucket_item.get('updated_at')


def missing_from(bucket: dict, tree: dict) -> list:
    """Bucket items git lacks, holds an older edit of, or holds without the founder's latest workflow pick."""
    flags = {i['id']: i.get('workflow_requested_at') for i in tree['items']}
    return [i for i in bucket['items']
            if stale_content(i, tree) or flags.get(i['id']) != i.get('workflow_requested_at')]


def brain_eol(text: str) -> str:
    """The brain's own line ending (CRLF in git); never convert it."""
    return '\r\n' if text.endswith('\r\n') else '\n'


def serialise_entry(entry: dict, eol: str = '\n') -> str:
    return eol.join('  ' + line for line in json.dumps(entry, ensure_ascii=False, indent=2).split('\n'))


def append_entry(text: str, entry: dict) -> str:
    eol = brain_eol(text)
    head = text[:text.rindex(']')].rstrip()
    out = head + (eol if head.endswith('[') else ',' + eol) + serialise_entry(entry, eol) + eol + ']' + eol
    json.loads(out)
    return out


def upsert_entry(text: str, entry: dict):
    """Same rule as upsertBrainEntry in the API: append, or swap the entry the file has
    for that id now. None if that entry is not there verbatim (reformatted by hand)."""
    current = [e for e in json.loads(text) if e.get('id') == entry['id'] and e.get('type') == entry['type']]
    if not current:
        return append_entry(text, entry)
    if current[0] == entry:
        return text
    return replace_entry(text, current[0], entry)


def replace_entry(text: str, before: dict, after: dict):
    eol = brain_eol(text)
    old = serialise_entry(before, eol)
    if text.count(old) != 1:
        return None
    out = text.replace(old, serialise_entry(after, eol))
    json.loads(out)
    return out


NUM_SLOT = '{#}'
# Each section's row label, by file stem: «<label> <Persian digits> — <title>».
ROW_LABELS = {'insight-': 'نکتهٔ کلینیکی', 'chairside-': 'ویزیت', 'meta-': 'ایدهٔ', 'share-': 'مرور منابع'}
FA_DIGITS = str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹')
FA_TO_ASCII = str.maketrans('۰۱۲۳۴۵۶۷۸۹', '0123456789')


# A Share Hub row for one journal paper's abstract summary carries this marker span at the start
# of its anchor text. It is the single source of truth for the row kind: such a row has no
# «مرور منابع N —» number, is never counted by the Share Hub counter, and the page styles it
# (green for 60 days from data-paper-date, then gray). Generic in the journal code.
PAPER_MARK = 'dc-paper-row'
PAPER_RE = re.compile(r'<span class="[^"]*\b' + PAPER_MARK + r'\b[^"]*"')
PAPER_ICON_TITLE = 'خلاصهٔ ابسترکت یک مقالهٔ تازه از ژورنال؛ این مطالب جزو شماره‌گذاری مرور منابع نیستند.'
PAPER_ICON_PATHS = '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6"/><path d="M9 16h4"/>'
FA_GREGORIAN_MONTHS = ('ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر')


def is_paper_line(line: str) -> bool:
    return bool(PAPER_RE.search(line))


def paper_row_line(href: str, journal: str, date: str, title: str) -> str:
    """The Share Hub row of a paper-abstract summary: «<JOURNAL> | <month> <year>: <title>»,
    no number, no credit. Same text as paperRowLine in plus-api/src/services/quick-publish.ts."""
    if not re.fullmatch(r'[A-Za-z][A-Za-z0-9.\-]{1,15}', journal):
        raise ValueError(f'bad journal code {journal!r}')
    d = dt.date.fromisoformat(date)
    when = f'{FA_GREGORIAN_MONTHS[d.month - 1]} {str(d.year).translate(FA_DIGITS)}'
    icon = ('<svg class="dc-svg-icon dc-paper-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" '
            'style="width:1em;height:1em;vertical-align:-.15em;display:inline-block">' + PAPER_ICON_PATHS + '</svg>')
    title = title.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    return (f'<li><a href="{href}"><span class="{PAPER_MARK}" data-journal="{journal}" data-paper-date="{date}" title="{PAPER_ICON_TITLE}">{icon}</span>'
            f'{journal} | {when}: {title}</a></li>')


def numbered_line(text: str, landing: dict) -> str:
    """Same rule as numberedLine in plus-api/src/services/quick-publish.ts: whatever
    label a ledger line carries (the current form, a line stored before every row was
    numbered, or NUM_SLOT), it is rebuilt as «<label> <number> — <title>». A page
    already in the list keeps the number its line has there; a new page gets its own
    number, or on Share Hub the highest number in the list plus one."""
    hm = re.fullmatch(r'(.*?)(\d+)\.html', landing['href'])
    label = ROW_LABELS.get(hm.group(1)) if hm else None
    lm = re.fullmatch(r'(<li><a href="[^"]*">)(.*)(</a></li>)', landing['line'], re.S)
    if hm and label and lm and is_paper_line(landing['line']):
        # A paper-abstract row never carries a number: drop a label a stored line has, before or
        # right after the marker span, and leave the rest as written.
        label_re = re.escape(label) + r'\s*(?:[0-9۰-۹]+|' + re.escape(NUM_SLOT) + r')?\s*[—–:-]\s*'
        body = re.sub(r'^' + label_re, '', lm.group(2), count=1)
        body = re.sub(r'(</span>)' + label_re, r'\1', body, count=1)
        return f'{lm.group(1)}{body}{lm.group(3)}'
    if not (hm and label and lm):
        return landing['line']
    kept = re.search(r'<li><a href="' + re.escape(landing['href']) + r'">(?=<span class="[^"]*\b' + PAPER_MARK + r'\b)[^\n]*?</li>', text)
    if kept:
        # The page is already listed as a paper row: a plain edit line never turns it into a numbered
        # review. The row keeps its marker span and «<JOURNAL> | <month> <year>: » prefix; only the title changes.
        row = re.fullmatch(r'(<li><a href="[^"]*">.*?</span>[^:<]*:\s)(.*)(</a></li>)', kept.group(0), re.S)
        if not row:
            return kept.group(0)
        new_title = re.sub(r'^' + re.escape(label) + r'\s*(?:[0-9۰-۹]+|' + re.escape(NUM_SLOT) + r')?\s*[—–:-]\s*', '', lm.group(2), count=1)
        new_title = new_title.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;') if '<' not in new_title and '&' not in new_title else new_title
        return f'{row.group(1)}{new_title}{row.group(3)}'
    body = re.sub(r'^' + re.escape(label) + r'\s*(?:[0-9۰-۹]+|' + re.escape(NUM_SLOT) + r')?\s*[—–:-]\s*', '', lm.group(2), count=1)
    if hm.group(1) == 'meta-':
        body = re.sub(r'^(?:ایدهٔ|متانوت)[^:<—]*:\s*', '', body, count=1)
    own = re.search(r'<li><a href="' + re.escape(landing['href']) + r'">' + re.escape(label) + r' ([۰-۹]+) — ', text)
    if own:
        num = own.group(1)
    elif hm.group(1) == 'share-':
        nums = [int(m.group(1).translate(FA_TO_ASCII))
                for m in re.finditer(r'<li><a href="[^"]*">' + re.escape(label) + r' ([۰-۹]+) — ', text)]
        num = str(max(nums) + 1 if nums else 1).translate(FA_DIGITS)
    else:
        num = hm.group(2).translate(FA_DIGITS)
    return f'{lm.group(1)}{label} {num} — {body}{lm.group(3)}'


def apply_landing(text: str, landing: dict):
    """Same rule as applyLanding in plus-api/src/services/quick-publish.ts: number the
    line (numbered_line), then replace the page's own line, else place it directly above
    the section's highest-numbered page (every list is newest first, whatever `order` an
    older ledger line carries), keeping that line's indent and ending."""
    landing = dict(landing, line=numbered_line(text, landing))
    own = re.compile(r'<li><a href="' + re.escape(landing['href']) + r'">[^\n]*?</li>')
    if own.search(text):
        return own.sub(lambda _m: landing['line'], text, count=1)
    stem = re.sub(r'\d+\.html$', '', landing['href'])
    best = None
    for m in re.finditer(r'<li><a href="' + re.escape(stem) + r'(\d+)\.html">', text):
        if best is None or int(m.group(1)) > best[0]:
            best = (int(m.group(1)), m.start())
    if best is None:
        return None
    at = best[1]
    start = text.rfind('\n', 0, at) + 1
    nl = text.find('\n', at)
    eol = '\r\n' if nl > 0 and text[nl - 1] == '\r' else '\n'
    indent = re.match(r'[ \t]*', text[start:at]).group(0)
    return text[:start] + indent + landing['line'] + eol + text[start:]


def apply_pulse(text: str, pulse: dict, is_new: bool):
    """Same rule as applyPulse in plus-api/src/services/quick-publish.ts (and modules/11, step 6):
    the new line at the absolute top of the homepage Pulse list, the bottom-most line out so
    seven remain; a page already listed has its line replaced in place; an edit of one that
    rolled off changes nothing. None when index.html has no Pulse list."""
    open_m = re.search(r'<ul class="dc-pulse-list">[ \t]*\r?\n', text)
    if not open_m:
        return None
    start = open_m.end()
    end = text.find('</ul>', start)
    if end < 0:
        return None
    eol = '\r\n' if '\r\n' in open_m.group(0) else '\n'
    lines = re.split(r'\r?\n', text[start:end])
    is_li = lambda l: l.strip().startswith('<li>')
    own = next((i for i, l in enumerate(lines) if is_li(l) and f'href="{pulse["href"]}"' in l), -1)
    first = next((i for i, l in enumerate(lines) if is_li(l)), -1)
    indent = re.match(r'[ \t]*', lines[first]).group(0) if first >= 0 else '          '
    if own >= 0:
        lines[own] = re.match(r'[ \t]*', lines[own]).group(0) + pulse['line']
    elif not is_new:
        return text
    else:
        lines.insert(first if first >= 0 else 0, indent + pulse['line'])
        count = sum(1 for l in lines if is_li(l))
        i = len(lines) - 1
        while i >= 0 and count > PULSE_LINES:
            if is_li(lines[i]):
                del lines[i]
                count -= 1
            i -= 1
    return text[:start] + eol.join(lines) + text[end:]


class Source:
    def __init__(self, base_url=None, from_dir=None):
        self.base_url = base_url.rstrip('/') if base_url else None
        self.from_dir = Path(from_dir) if from_dir else None

    def get(self, rel: str) -> bytes:
        try:
            if self.from_dir:
                return (self.from_dir / rel).read_bytes()
            url = f'{self.base_url}/{rel}?_dc={int(time.time() * 1000)}'
            req = urllib.request.Request(url, headers={'cache-control': 'no-cache', 'user-agent': 'dentcast-quick-publish-import'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except (OSError, urllib.error.URLError) as e:
            raise SystemExit(f'✗ could not read {rel} from the bucket ({e}). If a deploy removed it, open /admin → '
                             '«انتشار حداقلی» and press «بازگرداندن روی سایت» on that item, then import again.')


def cmd_import(args) -> int:
    src = Source(args.base_url, args.from_dir)
    bucket = json.loads(src.get(LEDGER).decode('utf-8'))
    tree_path = ROOT / LEDGER
    tree = read_ledger(tree_path)
    todo = missing_from(bucket, tree)
    if not todo:
        print('✓ nothing to import — git already has every minimal publication')
        return 0
    pages = sum(1 for i in todo if stale_content(i, tree))
    brain_path = ROOT / BRAIN
    with open(brain_path, encoding='utf-8', newline='') as f:  # keep CRLF as CRLF
        brain_text = f.read()
    previous = {i['id']: i for i in tree['items']}
    landing_texts = {}
    files = {}
    for item in todo:
        check_item(item)
        if not stale_content(item, tree):
            # Only the founder's workflow pick changed: carry the flag, touch nothing else.
            for i in tree['items']:
                if i['id'] == item['id']:
                    i['workflow_requested_at'] = item.get('workflow_requested_at')
            print(f"→ {item['id']}  workflow pick: {'sent' if item.get('workflow_requested_at') else 'withdrawn'}")
            continue
        prior = previous.get(item['id'], {})
        if prior.get('state') == 'completed':
            # The full workflow has rewritten this page in git; a later panel edit must not overwrite it.
            raise SystemExit(f"✗ {item['id']} is completed in git but the bucket holds a newer panel edit of it — "
                             'reconcile by hand (the completed page is the one to keep)')
        page = item['path'].lstrip('/')
        if not prior and (ROOT / page).exists():
            # Something else was published at this number while the link was down.
            raise SystemExit(f"✗ {item['id']}: git already has a different page at {item['path']} — two publications took "
                             'the same number during the cut. Reconcile by hand before importing; nothing was written.')
        files[page] = src.get(page)
        for m in item.get('media', []):
            files[m] = src.get(m)
        upserted = upsert_entry(brain_text, item['brain_entry'])
        if upserted is None:
            raise SystemExit(f"✗ {item['id']}: its brain entry in git was reformatted by hand — reconcile by hand")
        brain_text = upserted
        state = 'imported'
        landing = item.get('landing')
        if landing:
            path = ROOT / landing['file']
            current = landing_texts.get(landing['file'])
            if current is None and path.exists():
                with open(path, encoding='utf-8', newline='') as f:
                    current = f.read()
            placed = apply_landing(current, landing) if current is not None else None
            if placed is None:
                print(f"  ! {item['id']}: no list in {landing['file']} to add it to — the full workflow adds the landing link")
            else:
                landing_texts[landing['file']] = placed
        pulse = item.get('pulse')
        if pulse:
            path = ROOT / pulse['file']
            current = landing_texts.get(pulse['file'])
            if current is None and path.exists():
                with open(path, encoding='utf-8', newline='') as f:
                    current = f.read()
            placed = apply_pulse(current, pulse, is_new=not prior) if current is not None else None
            if placed is None:
                print(f"  ! {item['id']}: no Pulse list in {pulse['file']} — the full workflow adds the Pulse line")
            else:
                landing_texts[pulse['file']] = placed
        record = dict(item, state=state, completed_at=prior.get('completed_at'), imported_at=dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds'))
        tree['items'] = [i for i in tree['items'] if i['id'] != item['id']] + [record]
        print(f"→ {item['id']}  {item['path']}  «{item['title']}»" + (f"  +{len(item.get('media', []))} image(s)" if item.get('media') else ''))
    if args.dry_run:
        print('(dry run — nothing written)')
        return 0
    for rel, data in files.items():
        out = ROOT / rel
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(data)
    for rel, text in landing_texts.items():
        with open(ROOT / rel, 'w', encoding='utf-8', newline='') as f:
            f.write(text)
    with open(brain_path, 'w', encoding='utf-8', newline='') as f:
        f.write(brain_text)
    # Bucket order is publication order; keep it.
    order = {i['id']: n for n, i in enumerate(bucket['items'])}
    tree['items'].sort(key=lambda i: order.get(i['id'], len(order)))
    write_ledger(tree_path, tree)
    picks = len(todo) - pages
    print(f'\n✓ {pages} page(s) imported, {picks} workflow pick(s) updated. Next: commit and push. '
          'Only `requested` items go through the full workflow, and only when the founder asks (.dentcast/quick-publish.md).')
    return 0


def cmd_guard(args) -> int:
    path = Path(args.bucket_ledger)
    if not path.exists() or path.stat().st_size == 0:
        print('✓ quick-publish guard: no ledger on the bucket')
        return 0
    bucket = json.loads(path.read_text(encoding='utf-8'))
    if bucket.get('panel_enabled'):
        print('✗ the /admin «انتشار حداقلی» panel is switched ON (internet-cut mode). A sync now could overwrite\n'
              '  what the founder publishes while it runs. Switch it off in /admin first, then deploy.', file=sys.stderr)
        return 1
    tree = read_ledger(Path(args.tree_ledger) if args.tree_ledger else ROOT / LEDGER)
    todo = missing_from(bucket, tree)
    if not todo:
        print('✓ quick-publish guard: git has every page the panel published')
        return 0
    pages = [i for i in todo if stale_content(i, tree)]
    picks = [i for i in todo if i not in pages]
    if pages:
        print('✗ the bucket holds pages published from /admin («انتشار حداقلی») that git does not have (or an older edit of).\n'
              '  Syncing now would delete them from dentcast.ir. Import them first:', file=sys.stderr)
        for i in pages:
            print(f"    {i['id']}  {i['path']}  «{i['title']}»", file=sys.stderr)
    if picks:
        print('✗ the founder changed «بفرست تو ورک‌فلو» on the panel and git does not have that pick yet;\n'
              '  syncing now would overwrite it. Import it first (only the ledger line changes):', file=sys.stderr)
        for i in picks:
            print(f"    {i['id']}  {'sent' if i.get('workflow_requested_at') else 'withdrawn'}  «{i['title']}»", file=sys.stderr)
    print('\n    python3 tools/quick_publish.py import\n', file=sys.stderr)
    return 1


def cmd_complete(args) -> int:
    path = ROOT / LEDGER
    tree = read_ledger(path)
    for i in tree['items']:
        if i['id'] == args.id:
            if i.get('state') != 'imported':
                raise SystemExit(f"✗ {args.id} is «{i.get('state')}», not «imported»")
            i['state'] = 'completed'
            i['completed_at'] = dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds')
            write_ledger(path, tree)
            print(f'✓ {args.id} completed')
            return 0
    raise SystemExit(f'✗ {args.id} is not in {LEDGER}')


def cmd_requested(_args) -> int:
    items = [i for i in read_ledger(ROOT / LEDGER)['items']
             if i.get('workflow_requested_at') and i.get('state') != 'completed']
    if not items:
        print('nothing sent to the workflow from the panel')
    for i in items:
        note = '' if i.get('state') == 'imported' else '  (not in git yet — run import first)'
        print(f"{i['id']:14}  {i['path']}  «{i['title']}»{note}")
    return 0


def cmd_status(_args) -> int:
    items = read_ledger(ROOT / LEDGER)['items']
    if not items:
        print('no minimal publications in git')
    for i in items:
        sent = '  [sent to workflow]' if i.get('workflow_requested_at') and i.get('state') != 'completed' else ''
        print(f"{i.get('state', '?'):9}  {i['id']:14}  {i['path']}  «{i['title']}»{sent}")
    return 0


def main(argv=None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest='cmd', required=True)
    i = sub.add_parser('import')
    g = i.add_mutually_exclusive_group()
    g.add_argument('--base-url', default=os.environ.get('QP_BASE_URL', 'https://dentcast.ir'))
    g.add_argument('--from-dir')
    i.add_argument('--dry-run', action='store_true')
    gd = sub.add_parser('guard')
    gd.add_argument('--bucket-ledger', required=True)
    gd.add_argument('--tree-ledger')
    c = sub.add_parser('complete')
    c.add_argument('id')
    sub.add_parser('status')
    sub.add_parser('requested')
    args = p.parse_args(argv)
    if args.cmd == 'import' and args.from_dir:
        args.base_url = None
    return {'import': cmd_import, 'guard': cmd_guard, 'complete': cmd_complete, 'status': cmd_status,
            'requested': cmd_requested}[args.cmd](args)


if __name__ == '__main__':
    sys.exit(main())
