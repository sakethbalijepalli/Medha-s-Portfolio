# Design: Daylight

A festival poster printed in daylight. An alternative to "Stage light" (branch `redesign`): same pages, facts and behavior, different look.

## Colors (site.css, scoped to .site)
- turmeric #f7b719: openings and booking. vermilion #c62a17: main button, dates, video. leaf #124a37: Kuchipudi and her story. ink #26120b: text and footer. White: the page.
- White text goes on vermilion, leaf and ink, never on turmeric.

## Type
Ramaraja (display, English and Telugu) and Hind Guntur (text). Both self-hosted, both made for Telugu.

## The drawn line
components/Muggu.tsx draws a muggu, the doorstep line drawing of Andhra, around a grid of dots. It is generated, so any size or shape works. It always passes behind the dancer. It draws itself once on the home opening, and around the brass plate as that scrolls in. Reduced motion shows it finished.

## Rules
- No small labels above headings, no gradient text, no card grids.
- Facts live in data/. Quotes must match their linked article exactly.
