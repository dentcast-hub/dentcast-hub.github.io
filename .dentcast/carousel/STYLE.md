# DentCast Instagram carousel: fixed style spec

The single reference for how a DentCast multi-slide Instagram post looks, written so any tool (including another AI
assistant) can produce matching slides. The implementation lives next to this file: `carousel.css` (all styles) and
`build.js` (slide templates, fixed color order, site slide). Reuse them instead of re-creating anything.
Worked example: `examples/insight-9/spec.json`, rendered in `examples/insight-9/preview.jpg`.

## Canvas
- 1080 x 1350 px (4:5), PNG, one file per slide. No slide number on the image.
- Font: Vazirmatn (`fonts/Vazirmatn[wght].woff2`), weights 500, 700, 800, 900. Persian, `dir="rtl"`.
- Dark slides: background `#1d2229`; body text `#d6dbe1`, weight 500; titles `#fff`, weight 900, 56 px, line-height 1.5.
- Brand mark «دنت‌کست» (with a zero-width non-joiner) bottom right of every dark slide: 26 px, `#8b949e`, 42 px from
  the bottom, 70 px from the right.

## Slide types
| Type | Layout |
|---|---|
| `cover` (always first) | Photo band 0..820 px full width, fading into the dark panel over its last 180 px. Yellow tag pill (bg `#f5cf48`, text `#1d2229`, 32 px, weight 800) at y 850, then a two-line title (line 1 white, line 2 yellow inside «»), then 1 to 2 lines of text, 31 px, from y 1100. |
| `photo` | Two-line title from y 70 (line 2 in the slide color). Photo band 300..1060 px full width. Text from y 1080, 33 px, line-height 1.8; key words in `<b>`, yellow `#f5cf48`, weight 800. |
| `text` | Two-line title from y 70. List from y 330, 37 px, line-height 2.1. Key box: bg `#262c35`, radius 26, 12 px right border `#f5cf48`, 44 px weight 900; highlighted words yellow. |
| site slide | Fixed text and layout (in `build.js`): cream `#fbf3e4`, yellow circle top left, mint `#bfe8da` circle right, «می‌دونستی؟» pill, title «توی سایت دنت‌کست / کلی مطلب مثل همین هست» with a yellow highlight under «دنت‌کست», two white cards with green `#5fbf8f` number badges («ویزیت‌های نکته‌دار», «نکات کلینیکی»), coral `#ec6a5c` button «همه‌ش رایگان و بدون هزینه», two dark domain boxes «اگه ایرانی» dentcast.ir and «اگه خارج از ایرانی» dentcast.org. |

## Order and colors (fixed)
- The site slide is always the middle slide: with N slides in total it is slide ceil(N/2). The builder inserts it.
- The cover is yellow `#f5cf48`. The remaining non-site slides take, in order: green `#6fd16a`, coral `#ec6a5c`,
  blue `#5aaee8`, yellow `#f5cf48`, then repeat from green.
- A slide's color is used for its title line 2 and for every mark on its photo.

## Marks on photos
- Drawn in an svg whose viewBox is the crop, in original image pixels, `preserveAspectRatio="xMidYMid slice"`.
- Circle or ellipse: no fill, stroke in the slide color, default width 7, dashed (`3w 1.8w`).
- Label: rounded pill (height = font size x 1.75, fully rounded), fill in the slide color, centered text `#1d2229`,
  weight 800, default 32 px.
- Arrow: quadratic curve, round caps, triangular arrowhead in the slide color. Straight lines for levels and planes.

## Spec format (`build.js`)
```json
{ "tag": "نکته‌ی کلینیکی",
  "slides": [
    {"type": "cover", "image": "<repo path>", "crop": [x0, y0, x1, y1], "title": ["line 1", "«line 2»"], "text": "...",
     "marks": [{"circle": [cx, cy, r]}, {"pill": [x, y, w, "label", fontSize]}, {"arrow": "M x y Q cx cy x y"}]},
    {"type": "photo", "image": "...", "crop": [...], "title": [...], "text": "... <b>key</b> ...", "marks": [...]},
    {"type": "text", "title": [...], "lines": ["..."], "key": ["..."]} ] }
```
Other marks: `{"ellipse": [cx, cy, rx, ry]}`, `{"line": [x1, y1, x2, y2]}`; any mark takes `"width"` and `"solid": true`.
