# Dentiwood toon clips: fixed style spec

This file is the single reference for how every DentCast cartoon clip looks. It is written so any tool, including another
AI assistant, can produce code that matches the existing clips. The code that implements it lives next to this file:
`toon-style.css` (page, fonts, caption, chip, colors) and `toon-engine.js` (characters, sets, props, animation helpers).
When in doubt, reuse those two files instead of re-creating anything.

## Starting a clip
A request as short as "I want to make a Dr Asghar clip" («می‌خوام کلیپ دکتر اصغر بسازم») starts this sequence:
1. Ask for the story (or take it from the request). Write the voice script per character, in Persian with full
   diacritics, one copy box per character with all of that character's lines in order. In the same message ask for
   the call-to-action sentence and style, with one ready proposal.
2. The founder sends one voice file per character. Cut each file at its silences, join the lines with short gaps,
   level them to the same loudness, and build lip sync from the loudness per frame.
3. Build the scenes from the fixed cast, sets and props only, link `toon-style.css`, add the CTA banner, end with the
   Dentiwood card, render, mux the audio and deliver the mp4.

## Canvas and rendering
- Vertical 1080 x 1920 px, 30 fps, H.264 (yuv420p), AAC audio 192 kbps.
- One HTML page per clip: an `<svg id="v" width="1080" height="1920">` for all drawing, plus HTML overlays
  `#chip`, `#cap` and `#fade` (in this order, on top of the svg). The page exposes `render(t)` (t in seconds) and `END`.
- Frames are rendered headless (Playwright screenshots, `render.js`) and piped to ffmpeg; audio is muxed afterwards.
- Instagram safe zone: keep text and faces out of the top 250 px, bottom 420 px, right 120 px, left 80 px.

## Fonts
- Family: Vazirmatn (files in the repo `fonts/`): weight 500 (Medium), 700 (Bold), 900 (Black).
- All svg text and captions use weight 900. Secondary small labels (roles on the cast sheet) use 500.
- Persian text, `dir="rtl"`. Write the brand as «دنت‌کست» (with a zero-width non-joiner).

## Colors
| Use | Value |
|---|---|
| Outline of everything | `#1d1b22` |
| Heads and hands (skin) | `#f4f4f2` |
| Caption box | `rgba(24,22,28,.93)`, text `#f2f2f2`, key word `#5fc9a4` |
| Yellow accent (titles, CTA icon) | `#f2d27a` |
| Red accent (warnings, CTA line 2) | `#b0302a` / `#d9534f` |
| Stage background behind sets | `#1d1b22` |

## Drawing style
- Flat cartoon stick figures: round white head (radius 100, center 265 px above the waist), thick outlines (8 px on
  shapes, 5 to 7 px on details), no gradients on characters, no shadows, no realistic people, no slide or flowchart look.
- A character is built with `person(id, CHARACTER)`: torso 124 px wide, arms are 12 px strokes with a 14 px wider
  outline and round hands (radius 20), legs 24 px strokes, standing height about 550 px. Standing: root at y 1190;
  seated on a set chair: y 1095 with short legs.
- Faces come only from the fixed expression set: neutral think shock yawn sleepy happy relief worried panic sus pain
  confused bite proud. Lip sync swaps the mouth with an ellipse driven by voice loudness.
- Fixed cast (never redesigned between clips): Dr Asghar `DR_ASGHAR`, Mahmoud `MAHMOUD`, Soghra `SOGHRA`,
  Abbas Agha `ABBAS`, Soltan `SOLTAN` (always 2 or 3 flies around him while he works), Arsham `ARSHAM`, Soltan's investor who pushes him into needless treatment for profit and never deals with Dr Asghar (drawn at scale
  1.15), blogger «سامی بلاگر» (Sami the Blogger) `SAMI` (usually with `selfieStick()`), «مژی» (Mozhi) `MOZHI`, a beauty seeker (big filler lips that hide the face mouth; lip sync with `lipsAt(id, voiceLevel(t, iv))`), Captain DentCast `CAPTAIN` (as a small floating narrator: `narrator()`; the usual way he appears beside someone to
  guide them, in a soft yellow glow with a hero flash, twinkling sparkles and his name tag: `captainBubble()` + `bubbleNarrator()`). Fixed sets: `SET.operatory`, `reception`, `waiting`, `home`, `plain`, `street`,
  `cafe`, `basement`, `soltanOutside`, `mahmoudHome`. Absurd scenes always use the Blind-Owl look (`blindOwl()`: dark, desaturated, vignette, flicker) and the owl
  `owl()` + `owlAt()` is their narrator: it appears only there, its beak follows the narrator's voice, and the darkness
  and the owl both disappear when the scene turns normal. When the founder says the narrator is the owl («راوی جغده»), this whole
  package applies without asking: Blind-Owl look, the owl in every absurd scene, beak synced to the narrator's voice.

## Caption (fixed slot)
- HTML box centered between left 60 px and right 140 px, top edge at y 1225, max width 820 px.
- Vazirmatn 900, 56 px, line height 1.45, padding 14/36/20 px, radius 26 px, colors as above.
- Short chunks that follow the voice; exactly one key word per chunk in green (`<b>`). Each chunk pops in with a small
  scale bounce (0.9 to 1.0 over 0.18 s).

## Name tags
- White Vazirmatn 900, 52 px, with a 10 px outline in `#1d1b22` (paint-order stroke), centered under the feet
  (y +236 from the standing root). Shown in wide shots only, hidden in close-ups, always above the caption box.
- Role line: characters whose role the audience cannot guess from the name get a small yellow `#ffe9a8` line in
  brackets under the name (56% size): سلطان (نادندانپزشک), آرشام (سرمایه‌گذار سلطان), مژی (زیباجو), عباس آقا
  (برادر آقا محمود). `nameTag` adds it from `ROLES`; always on.

## Soltan drilling (fixed)
- Whenever Soltan drills or preps a tooth: the whole screen shakes (`drillShake()` on the scene camera), the basement
  bulb flickers (`bulbFlicker()`), his brown drill buzzes in his hand (`soltanDrill()` + `drillAt()`), the drill whine
  is mixed into the audio (`drill_whine.py`) and the caption reads «ویییییززززز…». He stands beside the chair and works
  from the front, never behind the patient.

## Call to action (fixed slot)
- Banner under the caption: x 70..1010, y 1356..1496, radius 40, fill `#fff6e0`, 8 px outline. Paper-plane icon in a
  yellow circle on the right. Line 1 dark 54 px, line 2 red 50 px; a long line shrinks to fit.
- Always the same timing (`ctaStay()`): slides up from below (0.35 s) once, at the end of the clip's first spoken
  line (about 3-5 s; never from the first frame, which is the hook and the reel cover), then stays fixed in place and slides down just before
  the Dentiwood card.
- The sentence is different for every clip and names a specific person, e.g. «اینو بفرست برای اون دوستت / که دنبال تخفیفه».

## End card
- Every clip ends with the Dentiwood card (about 3.5 s): dusk sky, a molar rising like the sun, white DENTIWOOD
  letters on posts along a green hill, «دنتی‌وود» in yellow 160 px, and «ساخته شده در استودیوی دنتی‌وود» in white 58 px.

## Motion and editing
- Easing: ease-out cubic for arrivals, a slight overshoot ("back") for pops, ease-in-out for camera moves.
- One narration line is one scene; scenes cut on the line start with a quick light flash. The camera is a transform
  on the scene group (focus point, zoom); typical wide zoom 0.95.
- Voice is never sped up; only real silences are shortened. Gaps between lines 0.1 to 0.25 s.
- The comedy comes from characters acting completely serious about something absurd. Scientific statements come only
  from Captain DentCast or the narrator and stay faithful to the source.
