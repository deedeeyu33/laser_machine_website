# Design System — Precision Workcell

## Direction Contract

**THESIS:** The website behaves like a precisely arranged industrial workcell: evidence, controls, and qualification are visible. It refuses the generic SaaS hero-and-card grid.

**OWN-WORLD:** Graphite technical zones, warm mineral-white reading fields, cool cyan action color, hairline rules, square media apertures, measured radii, and condensed display typography paired with highly legible body text.

**STORY:** See the machine work, understand operational value, inspect the system, test the cost model, review requirements, and submit the application.

**FIRST VIEWPORT:** Editorial headline and actions occupy the left half; a large machine image sits inside a cropped inspection frame on the right with a restrained specification rail.

**FORM:** Persuade mode; evidence-led industrial field manual. The user's pinned direction replaces concept randomization.

## Color

- Graphite `#101719` and deep panel `#172124` provide technical contrast.
- Mineral white `#f3f1eb` and paper white `#fbfaf7` keep long content approachable.
- Cyan `#1bb7d1` is reserved for actions, focus, and active data.
- Safety amber `#e3a526` appears only for qualification and safety notes.
- Savings green `#2f9d69` appears only for positive calculator output.

## Typography

- Display: `Arial Narrow`, `Roboto Condensed`, or system condensed sans-serif; compact, direct, never decorative.
- Body: `Arial`, `Helvetica Neue`, system sans-serif.
- Tabular numerals for calculations and specifications.
- Headings balance at 1–3 lines; body measure stays under 72 characters.

## Composition

- Content width: 1200px; strong vertical spacing; 1px rules create structure.
- Media receives more area than decorative UI.
- Avoid repeated equal cards. Use split fields, comparison rows, media bands, and specification tables.
- Corners range from 2px to 12px; buttons remain compact rectangles, never pills.

## Interaction

- One restrained hero media reveal; content remains visible without JavaScript.
- Smooth anchor movement with reduced-motion fallback.
- Clear hover/focus changes, calculator updates without animation, accordion uses native disclosure.
- Sticky navigation never overlaps anchored headings.

## Responsive Rules

- Two-column fields collapse into a single reading order below 820px.
- Comparison and specification tables become horizontally scrollable only inside labeled containers.
- Primary mobile quote action stays in the navigation flow and never covers page content.
- Media uses fixed aspect ratios to prevent layout shift.
