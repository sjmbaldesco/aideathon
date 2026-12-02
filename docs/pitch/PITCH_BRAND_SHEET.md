# LawLo pitch deck — brand and theme sheet

Draft Nov 12, 2026. Extracted from the repo (`design/tokens.json`, `design/README.md`, `src/app/globals.css`), which is the source of truth. **Not yet cross-checked against the video pitch** — add video-only details (title cards, logo lockups, caption style) once it is shared.

## Direction: Banig Pop
Native Filipino, high contrast, deliberately unlike a chat app. Woven patterns, stamps instead of bubbles, hard ink offset shadows.

## Colors
| Name | Hex | Use in the deck |
|---|---|---|
| Gabi (ink) | `#16112E` | Text, dark slides, outlines, hard shadows |
| Sampaguita (paper) | `#FFFAF2` | Light slide background |
| Ube | `#6B3BE0` | Ask, hero slides (white text) |
| Dalandan | `#FF7A1A` | Learn, accent-statement slide (ink text) |
| Mangga | `#FFC21A` | Key call-outs, pills, "Lo" in wordmark on ube |
| Gumamela | `#E8295B` / deep `#B5123F` | Wrong, warnings, recording |
| Pandan | `#12A150` / deep `#0B7A3B` | Correct, "built" (white text only on deep) |
| Dagat | `#2E7BF6` / deep `#1A56C4` | Sources, market, links |
| Tints | `#EEE7FF` `#FFEBD9` `#FFF3CC` `#FFE2EA` `#DDF6E7` `#E1EDFF` | Card fills |
| Secondary text | `#4A4566` | Body text on paper |

Rules: white text on ube, deep pandan, gumamela-deep; ink text on dalandan and mangga; never white on plain pandan or dalandan. Color never carries meaning alone (add words or icons).

## Type
- **Geom** (variable, SIL OFL; file `design/fonts/Geom-VariableFont_wght.ttf`) for everything. In Canva: upload it via Brand Kit > Fonts if your plan allows; otherwise use Nunito or DM Sans as the closest stand-ins.
- **Georgia** only for quoted statute text.
- Scale at 1920×1080: title 60–68 px / 800 weight / tight tracking (-2 px); section eyebrow 28 px / 700 / caps / +4 px; body 26–32 px; footnotes 24 px minimum. Wordmark: "Law" + "Lo", with "Lo" in ube on light, mangga on ube.

## Signature elements
- **Hard ink offset shadow** on cards and buttons: 4 px ink outline + shadow 0 10 px 0 ink. No blur.
- **Banig weave** on hero slides: two diagonal stripe layers (±45°, 14 px stripe, 28 px period), white at 12% on color, ink at 7% on dalandan/paper.
- **Inabel band**: 24 px multicolor stripe (mangga, gumamela, ube, dalandan) across the top of light and dark content slides.
- **Stamps** for verdicts: OO (mangga), HINDI (gumamela-deep), TAMA (pandan-deep); rotated about -4°, outlined in ink.
- **Placeholders**: dashed outline cards = "team to fill".

## Mascot: Lolo
Elder with salakot, always shown with an "AI guide · not a lawyer" tag. Cut-outs in `design/pitch/lolo/` (transparent PNG + WebP, 1,200–1,950 px tall): joy (title, close), startled (problem), run, point and point-small (guardrails), laugh (impact), thinking, plus open-palm-bust and cheer-bust. The two busts are waist-up with a straight bottom edge, because other poses cover their legs on the sheet; anchor them to a slide or card edge. The sheet was upscaled 4x with Real-ESRGAN (AI upscale of the team's own art, no new drawing) and re-matted with `design/pitch/tools/upscale.py` and `matte.py`. High-res files from the artist would still be better. Confirm the team owns or licenses the art.

## Slide system (1920×1080)
- **Margins** 128 px; footer row 64 px from bottom (brand line left, page number right, 24 px).
- **Two background tones plus an accent**: paper `#FFFAF2` and ink `#16112E` for content; ube banig for cover and close; dalandan for the impact statement; `#FFF3CC` for the trust slide.
- **Layout repeats**: eyebrow (28 px caps) → headline (one full-sentence claim) → visual block → footnote. The headline never moves between slides.
- **Backgrounds**: `design/pitch/backgrounds/` has banig-ube, banig-dalandan, banig-mangga, banig-paper (1920×1080 SVG) and inabel-band (1920×24). Import SVG into Canva as elements, or export to PNG first if Canva rejects the pattern.

## Voice
Plain, direct, bilingual in touches (OO / HINDI / TAMA, "Pwede ba 'to kapag Saturday?"). Honest about limits: always "AI-drafted, review pending" until it is true otherwise. Never "verified" before lawyer review.

## To add from the video
Logo lockup and clear space, title/end card layouts, caption style, music or motion cues, any colors not in the app tokens.
