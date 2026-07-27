# Project Context

Last updated: 2026-07-25 (Asia/Shanghai)

## Current objective

Raise the PolyBonda 300 W laser-cleaning website from a structurally complete prototype to a premium, credible industrial brand presentation. The immediate focus is replacing low-resolution and placeholder visual areas with coherent high-resolution AI concept imagery, then polishing the page around those assets.

## User direction

- The current website does not look premium enough.
- AI-generated high-resolution imagery may be used temporarily.
- Continue proactively from the existing project instead of restarting or repeatedly asking for context.

## Truth and publishing boundaries

- AI imagery must be labeled as concept/illustrative imagery and must not be presented as verified customer proof, actual production footage, or evidence of performance.
- Do not invent model names, specifications, certifications, customers, testimonials, pricing, warranty, lead time, shipping terms, legal policies, or business identity.
- Online purchasing remains disabled until the required commercial and legal inputs are confirmed.
- Verified application cases still require matched before/after media plus material, contaminant, time, and settings context.

## Current implementation state

- Next.js 16 / React 19 site with responsive homepage, calculator, inquiry API/form, policy placeholders, checkout gating, robots, sitemap, and Open Graph image.
- Product and site facts are centralized under `content/`.
- Existing real/source imagery is low resolution.
- An AI hero candidate exists at `public/media/hero-machine-ai-v1.png`; it is a polished dark-studio rendering derived from the source machine appearance and has not yet been confirmed as the final homepage asset.
- Current homepage still references low-resolution product/source images and includes evidence/production placeholders.

## Verification baseline

On 2026-07-25:

- `npm test`: passed (1/1)
- `npm run typecheck`: passed
- `npm run build`: passed; 15 routes generated
- `node tests/visual-check.mjs`: desktop 1440 px and mobile 390 px passed with no page errors; calculator result `$40,260`; mobile menu exposed 6 links

## Next actions

1. Review and refine the AI hero candidate against the actual machine reference.
2. Generate a coherent set of high-resolution temporary assets for the hero, system/detail, application, and production-atmosphere areas.
3. Add clear AI-concept labeling in the UI and avoid using generated application scenes as proof.
4. Integrate images with improved art direction, spacing, typography, and image treatment.
5. Re-run typecheck, tests, production build, and desktop/mobile visual checks.

## Latest UX direction

- Keep the single-product site primarily one-page for now; policies and deep reference content remain separate routes.
- Inquiry should feel like a 30-second first contact: name, work email, and application are the only core fields; qualification details are optional.
- Cost model should feel like a large interactive calculator, with prominent crew/time/frequency controls and one dominant savings result.
- Retain graphite/mineral/cyan identity but increase contrast, scale, whitespace, and image dominance rather than adding more colors.
- AI-enhanced imagery may fill all visual storytelling positions, with explicit labels and no use as verified customer evidence.
- Do not place repetitive `AI VISUALIZATION` badges over the lower-left corner of images; use restrained nearby disclosure copy instead.
- The “See the Difference in Seconds” section uses a draggable illustrative before/after reveal, while verified customer cases remain pending.
- The inquiry opening explicitly welcomes any question, idea, or cleaning need; users do not need complete technical details.
- Keep the hero machine grounded in its seamless dark studio background for now. Avoid a rushed transparent cutout with reflective-edge artifacts; revisit when real high-resolution product photography is available.
- Avoid reusing the same visual in multiple sections; hero, system, application, comparison, and production visuals should each have a distinct role and asset.
- Comparison terminology uses `Mechanical abrasion` rather than ambiguous `Physical contact`; chemical cleaning has no mechanical abrasion, while its chemical contact is described elsewhere.
- Desktop display headings such as “See the Difference in Seconds.” should stay on one line when the content width safely allows it.
- Hero currently uses the preferred `hero-machine-ai-v1` composition with aggressive right-side source cropping so the machine centers inside its visual frame.
- AI PNGs have JPEG quality-88 project variants to reduce page weight substantially; page references use the JPEG files.
- Cost-model defaults now represent a credible heavier-use illustration: 12 cleanings/month, 3 people, 4 hours/person, $40/hour, $95 consumables, $40 cleanup. Laser defaults remain 1 operator, 1.5 hours, and $12 operating allowance per cleaning, all editable and explicitly explained.

## GitHub publishing status

- User requested that the current website be uploaded to GitHub on 2026-07-27.
- A root `.gitignore` protects `.env.local`, dependencies, Next.js output, TypeScript caches, OS files, and nested brochure build artifacts.
- The installed `gh` executable is not the official GitHub CLI, so repository creation cannot use normal `gh repo create` commands in the current environment.
- Next step: initialize and commit locally, create/select a GitHub repository, add its remote URL, and push the `main` branch.
- Remote repository is `deedeeyu33/laser_machine_website`.
- GitHub Pages static export uses `basePath` `/laser_machine_website`, publishes `out/`, and deploys through the official Pages Actions workflow.
- Next.js API Routes and Stripe Checkout were removed because GitHub Pages cannot execute server code.
- Inquiry submission now targets optional `NEXT_PUBLIC_INQUIRY_ENDPOINT`; without an external endpoint, the form shows a configuration message and preserves entries.

## Mobile layout pass

- On 2026-07-27, a phone-first override was added at the end of `app/globals.css` for viewports up to 700 px.
- Desktop composition remains unchanged.
- Mobile now uses a single-column inquiry flow, compact 4:3 application media, full-width system/support/production sections, thumb-friendly CTAs, a vertically organized calculator, and a two-column legal footer.
- The process-comparison table retains horizontal scrolling, adds an explicit swipe cue, and keeps the row-heading column sticky.
- `tests/visual-check.mjs` defaults to the configured GitHub Pages development base path.
- A second mobile information-architecture pass replaces the desktop comparison table with horizontally snapping process cards, converts application sections into one-at-a-time swipe cards, reorders system specifications before imagery, and collapses package details behind native disclosures.
- Mobile calculator steppers use fixed 44 px minus/plus touch targets and a separate centered number column to prevent controls from colliding at narrow widths.
