#!/usr/bin/env python3
"""DES v3.5 FIDELITY — the caller's half: split a page into units and say
which cited source each unit is judged against.

The spec (appendix rules 7 and 10) takes segmentation and attribution out of
the model's hands, because those two were the largest sources of run-to-run
disagreement in the release tests. This tool IS those two rules, so every
agent produces byte-identical input blocks for the same page.

    python3 tools/des_fidelity_units.py sharehub/share-22            # report
    python3 tools/des_fidelity_units.py sharehub/share-22 --json     # machine-readable

    # build the FIDELITY input blocks, one per call, into DIR:
    python3 tools/des_fidelity_units.py sharehub/share-22 \\
        --texts texts.json --build DIR

`texts.json` maps each source's DOI (lower case) — or, for a source with no
DOI (a textbook, a standard), its position tag `S<n>` — to
{"source_text": "...", "text_basis": "ABSTRACT_ONLY" | "FULL_TEXT" | ...} —
the same text the SOURCE call scored, on the same basis (the tool refuses
a mismatch — spec v2.7+ appendix rule 11). Resolving it (cabinet, PubMed, WebFetch,
the founder's own copy of a book) is step 4.13 Part 1's job, not this tool's.

A NOT_APPRAISABLE source (spec v3.1) is judged like any other when its text
was in hand (`text_basis` FULL_TEXT or EXCERPT): the score and the fidelity
are two questions, and the gate is the text, never the score. A
CITATION_ONLY record has no text and gets no call.

Three modes, decided here and nowhere else:
  * ONE scored source          → every unit goes to it (scope SOURCE).
  * several, some named inline → each unit goes to the source(s) it names, or
    to the one named last earlier in its paragraph (scope SOURCE, one call per
    source that received at least one unit).
  * several, none named inline → scope POOLED: one call PER SOURCE (each
    `input-pooled-S<n>.json`, judged as SOURCE), then `--merge DIR` folds the
    answers (`out-S<n>.json`) into the one pooled object by spec F6.

From spec v3.5 (records stamped 3.5 or later; older pages assign exactly as
before) the assignment is completed on the caller's side:
  * declared markers — `.dentcast/des-source-markers.json`
    {content_id: {"S<n>": {"markers": [...], "disambiguators": [...]}}} adds
    the page's own Persian forms («اوکیسون», «کتاب»); a unit reaching several
    sources is narrowed to the ones whose disambiguator (their year, always,
    plus any declared) it also contains (appendix rule 10);
  * a recorded plan — `.dentcast/des-fidelity-plans/<content_id>.json`
    {"content_id", "origin": "founder"|"orphan_sweep", "plan": {"<k>": [ids]},
    "decision": {...}, "sweep": [...]} replaces the computed assignment, here
    and in Phase F (rule 10);
  * `--orphans DIR --texts T` writes the stronger reviewer's block
    (`orphans-input.json`). On a page with two or more sources it runs FIRST,
    before any checker run (founder 1405/08/15): with no `voted-src*.json` in
    DIR every body unit goes to the reviewer, so each sentence's source is
    settled before anything is judged. After a vote (records prepared under
    the earlier order) it lists the units no call judged or every call left
    silent. `--sweep DIR` checks its `orphans.json` and adds found units to the
    plan (rule 12);
  * `--vote --base` accepts a plan that grew (rule 13) and, with `--texts`,
    a source text that grew, when every non-MATCHES unit was re-checked
    (rule 14).

The presentation layer is outside the units (module 03 «Structure, chips and
callout boxes», module 08 Part 2b): an element carrying `data-dc-presentation`
(an added section heading, a bold sub-label, a status chip, a callout-box
label) is removed before the cut, so adding, editing or removing one moves no
unit id, no claim_quote and no verdict. Unmarked headings and labels stay
units. `tools/presentation_diff.py` proves that a later change to a page or a
queue text touched only that layer.

A core audio episode (`episodes/…`) gets DES only, never a FIDELITY call
(founder, 1405/08/04): its page is a caption, a player and labels, not a
write-up of the paper. The tool says so and builds nothing for it.
"""
import argparse
import difflib
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
import verify_publish as vp  # noqa: E402  (article_region, text_of)

HMARK = "\x01"
MARKERS_FILE = ROOT / ".dentcast/des-source-markers.json"
PLANS_DIR = ROOT / ".dentcast/des-fidelity-plans"
FA_DIGITS = str.maketrans("۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩", "01234567890123456789")
# Arabic-script LETTERS (not diacritics, not ZWNJ): a declared Persian marker
# is a whole word when no letter touches it on either side.
FA_LETTER = "\u0621-\u063A\u0641-\u064A\u066E-\u066F\u0671-\u06D3\u06D5\u06EE-\u06EF\u06FA-\u06FC\u06FF"
TERMINATORS = re.compile(r"(?<=[.!?؟۔])\s+")
BLOCK_TAGS = re.compile(r"(?i)</?(p|div|li|ul|ol|br|section|blockquote|tr|td|th|table|figcaption)\b[^>]*>")
INITIALS = re.compile(r"^[A-ZÀ-Ý]{1,4}$")
# Words that open journal titles and name nothing in particular. A journal's
# first word is a marker only when it is NOT one of these — «Cochrane» names one
# review family; «Journal», «Dental» or «BMC» would name half the literature.
JOURNAL_STOP = {
    "journal", "j", "the", "international", "int", "american", "european", "eur",
    "british", "br", "acta", "annals", "archives", "bmc", "clinical", "clin",
    "dental", "dent", "dentistry", "oral", "operative", "materials", "plos",
    "scientific", "frontiers", "applied", "advances", "medicine", "medical", "open",
    # demonyms open national journals and name a country, not a source
    "brazilian", "chinese", "japanese", "korean", "indian", "iranian", "australian",
    "canadian", "german", "italian", "turkish", "saudi", "egyptian", "swiss",
}


NA_TEXT_BASES = ("FULL_TEXT", "EXCERPT")


def scorable(src):
    """A source the FIDELITY call can run against (README step 4.13 Part 2b).
    From spec v3.1 a NOT_APPRAISABLE source is one too, whenever its SOURCE
    call read a text (FULL_TEXT or EXCERPT) — a book with only its reference
    line in hand (CITATION_ONLY, or a pre-3.1 record) has nothing to judge."""
    if src.get("error"):
        return False
    if src.get("content_type") == "NOT_APPRAISABLE":
        # v3.4: a consensus read whole is recorded SECONDARY_REPORT and is a complete text
        if src.get("source_kind") == "consensus" and vp.des_ge(src.get("des_version"), (3, 4)):
            return src.get("text_basis") in NA_TEXT_BASES + ("SECONDARY_REPORT",)
        return vp.des_ge(src.get("des_version"), (3, 1)) and src.get("text_basis") in NA_TEXT_BASES
    return True


def markers_for(src):
    """Latin markers that name this source in prose: the first author's family
    name as cited (and its last word, when that word is distinctive), the DOI,
    and the journal's first word when it is a proper name rather than a generic
    one («مرور Cochrane» names a review by its library, never by Miao)."""
    cit = src.get("citation") or {}
    first = (cit.get("authors") or "").split(",")[0].strip()
    words = first.split()
    while words and INITIALS.match(words[-1]):
        words.pop()
    out = set()
    if words:
        out.add(" ".join(words))
        if len(words[-1]) >= 4:
            out.add(words[-1])
    else:
        # spec v3.1 appendix rule 10: a work with no author (a glossary, a
        # standard) is named in prose by its title, as one whole phrase, minus
        # a leading article and a trailing parenthetical. A work WITH an
        # author keeps the author rule alone, so no earlier assignment moves.
        t = re.sub(r"\s*\([^)]*\)\s*$", "", (cit.get("title") or "").strip().rstrip("."))
        t = re.sub(r"^(?:the|a|an)\s+", "", t, flags=re.I).strip()
        if len(t.split()) >= 2:
            out.add(t)
    if cit.get("doi"):
        out.add(cit["doi"])
    jw = (cit.get("journal") or "").split()
    if jw and jw[0].lower().strip(".:,") not in JOURNAL_STOP and len(jw[0]) >= 5 and jw[0][0].isupper():
        out.add(jw[0].strip(".:,"))
    return {m for m in out if m}


def names(unit_text, marks):
    low = unit_text.lower()
    for m in marks:
        if re.search(r"(?<![A-Za-z])" + re.escape(m.lower()) + r"(?![A-Za-z])", low):
            return True
    return False


def names_v35(unit_text, marks):
    """Spec v3.5 rule 10: a marker matches as a whole word in either script —
    Latin markers keep the Latin boundary, a Persian one must not touch an
    Arabic-script letter, and Persian/Arabic digits read as Latin ones."""
    low = unit_text.lower().translate(FA_DIGITS)
    for m in marks:
        mm = m.lower().translate(FA_DIGITS)
        if re.search(r"[A-Za-z]", mm):
            pat = r"(?<![A-Za-z])" + re.escape(mm) + r"(?![A-Za-z])"
        else:
            pat = r"(?<![" + FA_LETTER + r"])" + re.escape(mm) + r"(?![" + FA_LETTER + r"])"
        if re.search(pat, low):
            return True
    return False


_BRACKET = re.compile(r"\[([0-9۰-۹\s،,\-–]+)\]")


def cited_numbers(text):
    """Every source number a unit cites in brackets, in any position of the
    group: «[1، 2، 4]» → {1, 2, 4}, «[2-4]» → {2, 3, 4}; Persian digits too."""
    out = set()
    for g in _BRACKET.findall(text.translate(FA_DIGITS)):
        for part in re.split(r"[،,]", g):
            r = [int(x) for x in re.findall(r"\d+", part)]
            if len(r) == 2 and re.search(r"[-–]", part) and r[0] <= r[1] <= r[0] + 50:
                out.update(range(r[0], r[1] + 1))
            else:
                out.update(r)
    return out


def declared_numbers(marks):
    """The source number(s) a page declared as a whole bracket marker «[k]»:
    the number then also matches mid-group («[1، 2، 4]») and in a range."""
    return {int(m.translate(FA_DIGITS)[1:-1]) for m in marks
            if re.fullmatch(r"\[[0-9۰-۹]+\]", m)}


def is_v35(sources):
    return any(vp.des_ge((s or {}).get("des_version"), (3, 5)) for s in sources)


def declared_for(content_id):
    """{source index: {"markers": [...], "disambiguators": [...]}} declared for
    this page in .dentcast/des-source-markers.json (keys S<n>, 1-based)."""
    if not content_id or not MARKERS_FILE.exists():
        return {}
    rec = json.loads(MARKERS_FILE.read_text(encoding="utf-8")).get(content_id) or {}
    out = {}
    for tag, v in rec.items():
        if not re.fullmatch(r"S[1-9][0-9]*", tag):
            sys.exit(f"{MARKERS_FILE.name}: {content_id}: bad source tag {tag!r} (want S<n>)")
        out[int(tag[1:]) - 1] = {"markers": list(v.get("markers") or []),
                                 "disambiguators": list(v.get("disambiguators") or [])}
    return out


def plan_path(content_id):
    return PLANS_DIR / f"{content_id}.json"


def recorded_plan(content_id, units, sources):
    """Spec v3.5 rule 10: a recorded plan replaces the computed assignment.
    Refused when an id is not a unit of the page or a key is not a source."""
    p = plan_path(content_id) if content_id else None
    if not p or not p.exists():
        return None
    rec = json.loads(p.read_text(encoding="utf-8"))
    if rec.get("content_id") != content_id:
        sys.exit(f"{p}: content_id {rec.get('content_id')!r} is not {content_id!r}")
    if rec.get("origin") not in ("founder", "orphan_sweep"):
        sys.exit(f"{p}: origin must be founder or orphan_sweep")
    if rec.get("origin") == "orphan_sweep" and not rec.get("sweep"):
        sys.exit(f"{p}: an orphan_sweep plan needs its sweep receipt")
    if rec.get("origin") == "founder" and (rec.get("decision") or {}).get("status") != "confirmed":
        sys.exit(f"{p}: a founder plan needs decision.status = confirmed")
    ids = {u["id"] for u in units}
    plan = {}
    for k, v in (rec.get("plan") or {}).items():
        k = int(k)
        if not (0 <= k < len(sources)) or not scorable(sources[k]):
            sys.exit(f"{p}: source index {k} is not a source with a text")
        bad = [i for i in v if i not in ids]
        if bad:
            sys.exit(f"{p}: {bad} are not units of the page — re-check the plan against the current page")
        order = [u["id"] for u in units]
        plan[k] = sorted(set(v), key=order.index)
    return {k: ids_ for k, ids_ in plan.items() if ids_}


def stop_line(line, sources):
    letters = re.sub(r"^[^\w]+|[^\w]+$", "", line)
    if letters.lower() in ("منابع", "منبع", "references", "reference"):
        return True
    if line.strip() == "نویسنده:":
        return True
    low = line.lower().replace("“", "").replace("”", "").replace('"', "")
    for s in sources:
        cit = s.get("citation") or {}
        doi = (cit.get("doi") or "").lower()
        title = (cit.get("title") or "").lower().rstrip(".")
        if doi and doi in low:
            return True
        if title and len(title) > 12 and title in low and citation_shaped(low, title, cit):
            return True
    return False


def citation_shaped(low, title, cit):
    """A line holding a source's title is the citation block only when it reads
    like a reference: it names a year or the journal, or it is little more than
    the title itself. Prose that names a paper by its title («مقاله مروری
    Pre-prosthetic orthodontics در بحث دیپ‌بایت …») is body text, not the end
    of the article."""
    if re.search(r"(?<!\d)(?:19|20)\d\d(?!\d)", low.translate(FA_DIGITS)):
        return True
    journal = (cit.get("journal") or "").lower().strip()
    if journal and journal in low:
        return True
    return len(low) <= len(title) + 40


def is_audio_episode(content_id):
    """A core podcast episode page: DES only, no FIDELITY (founder, 1405/08/04)."""
    return content_id.startswith("episodes/")


# A full stop that ends no sentence (publish-queue item 24, 2026-11-07): a
# figure caption «تصویر ۱. … منبع: … Fig. 1» was cut into «تصویر ۱.», «… Fig.»
# and «1». The split keeps three things whole, and nothing else changes:
#   * a caption label opening its line — «تصویر ۱.», «شکل 2.», «جدول ۳.»,
#     «Figure 4.», «Table 1.» — stays with the caption sentence after it;
#   * a reference abbreviation followed by its number — «Fig. 1», «Figs. 2»,
#     «Tab. 3», «Eq. 4», «No. 5», «Ref. 6»;
#   * «e.g.», «i.e.», «vs.», which never end a sentence.
CAPTION_LABEL = re.compile(r"^(?:تصویر|شکل|جدول|نمودار|Figure|Fig\.|Table|Chart)\s*[0-9۰-۹٠-٩]+[A-Za-z]?\.$", re.I)
NUM_ABBREV = re.compile(r"(?<![A-Za-z])(?:Figs?|Tab|Eqs?|Nos?|Refs?)\.$", re.I)
NEVER_FINAL = re.compile(r"(?<![A-Za-z])(?:e\.g|i\.e|vs)\.$", re.I)
STARTS_NUM = re.compile(r"^[(\[]?[0-9۰-۹٠-٩]")


def sentences(line):
    """`line` cut at its sentence terminators (TERMINATORS), except where the
    full stop belongs to a caption label or an abbreviation (above)."""
    out = []
    for t in (x.strip() for x in TERMINATORS.split(line)):
        if not t:
            continue
        if out and ((len(out) == 1 and CAPTION_LABEL.match(out[0]))
                    or NEVER_FINAL.search(out[-1])
                    or (NUM_ABBREV.search(out[-1]) and STARTS_NUM.match(t))):
            out[-1] = out[-1] + " " + t
        else:
            out.append(t)
    return out


CMARK = "\x02"
LMARK = "\x03"
# Site chrome inside the article region: the fa/en toggle (`<a class="lang-btn">`,
# «English») sits after the h1 on every ShareHub-style page and becomes a unit of
# its own. A FIDELITY result made on a preview without the toggle (an outside
# client's draft, publish-queue item 33) is the same judgement on the same
# sentences, one id off; `--carry` treats the toggle like an added caption.
LANG_BTN = re.compile(r'(?is)<a\b[^>]*\bclass="[^"]*\blang-btn\b[^"]*"[^>]*>(.*?)</a>')
INTERNAL = ("para", "caption", "chrome")  # unit keys that never reach an input block


STORED = object()  # split_page(): read the page's own record from plus/des-scores.json
_SCORES = {}


def stored_fidelity(content_id):
    """The FIDELITY slot plus/des-scores.json holds for this page (None when
    there is none), read once per file version."""
    p = ROOT / "plus/des-scores.json"
    try:
        key = (str(p), p.stat().st_mtime_ns)
    except OSError:
        return None
    if key not in _SCORES:
        _SCORES.clear()
        _SCORES[key] = json.loads(p.read_text(encoding="utf-8"))
    return (_SCORES[key].get(content_id) or {}).get("fidelity")


def split_page(content_id, sources, legacy=None, fidelity=STORED):
    """The page's units in reading order. A unit cut from a <figcaption>
    carries `caption: True`, and the language toggle's label `chrome: True`
    (internal, like `para`: never in an input block), so a re-check after
    captions or the toggle were added can tell them from body text (`--carry`).
    Neither flag changes a unit's text or id.

    Which cut (`split_for`): a page whose FIDELITY record was judged on the
    cut before `sentences()` keeps that cut, so no stored id moves — for every
    caller (this tool, Phase F, the queue install). `fidelity` is the record to
    fit (default: the page's own in plus/des-scores.json; the queue install
    passes the frozen one); `legacy=True`/`False` forces a cut."""
    if legacy is None:
        return split_for(content_id, sources, stored_fidelity(content_id) if fidelity is STORED else fidelity)
    return split_html((ROOT / f"{content_id}.html").read_text(encoding="utf-8"), sources, legacy)


def split_html(doc, sources, legacy=False):
    """split_page's cut over a page given as text (the retrofit check,
    tools/presentation_diff.py, cuts an old and a new version with it).

    The presentation layer is not page text (module 08 Part 2b): an element
    carrying `data-dc-presentation` — an added section heading, a sub-label, a
    status chip, a callout-box label — is taken out before the cut
    (verify_publish.article_region), so it takes no id and reaches no call. An
    unmarked heading or label is a unit exactly as before. A malformed marker
    is refused rather than guessed at."""
    bad = vp.presentation_problems(doc)
    if bad:
        sys.exit("presentation layer: " + "; ".join(bad) + " — fix the marker (module 03 «Structure, chips and "
                 "callout boxes»); the units are not cut from a page whose marked elements cannot be told apart")
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", doc, re.S)
    reg = vp.article_region(doc)
    reg = re.sub(r"(?is)<h[1-6]\b[^>]*>(.*?)</h[1-6]>",
                 lambda m: "\n" + HMARK + re.sub(r"<[^>]+>", "", m.group(1)).replace("\n", " ") + "\n", reg)
    reg = LANG_BTN.sub(lambda m: "\n" + LMARK + re.sub(r"<[^>]+>", "", m.group(1)).replace("\n", " ") + "\n", reg)
    reg = re.sub(r"(?is)<figcaption\b[^>]*>(.*?)</figcaption>",
                 lambda m: "\n" + CMARK + re.sub(r"<[^>]+>", "", m.group(1)).replace("\n", " ") + "\n", reg)
    reg = BLOCK_TAGS.sub("\n", reg)
    lines = ([HMARK + vp.text_of(h1.group(1))] if h1 else []) + html.unescape(re.sub(r"<[^>]+>", "", reg)).split("\n")
    units, para = [], 0
    for raw in lines:
        is_h = raw.lstrip().startswith(HMARK)
        is_c = raw.lstrip().startswith(CMARK)
        is_l = raw.lstrip().startswith(LMARK)
        line = re.sub(r"[ \t\r]+", " ", raw.replace(HMARK, "").replace(CMARK, "").replace(LMARK, "")).strip()
        if not line:
            continue
        if stop_line(line, sources):
            break
        para += 1
        for t in ([x.strip() for x in TERMINATORS.split(line) if x.strip()] if legacy else sentences(line)):
            u = {"id": f"u{len(units) + 1}", "text": t, "para": para}
            if is_h:
                u["heading"] = True
            if is_c:
                u["caption"] = True
            if is_l:
                u["chrome"] = True
            units.append(u)
    return units


def judged_quotes(fidelity):
    """Every (id, claim_quote) of a stored or frozen FIDELITY slot (array,
    pooled object, or None)."""
    objs = fidelity if isinstance(fidelity, list) else [fidelity]
    return [(c.get("id"), c.get("claim_quote") or "") for f in objs if isinstance(f, dict)
            for c in f.get("claims") or [] if c.get("claim_quote")]


def split_for(content_id, sources, fidelity=None):
    """The units of a page that may already carry a FIDELITY record. A record
    keeps the segmentation it was judged on, as it keeps its source_conclusion:
    today's cut is used only when it fits the stored claims strictly better
    than the cut before `sentences()` did (more claims are units of it by
    text; on a tie, by id and text); otherwise the earlier cut is returned, so
    no published or frozen record shifts an id and a frozen queue record
    installs exactly as it did before this rule (a date line synced on publish
    day matches neither cut and counts for neither). A page with no record (a
    queue draft, a new publish) always gets today's cut."""
    units = split_page(content_id, sources, legacy=False)
    quotes = judged_quotes(fidelity)
    if not quotes:
        return units
    old = split_page(content_id, sources, legacy=True)

    def fit(us):
        texts, pairs = {u["text"] for u in us}, {(u["id"], u["text"]) for u in us}
        return sum(q in texts for _, q in quotes), sum(q in pairs for q in quotes)
    return units if fit(units) > fit(old) else old


def assign(units, sources, content_id=None):
    """Spec F6 + appendix rule 10. Markers come from EVERY cited source (a book
    with no text still takes the units that name it — they are about the book,
    not about the paper beside it); calls go only to the sources with a text.
    v3.2 (founder, 1405/07/20): a page that names SOME of
    its sources used to leave every unit naming none of them in no call at all
    — on sharehub/share-10 that was the whole body, written from the one paper
    the prose never names. Those units now go to the cited source(s) no unit
    names; when that is one source it is an ordinary SOURCE call."""
    v35 = is_v35(sources)
    if v35:
        fixed = recorded_plan(content_id, units, sources)
        if fixed is not None:
            return "SOURCE", fixed
    cited = [i for i, s in enumerate(sources) if not s.get("error")]
    idx = [i for i in cited if scorable(sources[i])]
    if len(cited) == 1:
        return "SOURCE", {idx[0]: [u["id"] for u in units]} if idx else {}
    marks = {i: markers_for(sources[i]) for i in cited}
    if v35:
        decl = declared_for(content_id)
        for i in cited:
            marks[i] |= set(decl.get(i, {}).get("markers", []))
        dis = {}
        for i in cited:
            year = (sources[i].get("citation") or {}).get("year")
            dis[i] = set(decl.get(i, {}).get("disambiguators", [])) | ({str(year)} if year else set())

        nums = {i: declared_numbers(marks[i]) for i in cited}

        def hits(text):
            inline = cited_numbers(text)
            h = [i for i in cited if names_v35(text, marks[i]) or (nums[i] & inline)]
            if len(h) > 1:
                keep = [i for i in h if dis[i] and names_v35(text, dis[i])]
                if keep:
                    h = keep
            return h
        direct = {u["id"]: hits(u["text"]) for u in units}
    else:
        direct = {u["id"]: [i for i in cited if names(u["text"], marks[i])] for u in units}
    if not any(direct.values()):
        return "POOLED", {"pooled": [u["id"] for u in units]}
    out = {i: [] for i in idx}
    carry, cur_para = [], None
    remainder = []
    for u in units:
        if u["para"] != cur_para or u.get("heading"):
            carry, cur_para = [], u["para"]
        hit = direct[u["id"]]
        if hit:
            carry = hit
        if u.get("heading"):
            continue
        if not (hit or carry):
            remainder.append(u["id"])
        for i in (hit or carry):
            if i in out:
                out[i].append(u["id"])
    unnamed = [i for i in idx if not any(i in d for d in direct.values())]
    if remainder and unnamed:
        if len(unnamed) > 1:
            # a pooled part over several unnamed sources is not defined yet: the
            # remainder stays in no call, as before, and the caller is told
            print(f"note: {len(remainder)} units name no source and {len(unnamed)} sources with a text are never "
                  f"named — those units reach no call (spec F6; several unnamed sources are not pooled yet)",
                  file=sys.stderr)
        else:
            out[unnamed[0]].extend(remainder)
    return "SOURCE", {i: ids for i, ids in out.items() if ids}


def last_sentence(text):
    parts = [p.strip() for p in TERMINATORS.split(text.replace("\n", " ")) if p.strip()]
    return parts[-1] if parts else ""


CONCL_HEAD = re.compile(r"(?<![A-Za-z])(?<!In )(?:CONCLUSIONS?|Conclusions?)\b:?\s+(?=[A-Z])")
BACK_MATTER = re.compile(r"(?<![A-Za-z])(?:Abbreviations|Acknowledg(?:e)?ments?|ACKNOWLEDGE?MENTS?|ACKNOWLEDG|Supplementary|"
                         r"Fundings?|FUNDINGS?|CRediT|Declarations?(?: of [Ii]nterests?)?|Data availab(?:ility|le)|DATA AVAILABILITY|Authors?[’'] contributions|Author Contributions|"
                         r"AUTHOR CONTRIBUTIONS|CONFLICT OF INTEREST|Conflicts? of interest|Competing [Ii]nterests|"
                         r"ORCID|REFERENCES|References)\b")


# Page furniture a PDF extraction carries into the text: the publisher's
# download/licence footer («Downloaded from … Wiley Online Library … See the
# Terms and Conditions … Creative Commons License»), copyright lines. A
# sentence holding one of these is never the paper's conclusion.
BOILERPLATE = re.compile(r"(?i)downloaded from\b|wiley online library|terms and conditions|creative commons licen[cs]e|"
                         r"rules of use|oa articles are governed|this is an open access article|all rights reserved|"
                         r"^\s*©|\bcopyright\b")


def last_real_sentence(text):
    """The last sentence of `text` that is not page furniture (BOILERPLATE)."""
    parts = [p.strip() for p in TERMINATORS.split(text.replace("\n", " ")) if p.strip()]
    real = [p for p in parts if not BOILERPLATE.search(p)]
    return real[-1] if real else (parts[-1] if parts else "")


def conclusion_of(text, basis):
    """source_conclusion (spec appendix rule 7). An abstract ends on its
    conclusion; a full text ends on its back matter (ORCID, declarations), so
    under FULL_TEXT it is the last sentence of the paper's last Conclusion(s)
    section, cut at the first back-matter heading after it. A sentence that is
    page furniture (a download or licence footer) is passed over. This only
    shapes NEW input blocks: a stored record keeps the source_conclusion it
    echoed (Phase F never recomputes it), so no existing record moves."""
    if basis == "FULL_TEXT":
        heads = list(CONCL_HEAD.finditer(text))
        if heads:
            body = text[heads[-1].end():]
            m = BACK_MATTER.search(body)
            return last_real_sentence(body[:m.start()] if m else body)
    return last_real_sentence(text)


def _squash(x):
    return re.sub(r"\s+", " ", x).strip()


def source_conclusion_for(t):
    """The echoed conclusion. A caller may pin it with `source_conclusion` in
    texts.json when the paper's layout defeats conclusion_of() (a bulleted
    conclusion, a figure or a vendor list between the section and the back
    matter). The pinned sentence must be a verbatim substring of the source
    text — the tool refuses anything the paper does not say."""
    pin = t.get("source_conclusion")
    if pin:
        if _squash(pin) not in _squash(t["source_text"]):
            sys.exit("texts.json: source_conclusion is not a verbatim substring of source_text")
        return _squash(pin)
    got = conclusion_of(t["source_text"], t["text_basis"])
    if not got.strip():
        # publish-queue item 24 (J Prosthet Dent, Elsevier): a two-column page
        # glued «CONCLUSIONS REFERENCES» into one line, the cut fell on
        # REFERENCES and the block went out with source_conclusion "" — echoed
        # by both checker runs. An empty conclusion is never written silently.
        sys.exit("source_conclusion came out empty (the PDF layout defeated conclusion_of(), e.g. a glued "
                 "«CONCLUSIONS REFERENCES» heading) — pin the paper's own last conclusion sentence as "
                 "\"source_conclusion\" in texts.json (pdf_source_text.py --conclusion \"…\") before the first run")
    return got


BASIS_ORDER = ["FULL_TEXT", "SECONDARY_REPORT", "ABSTRACT_ONLY", "EXCERPT"]


def weakest(bases):
    """Spec F6 / v3.1: the pooled basis is the weakest of the parts' —
    FULL_TEXT < SECONDARY_REPORT < ABSTRACT_ONLY < EXCERPT."""
    known = [b for b in bases if b in BASIS_ORDER]
    return max(known, key=BASIS_ORDER.index) if known else None


def text_key(s, n):
    """texts.json key: the DOI, lower case; a DOI-less source (a book, a
    standard) by its position tag S<n> (1-based, the tag F6 uses)."""
    doi = ((s.get("citation") or {}).get("doi") or "").strip().lower()
    return doi or f"s{n}"


def text_for(s, texts, n):
    """The FIDELITY call reads what the SOURCE call scored (spec v2.7 F0,
    appendix rule 11): a page written from a full text is never judged
    against its abstract. Refuse a text whose basis differs from the record.
    A NOT_APPRAISABLE source is no exception (v3.1): its SOURCE call read the
    chapter or the entry, and this call reads the same."""
    key = text_key(s, n)
    if key not in texts:
        sys.exit(f"no text for {key} in --texts")
    t = texts[key]
    want = s.get("text_basis")
    if want and t.get("text_basis") != want:
        sys.exit(f"{key}: --texts gives {t.get('text_basis')} but the SOURCE record was scored "
                 f"on {want} — pass the same text the SOURCE call scored (spec appendix rule 11)")
    return t


def build(content_id, sources, units, mode, plan, texts, outdir, pooled_ids=None):
    """One input block per CALL. Under POOLED (spec v2.7 F6) that is one
    block PER SOURCE, each judged alone as scope SOURCE and carrying
    `pooled_part` («S2») so the caller can merge the answers afterwards
    (`--merge`) — one model never reads two full papers in one call, which is
    where the v2.7 precision test lost its verdicts. `pooled_ids` ({«S2»: ids})
    narrows a POOLED re-check: each source gets only its own units, and a source
    with none gets no block."""
    outdir = Path(outdir)
    outdir.mkdir(parents=True, exist_ok=True)
    by_id = {u["id"]: u for u in units}
    pub = lambda ids: [{k: v for k, v in by_id[i].items() if k not in INTERNAL} for i in ids]
    url = f"https://dentcast.org/{content_id}.html"
    made = []
    for key, ids in plan.items():
        if key == "pooled":
            for n, s in enumerate(sources, 1):
                if not scorable(s):
                    continue
                part_ids = ids if pooled_ids is None else pooled_ids.get(f"S{n}", [])
                if not part_ids:
                    continue
                t = text_for(s, texts, n)
                blk = {"mode": "FIDELITY", "scope": "SOURCE", "pooled_part": f"S{n}",
                       "source_text": t["source_text"], "text_basis": t["text_basis"], "units": pub(part_ids),
                       "derivative_url": url,
                       "source_conclusion": source_conclusion_for(t)}
                p = outdir / f"input-pooled-S{n}.json"
                p.write_text(json.dumps(blk, ensure_ascii=False, indent=1), encoding="utf-8")
                made.append(str(p))
        else:
            s = sources[key]
            t = text_for(s, texts, key + 1)
            blk = {"mode": "FIDELITY", "scope": "SOURCE", "source_text": t["source_text"],
                   "text_basis": t["text_basis"], "units": pub(ids), "derivative_url": url,
                   "source_conclusion": source_conclusion_for(t)}
            p = outdir / f"input-src{key}.json"
            p.write_text(json.dumps(blk, ensure_ascii=False, indent=1), encoding="utf-8")
            made.append(str(p))
    return made


SILENT = ("NOT_IN_SOURCE", "NOT_ASSESSABLE")
EXCLUDED = ("NOT_A_CLAIM", "AUTHOR_VIEW")


def compose_fa(claims, counts, assessable, level, version, pooled):
    """fact_fa / interpretation_fa composed from a tally the caller built
    (POOLED merge, majority vote) — never by a model that saw only one run."""
    fa = lambda n: str(n).translate(str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹"))
    src_fa = "منابع" if pooled else "منبع"
    lvl_fa = {"HIGH": "بالا", "MEDIUM": "متوسط", "LOW": "پایین", "INSUFFICIENT_CLAIMS": "ادعای کافی ندارد"}[level]
    if vp.des_ge(version, (2, 8)):
        # v2.8 F4: the score is over the claims the sources ADDRESS; a sentence
        # they are silent about is counted, never called a fault (F5 fact_fa)
        fact = (f"از {fa(assessable)} ادعایی که {src_fa} به آن پرداخته‌اند، {fa(counts['matches'])} مورد مطابق است، "
                f"{fa(counts['altered'])} مورد تغییر یافته و {fa(counts['reversed'])} مورد برعکس؛ سطح انطباق {lvl_fa}"
                + (f"؛ {fa(counts['not_in_source'])} جمله‌ی دیگر در {src_fa} نیامده است." if counts['not_in_source'] else "."))
    else:
        fact = (f"از {fa(assessable)} ادعای قابل‌بررسی، {fa(counts['matches'])} مورد با {src_fa} مطابق است، "
                f"{fa(counts['altered'])} مورد تغییر یافته و {fa(counts['reversed'])} مورد برعکس؛ سطح انطباق {lvl_fa}.")
    flagged = [c for c in claims if c["verdict"] in ("ALTERED", "REVERSED")]
    if not flagged:
        interp = ("هر ادعای قابل‌بررسی با دست‌کم یکی از منابع مطابق است." if pooled
                  else "هر ادعای قابل‌بررسی با منبع مطابق است.")
    else:
        kinds = {"HEDGE_REMOVED": "قاطع‌تر از منبع", "HEDGE_ADDED": "محتاط‌تر از منبع", "MAGNITUDE_CHANGED": "اندازه متفاوت",
                 "POPULATION_OR_CONDITION_CHANGED": "دامنه گسترده‌تر از منبع", "GROUP_OR_COMPARATOR_CHANGED": "گروه مقایسه متفاوت"}
        items = [f"«{c['claim_quote'][:50]}…» ({'برعکس' if c['verdict'] == 'REVERSED' else kinds.get(c['change_kind'], 'تغییریافته')})"
                 for c in flagged[:6]]
        interp = "موارد تغییریافته یا برعکس: " + "؛ ".join(items) + ("." if len(flagged) <= 6 else f"؛ و {fa(len(flagged) - 6)} مورد دیگر.")
    return fact, interp


def pool_pick(rows, complete):
    """One unit's pooled verdict from its per-source rows [(«S2», claim), …] (F6)."""
    cid = rows[0][1]["id"]
    base = {"id": cid, "claim_quote": rows[0][1]["claim_quote"]}
    for want in ("MATCHES", "ALTERED", "REVERSED"):
        hit = [(tag, c) for tag, c in rows if c["verdict"] == want]
        if hit:
            tag, c = hit[0]
            pick = {**base, "verdict": want, "change_kind": c.get("change_kind") if want == "ALTERED" else None,
                    "source_quote": c.get("source_quote", ""), "source_ref": tag}
            others = [f"{t2}: {c2['verdict']}" for t2, c2 in rows if t2 != tag and c2["verdict"] not in SILENT]
            note = (c.get("note") or "").strip()
            if others:
                note = (note + "; " if note else "") + "other sources: " + ", ".join(others)
            if note:
                pick["note"] = note
            return pick
    if all(c["verdict"] in EXCLUDED for _, c in rows):
        v = rows[0][1]["verdict"]
        return {**base, "verdict": v, "change_kind": None, "source_quote": "", "source_ref": None,
                "note": rows[0][1].get("note") or v.lower()}
    v = "NOT_IN_SOURCE" if complete else "NOT_ASSESSABLE"
    return {**base, "verdict": v, "change_kind": None, "source_quote": "", "source_ref": None,
            "note": "no source addresses it: " + ", ".join(f"{t2}: {c2['verdict']}" for t2, c2 in rows)}


def pooled_complete(basis, version):
    # v3.3: a SECONDARY_REPORT read whole is a complete text for this question
    # (silence → NOT_IN_SOURCE, not provisional); below 3.3 it was abstract-like.
    return basis == "FULL_TEXT" or (basis == "SECONDARY_REPORT" and vp.des_ge(version or "2.8", (3, 3)))


def merge_pooled(parts, basis):
    """Spec v2.7 F6: fold the per-source answers of a POOLED page into the one
    pooled object, deterministically. Per unit: MATCHES when any source states
    it; else ALTERED when any does (the earliest source's kind and quote);
    else REVERSED when any does; else silence (by the pooled basis); and
    NOT_A_CLAIM / AUTHOR_VIEW only when EVERY source said so (attribution does
    not depend on the source, so one call attributing the unit wins — F1's
    default). `parts` is {"S1": output, "S2": output, …}."""
    tags = sorted(parts, key=lambda s: int(s[1:]))
    n_units = len(parts[tags[0]]["claims"])
    complete = pooled_complete(basis, parts[tags[0]].get("des_version", "2.8"))
    claims = []
    for i in range(n_units):
        rows = [(tag, parts[tag]["claims"][i]) for tag in tags]
        cid = rows[0][1]["id"]
        assert all(c["id"] == cid for _, c in rows), f"part outputs disagree on unit order at {cid}"
        claims.append(pool_pick(rows, complete))
    vs = [c["verdict"] for c in claims]
    counts = {"matches": vs.count("MATCHES"), "altered": vs.count("ALTERED"), "reversed": vs.count("REVERSED"),
              "not_in_source": vs.count("NOT_IN_SOURCE"), "not_assessable": vs.count("NOT_ASSESSABLE"),
              "author_view": vs.count("AUTHOR_VIEW"), "not_a_claim": vs.count("NOT_A_CLAIM")}
    version = parts[tags[0]].get("des_version", "2.8")
    assessable, score, level = vp.des_fidelity_recompute(counts, version)
    fact, interp = compose_fa(claims, counts, assessable, level, version, pooled=True)
    concl = "\n".join(f"[{tag}] {parts[tag].get('source_conclusion', '')}" for tag in tags)
    return {"des_version": version, "mode": "FIDELITY", "scope": "POOLED",
            "text_basis": basis, "claims": claims, "counts": counts, "assessable": assessable,
            "fidelity_score": score, "level": level, "provisional": not complete,
            "source_conclusion": concl, "fact_fa": fact, "interpretation_fa": interp}


def pooled_carry(base, units, tags):
    """Founder decisions on a POOLED page whose text changed: «وقتی همه قبلاً
    تایید شدن برای اصلاح همون تک جمله فقط با منابع سنجیده می‌شه» and «وقتی
    اصلاحش می‌کنیم … با همون منبع تطابق پیدا کرده و ایراد رفع شده یا نه». Every unit
    whose exact text is still on the page keeps its stored verdict (re-keyed by
    text, as --rekey does). An edited sentence that a source had flagged
    (ALTERED/REVERSED) is judged by that source alone: under F6 its match there is
    what settles it. Any other edited or new unit is judged by every source in
    `tags`. Returns ({new id: carried claim}, {«S2»: ids to judge}, vanished old ids)."""
    old = [{"id": c["id"], "text": c["claim_quote"]} for c in base["claims"]]
    mapping, vanished, _problems = rekey_units(old, units)
    carried = {mapping[c["id"]]: {**c, "id": mapping[c["id"]]} for c in base["claims"] if c["id"] in mapping}
    flagged_by = {}
    sm = difflib.SequenceMatcher(None, [u["text"] for u in old], [u["text"] for u in units], autojunk=False)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "replace" and i2 - i1 == j2 - j1:
            for d in range(i2 - i1):
                c = base["claims"][i1 + d]
                if c["verdict"] in FLAGGED and c.get("source_ref") in tags:
                    flagged_by[units[j1 + d]["id"]] = c["source_ref"]
    todo = {tag: [] for tag in tags}
    for u in units:
        if u["id"] in carried:
            continue
        for tag in ([flagged_by[u["id"]]] if u["id"] in flagged_by else tags):
            todo[tag].append(u["id"])
    return carried, {k: v for k, v in todo.items() if v}, vanished


def pooled_splice(base, units, parts, basis, tags):
    """The stored POOLED object with the re-judged units put in: carried units keep
    their verdicts; each re-judged unit takes F6's verdict over the parts that
    judged it (outputs of the blocks --merge --base built). Counts, score, level
    and the Persian lines are recomputed. Never a verdict by hand."""
    carried, todo, _vanished = pooled_carry(base, units, tags)
    if set(parts) != set(todo):
        sys.exit(f"--merge --base: the units to re-check need out-{sorted(todo)}.json, found {sorted(parts)}")
    for tag, ids in todo.items():
        got = [c["id"] for c in parts[tag].get("claims", [])]
        if got != ids:
            sys.exit(f"--merge --base: out-{tag}.json judges {got}, the units for {tag} are {ids}")
    complete = pooled_complete(basis, base.get("des_version"))
    by_unit = {}
    for tag in sorted(parts, key=lambda s: int(s[1:])):
        for c in parts[tag]["claims"]:
            by_unit.setdefault(c["id"], []).append((tag, c))
    claims = [carried.get(u["id"]) or pool_pick(by_unit[u["id"]], complete) for u in units]
    out = refold(base, claims)
    fact, interp = compose_fa(claims, out["counts"], out["assessable"], out["level"],
                              base.get("des_version"), pooled=True)
    out["fact_fa"], out["interpretation_fa"] = fact, interp
    if parts:
        out["text_basis"] = weakest([base.get("text_basis"), basis])
    out["recheck"] = list(base.get("recheck") or []) + [{"rejudged": todo, "carried": len(carried)}]
    return out


FLAGGED = ("ALTERED", "REVERSED")


def founder_report(fidelity):
    """Every sentence that keeps the page below a full match (founder, 2026-11-27,
    after sharehub/share-62): the reference addresses it and the page says it
    differently — ALTERED (firmer, broader, another number…) or REVERSED. A sentence
    one reference confirms is a match; one no reference addresses is not reported.
    Each one waits for the founder's answer (message M3b): the C.6 close refuses until it
    is recorded as a fidelity_founder_decision_v1 decision. Returns [(id, quote, why)]."""
    if isinstance(fidelity, dict) and "claims" not in fidelity:
        fidelity = list(fidelity.values())  # {"src<k>": object}
    objs = fidelity if isinstance(fidelity, list) else [fidelity]
    out = []
    for f in objs:
        if not isinstance(f, dict):
            continue
        for c in f.get("claims") or []:
            v = c.get("verdict")
            if v == "REVERSED":
                why = "منبع برعکسش را می‌گوید"
            elif v == "ALTERED":
                why = f"با منبع فرق دارد ({c.get('change_kind')})"
            else:
                continue
            out.append((c.get("id"), c.get("claim_quote") or "", why))
    return out


def print_founder_report(fidelity):
    rows = founder_report(fidelity)
    print(f"FOUNDER REPORT — message M3b, the publication waits for his answer ({len(rows)} sentence(s)):", file=sys.stderr)
    for uid, quote, why in rows:
        print(f"  {uid}: «{quote}» — {why}", file=sys.stderr)


def vote_source(runs, adjudicated=None, reviewed=None, overruled=None):
    """Majority vote over repeated SOURCE-scope runs of ONE source (workflow
    step 4.13 Part 2c). runs[0] and runs[1] are the two FULL runs; runs[2]
    is the tie-break run over the units the two disagreed on. Per unit:
      * two votes that agree → that answer;
      * two votes that differ → `tiebreak` until the third run covers it;
      * three votes → the (verdict, change_kind) pair at least two share,
        quote/note from the earliest run in it; none shared → `unresolved`
        until `adjudicated[uid]` supplies the claim fields;
      * one vote (a re-check base that judged a unit once) → that answer.
    Every unit whose final verdict is ALTERED/REVERSED needs a stronger-model review
    in `reviewed[uid]` = {"agree": bool, "reason": str}; without one it is
    `unreviewed` and blocks. `agree: true` keeps the flagged verdict (Part 3b
    asks the founder). `agree: false` settles the unit as MATCHES (founder,
    1405/08/15: a lighter majority cannot outrank the reviewer that exists
    to catch its shared misreading): `change_kind` null, `source_quote` and
    `source_ref` kept, and `note` keeps the majority's verdict, kind and note
    beside the reviewer's reason. Counts, score, level and the Persian lines
    are recomputed from the settled claims. When `overruled` is a list, the
    ids so settled are appended to it (reported to the founder as
    information, never asked). Returns (object, tiebreak, unresolved, unreviewed)."""
    adjudicated, reviewed = adjudicated or {}, reviewed or {}
    base = runs[0]
    by_run = [{c["id"]: c for c in r["claims"]} for r in runs]
    claims, tiebreak, unresolved, unreviewed = [], [], [], []
    for c0 in base["claims"]:
        uid = c0["id"]
        votes = [(i, br[uid]) for i, br in enumerate(by_run) if uid in br]
        keys = [(c["verdict"], c.get("change_kind")) for _, c in votes]
        if uid in adjudicated:
            pick = {**c0, **adjudicated[uid]}
        elif len(votes) == 1:
            pick = c0
        elif len(votes) == 2 and keys[0] != keys[1]:
            tiebreak.append(uid)
            pick = c0
        else:
            top = max(set(keys), key=lambda k: (keys.count(k), -keys.index(k)))
            if keys.count(top) * 2 <= len(keys):
                unresolved.append(uid)
                pick = c0
            else:
                pick = votes[keys.index(top)][1]
        assert pick["claim_quote"] == c0["claim_quote"], f"runs disagree on the text of {uid}"
        if pick["verdict"] in FLAGGED and uid not in tiebreak + unresolved:
            r = reviewed.get(uid)
            if r is None:
                unreviewed.append(uid)
            elif not r.get("agree"):
                was = pick["verdict"] + (f"/{pick['change_kind']}" if pick.get("change_kind") else "")
                prior = (pick.get("note") or "").strip()
                pick = {**pick, "verdict": "MATCHES", "change_kind": None,
                        "note": f"Checker majority: {was}" + (f" — {prior}" if prior else "")
                                + "; overruled by the stronger review: " + (r.get("reason") or "").strip()}
                if overruled is not None:
                    overruled.append(uid)
        claims.append(pick)
    vs = [c["verdict"] for c in claims]
    counts = {"matches": vs.count("MATCHES"), "altered": vs.count("ALTERED"), "reversed": vs.count("REVERSED"),
              "not_in_source": vs.count("NOT_IN_SOURCE"), "not_assessable": vs.count("NOT_ASSESSABLE"),
              "author_view": vs.count("AUTHOR_VIEW"), "not_a_claim": vs.count("NOT_A_CLAIM")}
    version = base.get("des_version")
    assessable, score, level = vp.des_fidelity_recompute(counts, version)
    fact, interp = compose_fa(claims, counts, assessable, level, version, pooled=False)
    out = {**base, "claims": claims, "counts": counts, "assessable": assessable,
           "fidelity_score": score, "level": level, "fact_fa": fact, "interpretation_fa": interp}
    return out, tiebreak, unresolved, unreviewed


VERDICTS = ("MATCHES", "ALTERED", "REVERSED", "NOT_IN_SOURCE", "NOT_ASSESSABLE", "AUTHOR_VIEW", "NOT_A_CLAIM")

JUDGE_INSTRUCTION = """You are the JUDGE of a DentCast FIDELITY result (module 08 Part 2c, founder 2026-11-11). This is not a fresh scoring call: one sweeper run, in a separate context, has already judged every unit by the FIDELITY track below. You read its answers against the source and decide, unit by unit, whether each one stands.

The user turn is one JSON block: source_text, text_basis, source_conclusion, and units — each with its id, its text, whether it is a heading or a figure caption, and the sweeper's answer (verdict, change_kind, source_quote, note). Read the whole source_text (F2-v's duty of search applies under FULL_TEXT), each unit with its neighbours, and the sentences the sweeper quoted.

Answer EVERY unit, in order, by the FIDELITY track's own rules (F1-F3), never by resemblance:
- {"agree": true} when the sweeper's verdict and change_kind are right. A reason is optional.
- {"agree": false, "reason": "...", "verdict": "...", "change_kind": ..., "source_quote": "...", "note": "..."} when they are not: give the verdict and change_kind you would give (the F5 vocabulary, change_kind null unless ALTERED), the one source sentence that decides it copied verbatim from source_text ("" only for NOT_IN_SOURCE, NOT_ASSESSABLE, AUTHOR_VIEW, NOT_A_CLAIM), and why the sweeper's answer is wrong.

Disagree in BOTH directions: a sentence the sweeper called MATCHES that is firmer, broader, reversed or otherwise altered against the source is the error nobody else will see, and a sentence it flagged that is in fact faithful is a fault charged to the author. When unsure, decide from the text and say in reason what made it close; the founder is shown every unit you disagree on.

Output a single raw JSON object and nothing else:
{"u1": {"agree": true}, "u2": {"agree": false, "reason": "…", "verdict": "ALTERED", "change_kind": "HEDGE_REMOVED", "source_quote": "…", "note": "…"}, …}
"""


def fidelity_track(knowledge=ROOT / ".dentcast/des-v3.7-knowledge.md"):
    """The spec's FIDELITY track, verbatim: from «## FIDELITY track» to the end of the knowledge file."""
    text = Path(knowledge).read_text(encoding="utf-8")
    a = text.find("## FIDELITY track")
    if a < 0:
        sys.exit(f"{knowledge}: cannot find «## FIDELITY track»")
    return text[a:].rstrip() + "\n"


def judge_build(d, plan):
    """Part 2c step 2: the judge's system prompt and one input block per source, from
    DIR/input-src<k>.json (the sweeper's own block) and DIR/out-src<k>-1.json (its answers)."""
    d = Path(d)
    system = JUDGE_INSTRUCTION + "\n---\n\n" + fidelity_track()
    (d / "judge-system.md").write_text(system, encoding="utf-8")
    made = []
    for k in sorted(plan, key=str):
        if k == "pooled":
            sys.exit("--judge is per source (scope SOURCE); a POOLED page runs one call per part and --merge")
        ip, op = d / f"input-src{k}.json", d / f"out-src{k}-1.json"
        if not ip.exists() or not op.exists():
            sys.exit(f"--judge needs {ip.name} (--build) and {op.name} (the sweeper's run) in {d}")
        blk = json.loads(ip.read_text(encoding="utf-8"))
        ans = {c["id"]: c for c in json.loads(op.read_text(encoding="utf-8")).get("claims", [])}
        missing = [x["id"] for x in blk["units"] if x["id"] not in ans]
        if missing:
            sys.exit(f"src{k}: the sweeper's run does not answer {missing[:8]} — rerun it on the whole block")
        units_j = [{**x, "sweeper": {f: ans[x["id"]].get(f) for f in ("verdict", "change_kind", "source_quote", "note")}}
                   for x in blk["units"]]
        out = {"mode": "FIDELITY_JUDGE", "source_text": blk["source_text"], "text_basis": blk["text_basis"],
               "source_conclusion": blk.get("source_conclusion"), "units": units_j}
        p = d / f"judge-input-src{k}.json"
        p.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
        made.append(str(p))
    import hashlib  # noqa: PLC0415
    print(json.dumps({"status": "built", "system_prompt": str(d / "judge-system.md"),
                      "system_prompt_sha256": hashlib.sha256(system.encode("utf-8")).hexdigest(), "blocks": made,
                      "run": "cd \"$(mktemp -d)\" && claude -p --system-prompt-file <DIR>/judge-system.md --tools \"\" "
                             "--model <strong model> < <DIR>/judge-input-src<k>.json > <DIR>/judge-src<k>.json"},
                     ensure_ascii=False, indent=1))


def judge_source(run, judged, fresh, overruled=None, doubtful=None):
    """Part 2c (founder 2026-11-11): one sweeper run, one judge, the judge's word final.
    `run` is the sweeper's object (on a re-check, the base with the fresh answers laid
    over it); `fresh` the ids the sweeper judged in this directory, each of which needs a
    judge entry in `judged[uid]`. `agree: true` keeps the sweeper's answer. `agree:
    false` on a flagged unit with no verdict, or with MATCHES, settles it as MATCHES
    (the earlier reviewer rule: source_quote kept, both reasons in note); otherwise the
    judge's verdict, change_kind, source_quote and note replace the sweeper's, the
    sweeper's answer kept in note. Every disagreement is appended to `doubtful` (shown
    to the founder as information; the verdict stays the model's), the flagged→MATCHES
    ones also to `overruled`. Returns (object, unjudged, invalid)."""
    claims, unjudged, invalid = [], [], []
    for c in run["claims"]:
        uid = c["id"]
        pick = c
        if uid in fresh:
            j = judged.get(uid)
            if not isinstance(j, dict) or "agree" not in j:
                unjudged.append(uid)
            elif not j["agree"]:
                was = c["verdict"] + (f"/{c['change_kind']}" if c.get("change_kind") else "")
                prior = (c.get("note") or "").strip()
                reason = (j.get("reason") or "").strip()
                v = j.get("verdict")
                if c["verdict"] in FLAGGED and v in (None, "MATCHES"):
                    pick = {**c, "verdict": "MATCHES", "change_kind": None,
                            "note": f"Sweeper: {was}" + (f" — {prior}" if prior else "")
                                    + "; overruled by the judge: " + reason}
                    if overruled is not None:
                        overruled.append(uid)
                elif v not in VERDICTS or (v == "ALTERED") != bool(j.get("change_kind")):
                    invalid.append(uid)
                else:
                    note = (j.get("note") or "").strip()
                    pick = {**c, "verdict": v, "change_kind": j.get("change_kind") if v == "ALTERED" else None,
                            "source_quote": j.get("source_quote") or "",
                            "note": (note + "; " if note else "") + f"judge over sweeper {was}"
                                    + (f" ({prior})" if prior else "") + (f": {reason}" if reason else "")}
                if doubtful is not None and uid not in invalid:
                    doubtful.append(uid)
        claims.append(pick)
    return refold(run, claims), unjudged, invalid


def caption_carry(base_claims, page_units):
    """Founder ruling 2026-11-07 (publish queue item 24, approval 4): «وقتی فقط
    کپشن اضافه شده فقط کپشن باید چک بشه، بقیه همه تأییدشده». Align the base's
    claims with today's units of the same source by their exact text (the
    claim_quote is the unit, byte for byte) and return (mapping old id → new
    id, the new caption ids, problems). Only inserted <figcaption> units are
    new — and the language toggle's label (`chrome`), which a result made on a
    preview without it lacks (publish-queue item 33); any base claim that is
    gone, changed, split or joined, and any new unit that is neither, is a problem — then nothing is carried and the
    full step runs again."""
    old_t = [c.get("claim_quote") for c in base_claims]
    new_t = [u["text"] for u in page_units]
    mapping, new, problems, chrome = {}, [], [], []
    sm = difflib.SequenceMatcher(None, old_t, new_t, autojunk=False)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for d in range(i2 - i1):
                mapping[base_claims[i1 + d]["id"]] = page_units[j1 + d]["id"]
            continue
        for i in range(i1, i2):
            problems.append(f"{base_claims[i]['id']} «{(old_t[i] or '')[:60]}» is no longer a unit of the page")
        for u in page_units[j1:j2]:
            if u.get("caption") and tag == "insert":
                new.append(u["id"])
            elif u.get("chrome") and tag == "insert":
                chrome.append(u)
            else:
                problems.append(f"{u['id']} «{u['text'][:60]}» is new and is not a figure caption "
                                "(nor the language toggle)")
    return mapping, new, problems, chrome


def chrome_claim(u):
    """The language toggle's label is site chrome, not a sentence of the article: its
    verdict is NOT_A_CLAIM by definition (every stored record says so), so --carry
    writes it without a model call (founder 2026-11-09, publish-queue item 33)."""
    return {"id": u["id"], "claim_quote": u["text"], "verdict": "NOT_A_CLAIM", "change_kind": None,
            "source_quote": "", "source_ref": None, "note": "language toggle label (site chrome)"}


def refold(base, claims):
    """base with these claims and its counts, score, level and Persian lines recomputed."""
    vs = [c["verdict"] for c in claims]
    counts = {"matches": vs.count("MATCHES"), "altered": vs.count("ALTERED"), "reversed": vs.count("REVERSED"),
              "not_in_source": vs.count("NOT_IN_SOURCE"), "not_assessable": vs.count("NOT_ASSESSABLE"),
              "author_view": vs.count("AUTHOR_VIEW"), "not_a_claim": vs.count("NOT_A_CLAIM")}
    version = base.get("des_version")
    assessable, score, level = vp.des_fidelity_recompute(counts, version)
    fact, interp = compose_fa(claims, counts, assessable, level, version, pooled=False)
    return {**base, "claims": claims, "counts": counts, "assessable": assessable,
            "fidelity_score": score, "level": level, "fact_fa": fact, "interpretation_fa": interp}


def carry_base(base, page_units, k):
    """The base re-keyed to today's ids when captions were added (caption_carry);
    returns (base, new caption ids). Refuses with the reason otherwise."""
    mapping, new, problems, chrome = caption_carry(base["claims"], page_units)
    if problems:
        sys.exit(f"src{k}: only figure captions (and the language toggle) may be added between the base and the page — "
                 + "; ".join(problems[:6]) + (f"; and {len(problems) - 6} more" if len(problems) > 6 else "")
                 + " — run the full step again")
    claims = [{**c, "id": mapping[c["id"]]} for c in base["claims"]]
    if chrome:
        order = {u["id"]: n for n, u in enumerate(page_units)}
        claims = sorted(claims + [chrome_claim(u) for u in chrome], key=lambda c: order[c["id"]])
        return refold(base, claims), new
    return {**base, "claims": claims}, new


def carried_base(content_id, base, page_units, k):
    """--vote --base after figure captions were added to the page: the base
    re-keyed to today's ids and the caption ids that need runs; (base, [])
    when the ids did not move or no caption is new (the ordinary re-check
    rules then apply, unchanged)."""
    if [c["id"] for c in base["claims"]] == [u["id"] for u in page_units]:
        return base, []
    _m, new, _p, chrome = caption_carry(base["claims"], page_units)
    if not new and not chrome:
        return base, []
    if content_id and plan_path(content_id).exists():
        sys.exit(f"src{k}: {plan_path(content_id).relative_to(ROOT)} names the old page's unit ids — captions added "
                 "to a page with a recorded plan need the full step")
    return carry_base(base, page_units, k)


def rekey_units(old_units, new_units):
    """Founder decision: «وقتی ۷ واحد جابجا میشه نیازی
    نیست کلشو دوباره اجرا کنی، یه جمع و تفریق ساده است». Units that only lost
    their place — an author's number marked into the presentation layer, a
    sentence the founder deleted — are matched old → new by their exact text, in
    order. Returns (mapping old id → new id, vanished old ids, problems). A unit
    that is new or whose text changed is a problem: it needs a model (Part 3b
    --only for an edited sentence, the full step for anything else), so nothing
    is re-keyed when there is one."""
    old_t = [u["text"] for u in old_units]
    new_t = [u["text"] for u in new_units]
    mapping, vanished, problems = {}, [], []
    sm = difflib.SequenceMatcher(None, old_t, new_t, autojunk=False)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for d in range(i2 - i1):
                mapping[old_units[i1 + d]["id"]] = new_units[j1 + d]["id"]
        elif tag == "delete":
            vanished += [u["id"] for u in old_units[i1:i2]]
        else:
            for u in new_units[j1:j2]:
                problems.append(f"{u['id']} «{u['text'][:60]}» is new or changed on the page")
    return mapping, vanished, problems


def rekey_slot(slot, mapping, vanished):
    """One stored FIDELITY object re-keyed: every claim on a unit still on the page
    keeps its verdict under its new id; a claim on a vanished unit drops out and
    counts, score, level and the Persian lines are recomputed (refold)."""
    if not isinstance(slot, dict) or "claims" not in slot:
        return slot
    gone = set(vanished)
    claims = []
    for c in slot["claims"]:
        if c["id"] in gone:
            continue
        if c["id"] not in mapping:
            sys.exit(f"--rekey: claim {c['id']} is neither on the page nor among the vanished units")
        claims.append({**c, "id": mapping[c["id"]]})
    if len(claims) == len(slot["claims"]):
        return {**slot, "claims": claims}
    return refold(slot, claims)


def rekey_plan(rec, mapping, vanished, old_ref):
    """The recorded plan with its ids moved the same way; vanished ids dropped, the
    origin and its receipt kept, the re-key itself recorded beside them."""
    gone = set(vanished)
    plan = {k: [mapping[i] for i in ids if i not in gone] for k, ids in (rec.get("plan") or {}).items()}
    missing = [i for ids in (rec.get("plan") or {}).values() for i in ids if i not in gone and i not in mapping]
    if missing:
        sys.exit(f"--rekey: plan ids {missing[:8]} are not units of the old page")
    log = list(rec.get("rekey") or []) + [{"from_ref": old_ref, "moved": sum(o != n for o, n in mapping.items()),
                                           "vanished": vanished}]
    return {**rec, "plan": plan, "rekey": log}


def rekey_main(content_id, rec, sources, old_ref, texts_path):
    """--rekey OLD_REF: move the stored FIDELITY record (and the recorded plan) onto
    today's unit ids when units only vanished — no model call. The re-keyed
    result is written only after accept() passes it on this page; otherwise the
    plan file is put back and nothing changes."""
    import subprocess  # noqa: PLC0415
    from dentcast_text_io import read_raw, write_raw, json_replace_value  # noqa: PLC0415
    fid = rec.get("fidelity")
    if not fid:
        sys.exit(f"--rekey: {content_id} has no stored FIDELITY record to move")
    got = subprocess.run(["git", "show", f"{old_ref}:{content_id}.html"], cwd=ROOT, capture_output=True, text=True)
    if got.returncode:
        sys.exit(f"--rekey: cannot read {content_id}.html at {old_ref}: {got.stderr.strip()[:200]}")
    old_doc = got.stdout
    pairs = set(judged_quotes(fid))
    cut = None
    for legacy in (False, True):
        ou = split_html(old_doc, sources, legacy)
        if pairs <= {(u["id"], u["text"]) for u in ou}:
            cut = legacy
            break
    if cut is None:
        sys.exit(f"--rekey: the stored record was not judged on {content_id}.html at {old_ref} — "
                 "give the revision the record was made on")
    nu = split_html((ROOT / f"{content_id}.html").read_text(encoding="utf-8"), sources, cut)
    mapping, vanished, problems = rekey_units(ou, nu)
    if problems:
        sys.exit("--rekey moves units that only lost their place; " + "; ".join(problems[:6])
                 + (f"; and {len(problems) - 6} more" if len(problems) > 6 else "")
                 + " — re-key first without the text change, then re-check the edited sentences "
                   "(--build --only, --vote --base), or run the full step")
    if not vanished and all(o == n for o, n in mapping.items()):
        print(json.dumps({"rekey": "nothing moved", "units": len(nu)}, ensure_ascii=False))
        return
    new_fid = ([rekey_slot(s, mapping, vanished) for s in fid] if isinstance(fid, list)
               else rekey_slot(fid, mapping, vanished))
    pp = plan_path(content_id)
    old_plan = pp.read_bytes() if pp.exists() else None
    if old_plan is not None:
        rec_p = json.loads(old_plan.decode("utf-8"))
        pp.write_text(json.dumps(rekey_plan(rec_p, mapping, vanished, old_ref), ensure_ascii=False, indent=1) + "\n",
                      encoding="utf-8")
    try:
        mode, plan = assign(nu, sources, content_id)
        texts = {k.lower(): v for k, v in json.loads(Path(texts_path).read_text(encoding="utf-8")).items()}
        rep = accept(content_id, sources, nu, mode, plan, new_fid, texts)
    except SystemExit:
        if old_plan is not None:
            pp.write_bytes(old_plan)
        raise
    print(rep.render())
    if rep.failures:
        if old_plan is not None:
            pp.write_bytes(old_plan)
        sys.exit(f"--rekey NOT WRITTEN — {len(rep.failures)} mechanical check(s) failed on the re-keyed result; "
                 "run the full step")
    sp = ROOT / "plus/des-scores.json"
    t = read_raw(sp)
    write_raw(sp, json_replace_value(t, [content_id, "fidelity"], new_fid))
    print(json.dumps({"rekey": "written", "from_ref": old_ref, "units": len(nu),
                      "moved": sum(o != n for o, n in mapping.items()), "vanished": vanished,
                      "plan": str(pp.relative_to(ROOT)) if old_plan is not None else None},
                     ensure_ascii=False, indent=1))


def rebase(base, runs, page_units, k):
    """Part 3b re-check: the last full voted object stands for every unit the
    founder did not edit, and the new runs cover the edited ones only. Refuse
    unless the page's units for this source are still the base's units, same
    ids in the same order, each with the same text — except the units the new
    runs judged, whose text must be the page's current text. An edit that
    split or joined a sentence shifts ids, and then only a full run is honest."""
    rechecked = {c["id"] for r in runs for c in r["claims"]}
    base_ids = [c["id"] for c in base["claims"]]
    page_ids = [u["id"] for u in page_units]
    if base_ids != page_ids:
        # spec v3.5 rule 13: a plan may GROW (orphan sweep, founder plan) when
        # every added unit was re-checked; ids still never shift or vanish.
        added = [i for i in page_ids if i not in base_ids]
        if not added or [i for i in page_ids if i in base_ids] != base_ids or set(added) - rechecked:
            sys.exit(f"src{k}: the page's units are no longer the base's (ids shifted) — run the full step again")
        first = {c["id"]: c for c in runs[0]["claims"]} if runs else {}
        by_base = {c["id"]: c for c in base["claims"]}
        base = {**base, "claims": [by_base.get(i) or first[i] for i in page_ids]}
    stale = [u["id"] for u, c in zip(page_units, base["claims"])
             if u["text"] != c["claim_quote"] and u["id"] not in rechecked]
    if stale:
        sys.exit(f"src{k}: {stale} changed on the page but were not re-checked")
    for r in runs:
        for c in r["claims"]:
            cur = next(u["text"] for u in page_units if u["id"] == c["id"])
            if c["claim_quote"] != cur:
                sys.exit(f"src{k}: re-check of {c['id']} judged old text")
    if not runs:
        return [base]
    first = {c["id"]: c for c in runs[0]["claims"]}
    run0 = {**base, "claims": [first.get(c["id"], c) for c in base["claims"]]}
    return [run0] + runs[1:]


SILENT_ONLY = ("NOT_IN_SOURCE", "NOT_ASSESSABLE")


def orphan_units(units, plan, voted):
    """Spec v3.5 rule 12: body units no call judged, or that every call
    judging them left silent. Headings and NOT_A_CLAIM/AUTHOR_VIEW are not
    orphans — the first are labels, the others are excluded by design.
    Before any vote (`voted` empty: the sweep-first order of a multi-source
    page) that is every body unit, the plan's own included: the reviewer
    settles every sentence's source once, then the page is measured once."""
    seen = {}
    for k, v in voted.items():
        for c in v["claims"]:
            seen.setdefault(c["id"], []).append(c["verdict"])
    out = []
    for u in units:
        if u.get("heading"):
            continue
        vs = seen.get(u["id"], [])
        if any(v in EXCLUDED for v in vs):
            continue
        if not vs or all(v in SILENT_ONLY for v in vs):
            out.append(u)
    return out


NUMBERED_CITE = re.compile(r"\[\s*[0-9۰-۹]+(?:\s*[-–،,]\s*[0-9۰-۹]+)*\s*\]")


def numbered_page(units):
    """Founder 2026-12-05 (module 08 Part 2c): a page that cites with numbers
    («[3]», «[1، 4]», «[2-5]») marks every sentence it takes from a source, so a
    body sentence with no number is the author's own view and is not swept.
    Fail-safe: a page with no numbered citation at all keeps the sweep."""
    return any(NUMBERED_CITE.search(u["text"]) for u in units if not u.get("heading"))


def unswept(content_id, units, sources, mode, plan):
    """Module 08 Part 2c (founder 2026-11-09): the body sentences of a multi-source
    v3.5+ page that the assignment gives to no source — no source named, none carried
    from the paragraph. They would reach no call, so the orphan sweep is owed before
    they are measured. Empty when the sweep is not needed: one source, POOLED (every
    unit goes to every source), a recorded plan (sweep or founder), records older than
    v3.5, and units that name a cited source with no text (they are about that source)."""
    if mode != "SOURCE" or not is_v35(sources) or sum(1 for s in sources if scorable(s)) < 2:
        return []
    if plan_path(content_id).exists():
        return []
    if numbered_page(units):
        # founder 2026-12-05: the author numbers every sentence taken from a source,
        # so a body sentence with no number is the author's own view — no sweep
        return []
    taken = {i for ids in plan.values() for i in ids}
    decl = declared_for(content_id)
    textless = [markers_for(s) | set(decl.get(k, {}).get("markers", []))
                for k, s in enumerate(sources) if not s.get("error") and not scorable(s)]
    return [u["id"] for u in units
            if not u.get("heading") and u["id"] not in taken and re.search(r"\w", u["text"])
            and not any(names_v35(u["text"], m) for m in textless)]


def refuse_unswept(content_id, units, sources, mode, plan):
    left = unswept(content_id, units, sources, mode, plan)
    if left:
        sys.exit(f"{len(left)} body sentence(s) reach no source on this multi-source page: {left} — the orphan "
                 f"sweep is owed first (module 08 Part 2c): --orphans DIR --texts T → the stronger reviewer's "
                 f"orphans.json → --sweep DIR, then build again")


PACKET_KIND = "dentcast-des-fidelity-packet"


def is_packet(obj):
    return isinstance(obj, dict) and obj.get("kind") == PACKET_KIND


def fidelity_from(path, sources):
    """A finished FIDELITY result as stored in plus/des-scores.json: a list parallel
    to sources (None where no call ran) or a POOLED object. PATH is a JSON file
    (any shape accept() takes) or a directory holding voted-src<k>.json / pooled.json."""
    p = Path(path)
    if p.is_dir():
        if (p / "pooled.json").exists():
            return json.loads((p / "pooled.json").read_text(encoding="utf-8"))
        out = [None] * len(sources)
        for f in p.glob("voted-src*.json"):
            out[int(f.stem[len("voted-src"):])] = json.loads(f.read_text(encoding="utf-8"))
        return out
    obj = json.loads(p.read_text(encoding="utf-8"))
    if isinstance(obj, dict) and "fidelity" in obj and "sources" in obj:
        return obj["fidelity"]
    if isinstance(obj, dict) and obj.get("mode") == "FIDELITY":
        if obj.get("scope") == "POOLED":
            return obj
        idx = [k for k, s in enumerate(sources) if scorable(s)]
        if len(idx) != 1:
            sys.exit("one FIDELITY object for a page with several sources: give a list or a directory")
        out = [None] * len(sources)
        out[idx[0]] = obj
        return out
    if isinstance(obj, dict):
        out = [None] * len(sources)
        for k, v in obj.items():
            out[int(str(k).removeprefix("src"))] = v
        return out
    return obj


def des_quote_rows(rep, sources, texts):
    """Part 3(1) and 3(7) on the packet's DES records: every evidence_quote is in the
    text the packet carries, and the rating rule holds. Arithmetic, band and schema are
    Phase F's (verify_publish.py), which runs on the installed record as always."""
    import des_record_guard as guard  # noqa: PLC0415
    for n, s in enumerate(sources, 1):
        tag = f"src{n - 1}"
        if s.get("error") or s.get("text_basis") == "CITATION_ONLY":
            continue
        t = texts.get(text_key(s, n))
        if not t:
            rep.fail("accept", f"{tag}: the packet carries no source text for {text_key(s, n)}")
            continue
        hay = vp.des_norm(t["source_text"])
        research = [(s.get("s_design") or {}).get("evidence_quote")] + \
            [d.get("evidence_quote") for d in ((s.get("q_method") or {}).get("domains") or [])] + \
            [x.get("evidence_quote") for x in (s.get("penalties") or [])]
        bad = [q for q in research if q and vp.des_norm(q) not in hay]
        rep.check(not bad, "accept", f"{tag} every DES evidence_quote is verbatim in the source text",
                  f"{tag} has {len(bad)} evidence_quote(s) not in the source text, e.g. {bad[0][:60]!r}" if bad else "",
                  "Part 3(1) — python3 tools/des_repair.py repairs the quotes; never a rerun, never by hand")
        com = [c for c in (s.get("commentary_checklist") or []) if c.get("evidence_quote")]
        off = [c for c in com if vp.des_norm(c["evidence_quote"]) not in hay and not c.get("note")]
        rep.check(not off, "accept", f"{tag} commentary quotes are in the text (or carry their section note)",
                  f"{tag} has {len(off)} commentary quote(s) in neither the text nor a noted section page",
                  "Part 3(1)")
        for f in guard.rating_findings(s):
            if f["code"] in guard.BLOCKING:
                rep.fail("accept", f"{tag} {f['code']}: {f['detail']}", "Part 3(7)")
            else:
                rep.warn("accept", f"{tag} {f['code']}: {f['detail']}", "reported, not a rerun («Scored once» rule 2)")


def accept(content_id, sources, units, mode, plan, packet, texts):
    """Module 08 «Acceptance is mechanical» (founder 2026-11-09): the one test a
    Fidelity result from any agent or client must pass. It checks only what can
    be checked — the units are this page's, in the tool's ids; every claim_quote
    is its unit's text; every source_quote is verbatim in the source text; the
    verdicts, kinds, counts, score and level follow the spec (Phase F's own
    des_check_fidelity). It never asks how the result was produced: no model
    ids, no run receipts, no preflight. Returns a verify_publish Report."""
    rep = vp.Report(content_id)
    by_id = {u["id"]: u for u in units}
    if isinstance(packet, dict) and packet.get("mode") == "FIDELITY":
        if mode != "POOLED" and len(plan) != 1:
            rep.fail("accept", f"one FIDELITY object for a page the tool splits into {len(plan)} calls",
                     "give {src<k>: object} or a list parallel to sources")
            return rep
        packet = {"pooled": packet} if mode == "POOLED" else {k: packet for k in plan}
    if isinstance(packet, list):
        packet = {k: f for k, f in enumerate(packet) if f is not None}
    if isinstance(packet, dict):
        packet = {(k if k == "pooled" else int(str(k).removeprefix("src"))): v for k, v in packet.items()}
    else:
        rep.fail("accept", "the packet is not a FIDELITY object, a list parallel to sources, or {src<k>: object}")
        return rep
    rep.check(set(packet) == set(plan), "accept", f"one result per call the tool owes ({sorted(plan, key=str)})",
              f"the packet holds {sorted(packet, key=str)} but the tool owes {sorted(plan, key=str)}",
              "a result for every owed call, nothing else (Part 2b)")
    for k in sorted(set(packet) & set(plan), key=str):
        f, ids = packet[k], plan[k]
        tag = "fidPOOLED" if k == "pooled" else f"fid{k}"
        got = [c.get("id") for c in (f.get("claims") or [])]
        rep.check(got == ids, "accept", f"{tag} judges exactly the tool's units ({len(ids)})",
                  f"{tag} ids differ from the tool's: missing {[i for i in ids if i not in got][:8]}, "
                  f"extra {[i for i in got if i not in ids][:8]}",
                  "units come only from des_fidelity_units.py on the final page text")
        drift = [c.get("id") for c in f.get("claims") or []
                 if c.get("id") in by_id and c.get("claim_quote") != by_id[c["id"]]["text"]]
        rep.check(not drift, "accept", f"{tag} every claim_quote is its unit's text, byte for byte",
                  f"{tag} claim_quote differs from the page on {drift[:8]} — judged on another text",
                  "re-check only those units (Part 3b, --build --only, --vote --base)")
        if k == "pooled":
            ts = [text_for(s, texts, n) for n, s in enumerate(sources, 1) if scorable(s)]
            basis = weakest([t["text_basis"] for t in ts])
            hay = " ".join(vp.des_norm(t["source_text"]) for t in ts)
            scope = "POOLED"
        else:
            t = text_for(sources[k], texts, k + 1)
            basis, hay, scope = sources[k].get("text_basis"), vp.des_norm(t["source_text"]), "SOURCE"
        page_hay = vp.des_norm(" ".join(by_id[i]["text"] for i in ids if i in by_id))
        vp.des_check_fidelity(rep, tag, f, scope, basis, page_hay, hay)
    return rep


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("content_id")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--texts")
    ap.add_argument("--build")
    ap.add_argument("--merge", metavar="DIR", help="fold DIR/out-S<n>.json (one per source) into DIR/pooled.json")
    ap.add_argument("--only", metavar="IDS", help="with --build: keep only these units (comma list), for the "
                    "confirming runs of step 4.13 Part 2c")
    ap.add_argument("--base", metavar="OLD_DIR", help="with --vote: re-check only. OLD_DIR holds the voted-src<k>.json "
                    "of the last full run; DIR holds runs over the EDITED units alone (Part 3b). Every other unit "
                    "must still be on the page with the same id and text, or the tool refuses. With --merge (POOLED page): FILE is the stored POOLED "
                    "object (fidelity.json); every unit whose exact text is still on the page keeps its verdict, only new or edited units "
                    "are judged (DIR without out-S<n>.json: list them, and with --texts build their blocks into DIR)")
    ap.add_argument("--carry", metavar="OLD_DIR", help="figure captions were added to the page after the full run "
                    "whose voted-src<k>.json is in OLD_DIR (founder 2026-11-07): map every old unit to its new id by "
                    "its text, list the caption units to judge now (with --texts/--build DIR: build blocks of those "
                    "only); refuses when any text other than a caption moved")
    ap.add_argument("--rekey", metavar="OLD_REF", help="founder decision: units only vanished between the git "
                    "revision OLD_REF (the page the stored record was judged on) and the page now — a number marked "
                    "into the presentation layer, a sentence the founder deleted. Move the stored FIDELITY record and "
                    "the recorded plan to today's ids by exact text, drop the vanished units, recompute; write only if "
                    "--accept passes (needs --texts). Refuses when any unit is new or changed")
    ap.add_argument("--vote", metavar="DIR", help="majority-vote DIR/out-src<k>-<run>.json (runs 1-2 full, run 3 the "
                    "units they disagree on) into DIR/voted-src<k>.json; DIR/review.json holds the stronger-model "
                    "review of every flagged unit; DIR/adjudicate.json "
                    "{\"src<k>\": {uid: claim fields}} settles a unit with no majority")
    ap.add_argument("--judge", metavar="DIR", help="module 08 Part 2c step 2: after the sweeper's run "
                    "(DIR/out-src<k>-1.json over DIR/input-src<k>.json) write DIR/judge-system.md and "
                    "DIR/judge-input-src<k>.json for the judge, whose answer is DIR/judge-src<k>.json")
    ap.add_argument("--orphans", metavar="DIR", help="spec v3.5 rule 12: after --vote DIR, list the units no call judged "
                    "or every call left silent and write DIR/orphans-input.json (needs --texts) for the stronger reviewer")
    ap.add_argument("--sweep", metavar="DIR", help="spec v3.5 rule 12: verify DIR/orphans.json and add each found unit "
                    "to that source in the recorded plan; prints the units to re-check and the ones found nowhere")
    ap.add_argument("--accept", metavar="FILE", help="module 08 «Acceptance is mechanical»: check a finished "
                    "FIDELITY result (one object, a list parallel to sources, or {src<k>: object}; a voted-src<k>.json "
                    "or a des-scores fidelity slot) against this page and --texts; exit 0 = accepted. Asks nothing "
                    "about how it was produced")
    ap.add_argument("--pack", metavar="OUT", help="write ONE handoff file (DES + FIDELITY + the source texts they "
                    "were judged on) for another agent or client; needs --texts, takes --fidelity, refuses unless the "
                    "packet passes --accept. OUT goes outside the repository or under .dentcast/relay/ (the founder's relay "
                    "folder, committed by founder's rule); any other path in the repository is refused")
    ap.add_argument("--fidelity", metavar="FILE_OR_DIR", help="with --pack: the finished FIDELITY result (a file, or "
                    "the vote directory with voted-src<k>.json / pooled.json); default: the stored record's")
    ap.add_argument("--des", metavar="FILE", help="with --pack: the DES record {scored_at, sources} when it is not "
                    "(yet) in plus/des-scores.json")
    ap.add_argument("--install", action="store_true", help="with --accept PACKET: once accepted, write its DES and "
                    "FIDELITY into plus/des-scores.json under content_id (Part 4); then run Phase F as always")
    a = ap.parse_args()
    sp = ROOT / "plus/des-scores.json"
    store = json.loads(sp.read_text(encoding="utf-8")) if sp.exists() else {}
    rec = store.get(a.content_id)
    packet = None
    if a.accept:
        packet = json.loads(Path(a.accept).read_text(encoding="utf-8"))
        if is_packet(packet):
            if packet.get("content_id") != a.content_id:
                sys.exit(f"the packet is for {packet.get('content_id')!r}, not {a.content_id!r}")
            rec = {**packet["des"], "fidelity": packet["fidelity"]}
        else:
            packet = None
    if a.pack and a.des:
        rec = json.loads(Path(a.des).read_text(encoding="utf-8"))
        # des_repair.py writes one SOURCE object (or the agent keeps a list): same record
        if isinstance(rec, list):
            rec = {"sources": rec}
        elif isinstance(rec, dict) and "sources" not in rec:
            rec = {"sources": [rec]}
    if not rec:
        sys.exit(f"no DES record for {a.content_id}")
    if is_audio_episode(a.content_id):
        print(f"{a.content_id}: audio episode — DES only, no FIDELITY call (founder, 1405/08/04)")
        if a.build or a.vote or a.merge:
            sys.exit("refusing to build or vote FIDELITY for an audio episode")
        return
    sources = rec["sources"]
    if a.rekey:
        if not a.texts:
            sys.exit("--rekey needs --texts: the re-keyed result is accepted on this page before it is written")
        rekey_main(a.content_id, rec, sources, a.rekey, a.texts)
        return
    units = split_page(a.content_id, sources)  # keeps the cut its stored record was judged on
    mode, plan = assign(units, sources, a.content_id)
    if a.pack or a.accept:
        refuse_unswept(a.content_id, units, sources, mode, plan)
    if a.pack:
        if not a.texts:
            sys.exit("--pack needs --texts (the packet carries the text every quote is checked against)")
        out = Path(a.pack).resolve()
        if out.is_dir():
            sys.exit("--pack OUT is a file path (e.g. <dir>/packet.json), not a directory")
        relay = (ROOT / ".dentcast" / "relay").resolve()
        if ROOT.resolve() in out.parents and relay not in out.parents:
            sys.exit("--pack OUT inside the repository must be under .dentcast/relay/ (the founder's relay folder)")
        texts = {k.lower(): v for k, v in json.loads(Path(a.texts).read_text(encoding="utf-8")).items()}
        fid = fidelity_from(a.fidelity, sources) if a.fidelity else rec.get("fidelity")
        if fid is None:
            sys.exit("no FIDELITY result: give --fidelity (the vote directory or file)")
        want = {text_key(s, n) for n, s in enumerate(sources, 1)
                if not s.get("error") and s.get("text_basis") != "CITATION_ONLY"}
        packet = {"kind": PACKET_KIND, "version": 1, "content_id": a.content_id,
                  "des": {"scored_at": rec.get("scored_at"), "sources": sources}, "fidelity": fid,
                  "texts": {k: v for k, v in texts.items() if k in want}}
        if a.accept is None:
            a.accept = "(packet)"
    if a.accept:
        texts = packet.get("texts") if packet else None
        if a.texts:
            texts = {k.lower(): v for k, v in json.loads(Path(a.texts).read_text(encoding="utf-8")).items()}
        if texts is None:
            sys.exit("--accept needs --texts (or a packet, which carries them)")
        if packet:
            fid = packet["fidelity"]
        else:
            fid = json.loads(Path(a.accept).read_text(encoding="utf-8"))
            if isinstance(fid, dict) and "fidelity" in fid and "sources" in fid:
                fid = fid["fidelity"]          # a whole des-scores record
        rep = accept(a.content_id, sources, units, mode, plan, fid, texts)
        if packet:
            des_quote_rows(rep, sources, texts)
        print(rep.render())
        if rep.failures:
            sys.exit(f"NOT ACCEPTED — {len(rep.failures)} mechanical check(s) failed (rows above); "
                     "nothing else is a reason to refuse")
        if a.pack:
            out.write_text(json.dumps(packet, ensure_ascii=False, indent=1), encoding="utf-8")
            print(f"PACKED {out} — hand this one file over; the receiver runs: python3 tools/des_fidelity_units.py "
                  f"{a.content_id} --accept <file> --install")
            return
        print("ACCEPTED — the result is this page's and checks out mechanically; no receipt, model id or "
              "re-run is owed (module 08, «Acceptance is mechanical»)")
        print_founder_report(fid)
        if a.install:
            if not packet:
                sys.exit("--install takes a packet (--pack's file)")
            import datetime  # noqa: PLC0415
            had = store.get(a.content_id)
            new_rec = {**packet["des"], "fidelity": packet["fidelity"]}
            new_rec["scored_at"] = (new_rec.get("scored_at") or (had or {}).get("scored_at")
                                    or datetime.date.today().isoformat())
            if had == new_rec:
                print("plus/des-scores.json already holds exactly this record — nothing to write")
                return
            import queue_install_des as qi  # noqa: PLC0415  (the queue's byte-preserving writer)
            path = ROOT / "plus/des-scores.json"
            if had and had.get("sources") == new_rec["sources"] and not any(had.get("fidelity") or []):
                import dentcast_text_io as tio  # noqa: PLC0415  (the DES-only record of Part 1 gets its fidelity)
                tio.write_raw(path, tio.json_replace_value(tio.read_raw(path), [a.content_id], new_rec))
            else:
                path.write_bytes(qi.append_entries(path, [(a.content_id, new_rec)]).encode("utf-8"))
            print(f"INSTALLED into plus/des-scores.json[{a.content_id!r}] — Part 3b for any unit still "
                  "ALTERED/REVERSED, then Phase F (verify_publish.py) as always")
        return
    if a.merge:
        if mode != "POOLED":
            sys.exit("--merge is for a POOLED page")
        d = Path(a.merge)
        parts = {p.stem[4:]: json.loads(p.read_text(encoding="utf-8")) for p in sorted(d.glob("out-S*.json"))}
        want = {f"S{n}" for n, s in enumerate(sources, 1) if scorable(s)}
        if a.base:
            base = json.loads(Path(a.base).read_text(encoding="utf-8"))
            if not isinstance(base, dict) or base.get("scope") != "POOLED":
                sys.exit("--merge --base FILE: FILE is the stored POOLED object (fidelity.json)")
            tags = sorted(want, key=lambda s: int(s[1:]))
            carried, todo, vanished = pooled_carry(base, units, tags)
            if todo and not parts:
                print(json.dumps({"carried": len(carried), "vanished": vanished, "rejudge": todo},
                                 ensure_ascii=False))
                if a.texts:
                    texts = {k.lower(): v for k, v in json.loads(Path(a.texts).read_text(encoding="utf-8")).items()}
                    ids = [u["id"] for u in units if any(u["id"] in v for v in todo.values())]
                    for p in build(a.content_id, sources, units, mode, {"pooled": ids}, texts, str(d),
                                   pooled_ids=todo):
                        print(p)
                    print(f"next: one sweeper call per block (out-S<n>.json in {d}), then the same "
                          f"--merge {d} --base {a.base}")
                return
            basis = weakest([p.get("text_basis") for p in parts.values()]) if parts else base.get("text_basis")
            merged = pooled_splice(base, units, parts if todo else {}, basis, tags)
            n = len({i for v in todo.values() for i in v})
            (d / "pooled.json").write_text(json.dumps(merged, ensure_ascii=False, indent=1), encoding="utf-8")
            print(d / "pooled.json", merged["fidelity_score"], merged["level"],
                  f"(re-judged {n}, carried {len(carried)})")
            print_founder_report(merged)
            return
        if set(parts) != want:
            sys.exit(f"--merge needs {sorted(want)}, found {sorted(parts)}")
        # the pooled basis is the weakest of the PARTS' own (each copied its
        # input's), which is the same as the sources' for a paper and the only
        # honest reading for a NOT_APPRAISABLE source (v3.1)
        merged = merge_pooled(parts, weakest([p.get("text_basis") for p in parts.values()]))
        (d / "pooled.json").write_text(json.dumps(merged, ensure_ascii=False, indent=1), encoding="utf-8")
        print(d / "pooled.json", merged["fidelity_score"], merged["level"])
        print_founder_report(merged)
        return
    if a.judge:
        if mode == "POOLED":
            sys.exit("--judge is per source (scope SOURCE); a POOLED page runs one call per part and --merge")
        judge_build(a.judge, plan)
        return
    if a.vote:
        d = Path(a.vote)
        adj_p = d / "adjudicate.json"
        adj = json.loads(adj_p.read_text(encoding="utf-8")) if adj_p.exists() else {}
        rev_p = d / "review.json"
        rev = json.loads(rev_p.read_text(encoding="utf-8")) if rev_p.exists() else {}
        open_units = 0
        by_id = {u["id"]: u for u in units}
        for k in sorted(plan, key=str):
            if k == "pooled":
                sys.exit("--vote is per source (scope SOURCE); a POOLED page votes each S<n> part, then --merge")
            runs = [json.loads(p.read_text(encoding="utf-8"))
                    for p in sorted(d.glob(f"out-src{k}-*.json"), key=lambda p: int(p.stem.rsplit("-", 1)[1]))]
            judge_p = d / f"judge-src{k}.json"
            this_dir_ids = [c["id"] for r in runs for c in r.get("claims", [])]
            base_p = Path(a.base) / f"voted-src{k}.json" if a.base else None
            if base_p and not base_p.exists():
                # v3.5 rule 13: a source the sweep gave its first units has no
                # base; its runs must then cover every unit it holds
                got = {c["id"] for r in runs for c in r["claims"]}
                if not (is_v35(sources) and runs and set(plan[k]) <= got):
                    sys.exit(f"--base: no {base_p}")
                base_p = None
            if base_p:
                base = json.loads(base_p.read_text(encoding="utf-8"))
                base, carried = carried_base(a.content_id, base, [by_id[i] for i in plan[k]], k)
                if carried:
                    # Part 2c step 1 for the units judged now: two runs each
                    need = 1 if (d / f"judge-src{k}.json").exists() or len(runs) <= 1 else 2
                    short = [i for i in carried if sum(i in {c["id"] for c in r["claims"]} for r in runs) < need]
                    if short:
                        sys.exit(f"src{k}: captions added since the base: {short} need the sweeper's run "
                                 f"(out-src{k}-1.json over --carry's blocks) and the judge (judge-src{k}.json)")
                    print(f"src{k}: captions added since the base — {len(base['claims'])} unit(s) carried with their "
                          f"verdicts, {len(carried)} caption unit(s) judged now: {carried}")
                if a.texts:
                    # spec v3.5 rule 14: a source text that grew since the base
                    old_p = Path(a.base) / f"input-src{k}.json"
                    if not old_p.exists():
                        sys.exit(f"--texts with --base: no {old_p} (the base's own input) to compare the text with")
                    texts = {kk.lower(): vv for kk, vv in json.loads(Path(a.texts).read_text(encoding="utf-8")).items()}
                    old_t = _squash(json.loads(old_p.read_text(encoding="utf-8"))["source_text"])
                    new_t = _squash(text_for(sources[k], texts, k + 1)["source_text"])
                    if old_t != new_t:
                        if old_t not in new_t:
                            sys.exit(f"src{k}: the source text changed and does not contain the base's — run the full step")
                        rech = {c["id"] for r in runs for c in r["claims"]}
                        owed = [c["id"] for c in base["claims"] if c["verdict"] != "MATCHES" and c["id"] not in rech]
                        if owed:
                            sys.exit(f"src{k}: the source text grew; re-check every non-MATCHES unit first: {owed}")
                runs = rebase(base, runs, [by_id[i] for i in plan[k]], k)
            elif not a.base:
                want = set(plan[k])
                full = [r for r in runs[:2] if want <= {c["id"] for c in r.get("claims", [])}]
                if judge_p.exists():
                    # Part 2c (founder 2026-11-11): one full sweeper run, then the judge
                    if len(runs) != 1 or not full:
                        sys.exit(f"src{k}: the sweeper protocol takes exactly one full run (out-src{k}-1.json, every "
                                 f"unit of the block) beside {judge_p.name}; {len(runs)} run file(s) found")
                elif len(runs) == 1 and full:
                    pass  # one sweeper run, no judge (founder 2026-11-25): settled below as it stands
                elif len(full) < 2:
                    # records prepared before 2026-11-11: two full checker runs, tie-break, review
                    sys.exit(f"src{k}: --vote needs the sweeper's full run (out-src{k}-1.json) and the judge's answer "
                             f"({judge_p.name}, from --judge) — step 4.13 Part 2c; a directory prepared under "
                             f"the earlier two-checker protocol needs both full runs (-1 and -2)")
            if not runs:
                continue
            if judge_p.exists():
                if len(runs) > 1 and not a.base:
                    sys.exit(f"src{k}: {judge_p.name} beside {len(runs)} run files — one protocol per directory")
                judged = json.loads(judge_p.read_text(encoding="utf-8"))
                fresh = set(this_dir_ids)
                overruled, doubtful = [], []
                out, unjudged, invalid = judge_source(runs[0], judged, fresh, overruled, doubtful)
                (d / f"voted-src{k}.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
                flagged = [c["id"] for c in out["claims"] if c["verdict"] in FLAGGED]
                print(f"src{k}: sweeper + judge · {out['fidelity_score']} {out['level']} · "
                      f"flagged (Part 3b) {flagged or '—'} · "
                      f"doubtful: judge ≠ sweeper (founder sees, verdict is the judge's) {doubtful or '—'} · "
                      f"of which flagged → MATCHES {overruled or '—'} · "
                      f"awaiting the judge {unjudged or '—'} · judge answer invalid {invalid or '—'}")
                open_units += len(unjudged) + len(invalid)
                continue
            if len(runs) == 1:
                # Founder 2026-11-25: the judge is optional. One sweeper run is the result;
                # its counts, score, level and Persian lines are recomputed, never trusted.
                out = refold(runs[0], runs[0]["claims"])
                (d / f"voted-src{k}.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
                flagged = [c["id"] for c in out["claims"] if c["verdict"] in FLAGGED]
                print(f"src{k}: sweeper only (no judge) · {out['fidelity_score']} {out['level']} · "
                      f"flagged (publish report) {flagged or '—'}")
                continue
            overruled = []
            out, tiebreak, unresolved, unreviewed = vote_source(runs, adj.get(f"src{k}"), rev.get(f"src{k}"),
                                                                overruled)
            (d / f"voted-src{k}.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
            flagged = [c["id"] for c in out["claims"] if c["verdict"] in FLAGGED]
            print(f"src{k}: {len(runs)} run(s) · {out['fidelity_score']} {out['level']} · "
                  f"flagged {flagged or '—'} · tie-break {tiebreak or '—'} · no majority {unresolved or '—'} · "
                  f"awaiting stronger-model review {unreviewed or '—'} · "
                  f"overruled by the stronger review → MATCHES (report, do not ask) {overruled or '—'}")
            open_units += len(tiebreak) + len(unresolved) + len(unreviewed)
        if open_units:
            sys.exit(f"{open_units} unit(s) open — the judge's answer (judge-src<k>.json: every unit the sweeper "
                     "judged here, a valid verdict on every disagreement); earlier protocol: tie-break run (--only), "
                     f"{adj_p} for no majority, "
                     f"{rev_p} for the stronger-model review of every flagged unit")
        return
    if (a.orphans or a.sweep) and not is_v35(sources):
        sys.exit("--orphans/--sweep are spec v3.5 steps; this page's records are older")
    if a.orphans:
        if not a.texts:
            sys.exit("--orphans needs --texts (the reviewer reads every source)")
        d = Path(a.orphans)
        voted = {int(p.stem[len("voted-src"):]): json.loads(p.read_text(encoding="utf-8"))
                 for p in d.glob("voted-src*.json")}
        if mode != "SOURCE":
            sys.exit("--orphans is for a SOURCE-scope page")
        if not voted and sum(1 for s in sources if scorable(s)) < 2:
            sys.exit("--orphans before a vote is the multi-source order; a one-source page has no sweep "
                     "(module 08 Part 2c, single-source tier)")
        texts = {k.lower(): v for k, v in json.loads(Path(a.texts).read_text(encoding="utf-8")).items()}
        orph = orphan_units(units, plan, voted)
        srcs = [{"tag": f"S{n}", "text_basis": text_for(s, texts, n)["text_basis"],
                 "source_text": text_for(s, texts, n)["source_text"]}
                for n, s in enumerate(sources, 1) if scorable(s)]
        blk = {"mode": "ORPHAN_SWEEP", "phase": "after_vote" if voted else "before_runs", "units": [{k2: v for k2, v in u.items() if k2 not in INTERNAL} for u in orph],
               "sources": srcs,
               "answer": "orphans.json: {uid: {found: 'S<n>'|null, source_quote, note}} — find, never judge"}
        (d / "orphans-input.json").write_text(json.dumps(blk, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"{len(orph)} orphan unit(s): {[u['id'] for u in orph]} -> {d / 'orphans-input.json'}")
        return
    if a.sweep:
        d = Path(a.sweep)
        blk = json.loads((d / "orphans-input.json").read_text(encoding="utf-8"))
        ans = json.loads((d / "orphans.json").read_text(encoding="utf-8"))
        want = [u["id"] for u in blk["units"]]
        missing = [i for i in want if i not in ans]
        if missing:
            sys.exit(f"orphans.json does not answer {missing}")
        hay = {s["tag"]: vp.des_norm(s["source_text"]) for s in blk["sources"]}
        found, absent = {}, []
        for uid in want:
            r = ans[uid]
            tag = r.get("found")
            if tag is None:
                absent.append(uid)
                continue
            if tag not in hay:
                sys.exit(f"{uid}: found in {tag!r}, which is not a source of the block")
            q = vp.des_norm(r.get("source_quote") or "")
            if not q or q not in hay[tag]:
                sys.exit(f"{uid}: source_quote is not a verbatim substring of {tag} (rule 2)")
            found.setdefault(int(tag[1:]) - 1, []).append(uid)
        p = plan_path(a.content_id)
        rec = json.loads(p.read_text(encoding="utf-8")) if p.exists() else \
            {"content_id": a.content_id, "origin": "orphan_sweep", "plan": {str(k): v for k, v in plan.items()}}
        order = [u["id"] for u in units]
        for k, ids in found.items():
            cur = set(rec["plan"].get(str(k), [])) | set(ids)
            rec["plan"][str(k)] = sorted(cur, key=order.index)
        rec.setdefault("sweep", []).append({"found": {f"S{k + 1}": v for k, v in found.items()},
                                            "absent": absent, "receipt": str(d / "orphans.json")})
        if found:
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(json.dumps(rec, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        if blk.get("phase") == "before_runs":
            for k, ids in found.items():
                print(f"src{k}: {len(ids)} unit(s) found")
            print("every sentence's source is settled: --build DIR --texts T (full blocks), two checker runs "
                  "per block, --vote DIR (module 08 Part 2c)")
        else:
            for k, ids in found.items():
                print(f"src{k}: re-check {','.join(ids)} (--build --only, two runs, --vote --base)")
        print(f"found in no source (report to the founder): {absent or '—'}")
        return
    if a.carry:
        # founder ruling 2026-11-07: captions added after a full run → only they are judged
        if mode == "POOLED":
            sys.exit("--carry is per source (scope SOURCE); on a POOLED page use --merge DIR --base <stored fidelity.json>, "
                     "which carries every unchanged unit and judges only the new ones")
        if plan_path(a.content_id).exists():
            sys.exit(f"{plan_path(a.content_id).relative_to(ROOT)} names the old page's unit ids — captions added "
                     "to a page with a recorded plan need the full step")
        by_id = {u["id"]: u for u in units}
        report, todo = {}, []
        for k in sorted(plan, key=str):
            base_p = Path(a.carry) / f"voted-src{k}.json"
            if not base_p.exists():
                sys.exit(f"--carry: no {base_p} (the last full run's vote)")
            base = json.loads(base_p.read_text(encoding="utf-8"))
            cur = [by_id[i] for i in plan[k]]
            moved, new = carry_base(base, cur, k)
            report[f"src{k}"] = {"carried": len(moved["claims"]),
                                 "renumbered": sum(c["id"] != m["id"] for c, m in zip(base["claims"], moved["claims"])),
                                 "judge_now": new}
            todo += new
            old_q = {c["claim_quote"] for c in base["claims"]}
            report[f"src{k}"]["chrome_not_a_claim"] = [c["id"] for c in moved["claims"] if c["claim_quote"] not in old_q
                                                       and c["verdict"] == "NOT_A_CLAIM" and c["id"] not in new]
            if not new and a.build:
                # nothing for a model to judge: the carried result is the vote
                Path(a.build).mkdir(parents=True, exist_ok=True)
                (Path(a.build) / f"voted-src{k}.json").write_text(json.dumps(moved, ensure_ascii=False, indent=1) + "\n",
                                                                 encoding="utf-8")
        print(json.dumps({"carry": report, "units_on_page": len(units),
                          "next": "two checker runs over the blocks of judge_now only, then "
                                  f"--vote DIR --base {a.carry}" if todo else
                                  ("nothing to judge: --build DIR holds voted-src<k>.json" if a.build
                                   else "nothing to judge: add --build DIR to write the carried result")},
                         ensure_ascii=False, indent=1))
        if not a.build:
            return
        if not todo:
            return
        a.only = ",".join(todo)
    if a.build:
        if not a.texts:
            sys.exit("--build needs --texts")
        texts = {k.lower(): v for k, v in json.loads(Path(a.texts).read_text(encoding="utf-8")).items()}
        if not a.only:
            refuse_unswept(a.content_id, units, sources, mode, plan)
        if a.only:
            keep = set(a.only.split(","))
            plan = {k: [i for i in ids if i in keep] for k, ids in plan.items()}
            plan = {k: ids for k, ids in plan.items() if ids}
        for p in build(a.content_id, sources, units, mode, plan, texts, a.build):
            print(p)
        return
    if a.json:
        print(json.dumps({"mode": mode, "units": units, "plan": {str(k): v for k, v in plan.items()},
                          "sources": sum(1 for s in sources if scorable(s)),
                          "unswept": unswept(a.content_id, units, sources, mode, plan)},
                         ensure_ascii=False, indent=1))
        return
    print(f"{a.content_id}: {len(units)} units, scope {mode}")
    _doc = (ROOT / f"{a.content_id}.html").read_text(encoding="utf-8")
    if vp.PRESENTATION_ATTR in _doc:
        print(f"  presentation layer: {len(vp.presentation_spans(vp.article_region(_doc, presentation=True)))} "
              "marked element(s), outside the units")
    left = unswept(a.content_id, units, sources, mode, plan)
    if left:
        print(f"  orphan sweep owed before the build: {len(left)} body sentence(s) reach no source {left}")
    for k, ids in plan.items():
        label = "pooled" if k == "pooled" else f"src{k} {sorted(markers_for(sources[k]))}"
        print(f"  {label}: {len(ids)} units")


if __name__ == "__main__":
    main()
