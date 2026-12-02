# Knord & Nityavali brand pack

**Knord** keeps the mark locked in October 2026: a near-black rounded square, white strokes, and an orange stroke
that turns into a north-east arrow.

**Nityavali** has a new logo from November 2026: a navy-blue N with a rising bar chart and an orange arrow, the
"Nityavali" wordmark, the tagline "One Platform. Greater Business." and "by KNORD Technologies". It comes in a
light version (for light backgrounds) and a dark version (for dark backgrounds).

| | Mark | Arrow colour |
| --- | --- | --- |
| **Knord** (company) | K | Orange `#E8771A` |
| **Nityavali** (product) | N with bars (Nov 2026 logo) | Orange, with a navy-to-blue N |
| **MedOrbit** (product) | its own logo (`public/brand/medorbit`) | teal and blue |

Base colours: near-black `#1C1917`, warm canvas `#FAF9F6`. Font: **Geist** (Geist Mono for
small labels).

## What to use where

| Need | File |
| --- | --- |
| Website, documents, slides (light background) | `svg/knord-lockup.svg`, `png/nityavali-lockup@2x.png` (full logo) |
| Dark background | `svg/knord-lockup-dark.svg`, `png/nityavali-lockup-dark@2x.png` |
| Icon only / favicon / app icon | Knord: `svg/knord-mark.svg` or `png/knord-mark-<size>.png` (16–1024 px). Nityavali: `png/nityavali-mark-<size>.png` (16–632 px), dark version `png/nityavali-mark-dark-<size>.png` |
| WhatsApp / LinkedIn / Instagram profile picture | `social/*-avatar-800.png` |
| Email signature | `email/*-email-signature.png` (insert at about 200 px wide) |
| Word / PowerPoint (no SVG support) | `png/*-lockup@2x.png` |

The Knord SVG lockups have the lettering converted to shapes, so they look the same on any
computer, with or without Geist installed.

The Nityavali logo exists as images only (icon 632 px, full logo 1727×630 px), so there is no Nityavali SVG and
nothing larger than those sizes. For billboards, print or anything bigger, the logo needs to be redrawn as a vector.

## Regenerating

- Knord files and the website's link-preview image: `python brand/generate.py` (needs the Geist fonts).
- Nityavali files: `python brand/nityavali.py` (from `source/nityavali-2026-11/`).

## Please don't

- Recolour the marks or swap the arrow colours between products.
- Stretch, rotate, outline or add shadows to the marks.
- Put the light lockup on a dark background (use the `-dark` version).
- Use the old Nityavali logos: the infinity logo and the white-N-with-teal-arrow mark are both retired.
