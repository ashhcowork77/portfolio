# Portfolio Redesign Specification

## 1. Project identity

- Owner: Aston Rodriguez
- Role: M.Sc. Data Science Student and ML & Product Builder
- Location: Karnataka, India
- Current portfolio: https://portfolio-gules-mu-16.vercel.app/
- Visual reference: https://interactive-influence-024773.framer.app/
- GitHub: https://github.com/ashhcowork77
- LinkedIn: https://linkedin.com/in/astonrodriguez
- Email: astonajoy77@gmail.com

The finished site must be recognizably Aston's portfolio. The reference supplies the visual grammar, not the content or identity.

## 2. Repository finding

This folder is clearly the correct Aston Rodriguez portfolio codebase, but it is not the exact source revision currently deployed.

Evidence that it is the correct project:

- `package.json` identifies a Next.js portfolio.
- `src/app/layout.tsx` contains Aston's metadata and role.
- The source contains the same projects, education, skills, email, GitHub account, LinkedIn account, and `/dashboard` route as the deployed portfolio.
- The deployed dashboard contains working interactive controls for flight-fare and house-price demonstrations.

Known divergence:

- The deployed hero contains a large `Aston Rodriguez` heading and availability line, while the local `Hero.tsx` does not render them.
- Local hero CSS still contains selectors for those missing elements.
- The deployed Work section uses a three-column desktop grid; local `Work.module.css` specifies a vertical list.
- The deployed GitHub section contains a contribution graph; local `GithubStats.tsx` does not.
- The folder has no `.git` directory, so the canonical remote and deployed commit cannot be verified.

Do not assume that local source equals production. Reconcile this before substantial implementation.

## 3. Next.js constraints

The project uses Next.js 16.2.9, React 19.2.4, TypeScript, App Router, CSS Modules, and `next/font`.

Before technical changes:

1. Read `AGENTS.md`.
2. Read the relevant documentation under `node_modules/next/dist/docs/`.
3. Heed current Next.js 16 conventions rather than relying on older framework knowledge.

Preferred architecture:

- Keep pages and static sections as Server Components where possible.
- Isolate Client Components to navigation state, theme controls, accordions, contact behavior, dashboard inputs, and reveal triggers.
- Keep global styles in the root layout and section-specific styles in CSS Modules.
- Use `next/font` for Manrope or the selected final font.
- Use `next/image` with local, dimensioned portfolio visuals.
- Use App Router metadata conventions for favicon, Open Graph image, robots, and sitemap.
- Do not add a UI or animation dependency unless a concrete requirement cannot be met cleanly with the existing stack.

## 4. Visual direction

Closely reproduce these reference patterns:

- Primarily white editorial canvas
- Black primary typography
- Muted gray secondary statements
- Manrope-like medium-weight type
- Very wide margins and generous vertical whitespace
- Sparse navigation
- Flat, wide project imagery with titles underneath
- Pill-shaped primary and secondary actions
- Hairline-divided expandable information rows
- Restrained hover feedback
- Gentle entrance and scroll reveals
- Hard transition to a large black contact footer

Remove or substantially reduce these current patterns:

- Neon lime as a large surface colour
- Gradient orbs and blurred glows
- Background grid texture
- Heavy shadows
- Bright card borders
- Excessive pills and status chips
- Repeated dashboard-like statistic cards
- Large opposing slide animations

## 5. Proposed page order

1. Minimal navigation
2. Editorial hero
3. Core capabilities / current focus
4. Selected projects
5. Expertise accordion
6. About, education, and experience
7. GitHub and technical proof
8. Large black contact footer

Keep the `/dashboard` route and link to it from the Work section. Restyle that route after the homepage foundation is stable.

## 6. Section specifications

### Navigation

- Retain an `AR` wordmark at the left.
- Limit desktop navigation to Work, About, and Contact.
- Place Dashboard as a secondary link or project CTA rather than a dominant navigation item.
- Use a compact black contact pill.
- Move the theme switch into the menu or footer if dark mode remains.
- Use a quiet transparent header. If a scrolled state is necessary, add only a subtle white backdrop and hairline.
- Mobile navigation must use a real menu button, support Escape, manage focus, and restore focus on close.

### Hero

- Eyebrow: `M.Sc. Data Science Student · ML & Product Builder`.
- Main statement: two or three editorial lines that identify Aston and the value of his work.
- Secondary statement: machine learning, statistical analysis, and visualization in muted gray.
- Actions: `View selected work` and `Get in touch`.
- Adapt the reference's stacked profile-card visual using Aston's portrait, role, location, and availability.
- Do not copy Instagram framing or the reference creator's profile.
- If there is no portrait, use a genuine project/dashboard visual. Do not create a fake placeholder.
- Desktop hero should feel approximately 760–900px tall with content beginning around 150–180px from the top.

### Core capabilities

Adapt the reference's tools list into four concise Aston-specific rows:

- Machine Learning — Python, Scikit-learn, XGBoost, TensorFlow
- Data Analysis — Pandas, NumPy, SQL, Excel
- Visualization — Power BI, Tableau, Plotly, Matplotlib
- Engineering Tools — Git, Jupyter, Docker, Linux

Use blue interactive text and black explanatory text. Keep this section compact.

### Selected projects

- Use a two-column desktop grid.
- Target project images near a 2:1 to 2.25:1 ratio.
- Use 12–16px image radii.
- Do not wrap each project in a surfaced card.
- Put the title and concise outcome below the image.
- Use quiet inline metadata for technology, year, and verified results.
- Make the entire item a valid link.
- Only show `Live`, `Repository`, or `Case study` when a corresponding URL exists.
- Include Flight Fare Prediction, House Price Prediction, Data Analysis Dashboard, and the interactive ML Dashboard if these are genuinely distinct items.
- If only three distinct projects remain, use two regular items and one wider feature rather than an accidental empty grid cell.

### Expertise accordion

- Small section label: `Expertise`.
- Four full-width rows with hairline separators.
- Row heading target: 36–40px desktop.
- Thin arrow at the right.
- One row open at a time.
- Expanded content contains the relevant skills plus a short explanation of how Aston applies them.
- Use actual buttons with `aria-expanded`, keyboard support, and visible focus.

### About, education, and experience

- Use a reference-like story strip with a small left label, central biography, and right-side résumé/About action.
- Reduce the current biography to two polished paragraphs.
- Include Karnataka, India as secondary profile metadata.
- Add minimalist rows for:
  - M.Sc. Data Science, Kristu Jayanti College, Bengaluru, second year and currently pursuing
  - BCA, Rosary College, 81%, 2025
  - Professional experience, internships, freelance work, or research after Aston provides it
- Do not retain four large statistic cards.
- Place verified performance metrics beside the projects they belong to.

### GitHub and technical proof

- Preserve `@ashhcowork77` and its valid profile link.
- Use a compact editorial band or quiet contribution panel.
- Do not use hard-coded repository, star, follower, or following counts unless they are reliably refreshed.
- If the contribution graph remains, make it visually quiet and horizontally usable on mobile.

### Contact and footer

- Use a hard white-to-black section transition.
- Suggested headline: `Let's build something useful together`.
- Primary pale pill opens `mailto:astonajoy77@gmail.com` unless a real form endpoint is supplied.
- Put Email, GitHub, and LinkedIn as text links on the right.
- Keep the copyright low in muted gray.
- Do not retain a form that simulates success without sending a message.

## 7. Design system

### Typography

Primary recommendation: Manrope through `next/font`.

- Navigation and eyebrow: 15–16px, weight 500
- Body: 16–18px, line-height 1.5–1.6
- Project title: 24px/34px, weight 500
- Accordion row: 36–40px, weight 500
- Hero: use the reference's measured 40px/56px as the baseline; allow up to 56px on wider screens if Aston's copy requires it
- Closing statement: 56–64px, approximately 1.2 line-height
- Mobile hero: 36–40px
- Avoid 700–800 weights except for the small AR mark
- Keep important editorial lines around 24–34 characters where possible

### Colour

- Page: `#FFFFFF`
- Primary text: `#000000`
- Secondary text: approximately `#969696`
- Supporting text: approximately `#666666`
- Pale controls: `#F0F0F0`
- Dividers: `#E5E5E5`
- Footer: `#000000`
- Footer text: `#FFFFFF`
- Link/accent blue: approximately `#0099FF`
- Existing lime may remain only as a very small data or status accent if Aston requests it

### Layout and spacing

- Maximum content width: approximately 1280px
- Desktop gutters: 80px
- Tablet gutters: 40px
- Mobile gutters: 20–24px
- Desktop section rhythm: 128–180px
- Tablet section rhythm: 88–120px
- Mobile section rhythm: 64–88px
- Spacing scale: 4, 8, 16, 24, 32, 48, 64, 96, 128
- Buttons: 56–58px high, 32px horizontal padding, full radius
- Use borders primarily for dividers, focus states, and inputs rather than decoration

## 8. Motion and interaction

- Hero elements reveal in a restrained 60–90ms stagger.
- Prefer clipped line reveals or a 16–20px rise over large lateral slides.
- Section reveals use 500–700ms opacity and small vertical movement, once per section.
- Project hover: image zoom around 1.025–1.04, subtle title emphasis, optional arrow reveal.
- Do not lift cards or add large shadows.
- Primary black button may shift toward `#464646` on hover, matching the observed reference behavior.
- Arrow icons move only 2–3px.
- Accordion animation target: 280–360ms with height, opacity, and arrow rotation.
- Touch layouts must not rely on hover to expose important content.
- Under `prefers-reduced-motion`, disable nonessential reveals, stagger, smooth scrolling, and parallax-like effects.

## 9. Responsive behavior

### Desktop, 1200px and above

- 80px gutters
- Two-column project grid
- Split hero with supporting visual at the right
- Multi-column story/footer layouts

### Tablet, 768–1199px

- 40px gutters
- Retain two project columns where readable
- Move the hero visual closer to or below the main statement
- Reduce or collapse secondary navigation links
- Use explicit tablet rules; do not rely only on the current 768px breakpoint

### Mobile, below 768px

- 20–24px gutters
- Single-column flow
- Left-aligned hero with supporting visual beneath the statement
- Stacked or safely wrapped action pills
- Full-width project items
- Accordion headings around 28–32px
- Vertical education/experience list
- Stacked footer content
- Minimum 44px interactive targets

Test at 1440, 1024, 768, 390, and 320px, plus 200% browser zoom.

## 10. Existing content mapping

- Aston Rodriguez → wordmark and hero
- M.Sc. Data Science Student and ML & Product Builder → hero eyebrow and metadata
- Current introduction → rewritten hero supporting statement
- Existing three projects → Selected Work
- Interactive `/dashboard` → work item and preserved route
- Skill categories → capabilities preview and expertise accordion
- Existing biography → About/story strip
- Karnataka, India → profile metadata
- M.Sc. and BCA → education rows
- GitHub username/activity → technical proof band
- Email, GitHub, and LinkedIn → footer
- Theme preference → secondary control if retained
- Current contact form → real endpoint or direct email CTA

## 10A. Authoritative project library

Treat `D:\Development` as the authoritative library of Aston's portfolio-eligible work. Inspect both `D:\Development\PROJECTS` and `D:\Development\WORK` before selecting featured projects.

Initial candidates discovered during the read-only inventory include:

- AI Trading Assistant — React/FastAPI architecture for market analysis, AI reasoning, risk management, portfolio tools, and paper/execution workflows
- Real Estate Agent App — full-stack real-estate platform with Payload CMS, Supabase/Postgres, property comparison, saved properties, lead management, analytics, WhatsApp flows, SEO, and deployment work
- Real Estate SaaS — related full-stack Payload/Next.js real-estate product and production debugging work
- French Learning App — Next.js 16 learning product using sentence mining, spaced repetition, AI-generated audio, review sessions, and progress tracking
- Hospedaria Venite — real hospitality website built with Astro, responsive images, structured content, maps, and low-JavaScript delivery
- 3D DAIC — Next.js/React Three Fiber interactive 3D website
- Malaika Flipbook — deployed interactive 3D page-turn viewer with touch, keyboard, audio, fullscreen, responsive modes, and dark mode
- Shaxtti Bar & Kitchen — multi-page hospitality website with reservation/WhatsApp funnel, gallery, events, and responsive interactions
- Additional website experiments and client projects under `site`, `tattoo`, `SKE2`, `SKELETRON MUSIC`, `hospventi`, and related folders

Do not assume every folder is equally finished. For each candidate, verify:

- It runs or has a valid deployed result
- Aston's contribution and ownership are clear
- The work contains enough real functionality to describe accurately
- Screenshots can be captured without exposing private/customer data
- Any repository or demo link is safe and intended to be public
- Claims can be supported by the source and project documentation

Select approximately four to six strongest projects for the final portfolio. Prefer depth and verified outcomes over filling the grid. The old Flight Fare, House Price, and Power BI entries are not mandatory if stronger real work from `D:\Development` replaces them.

## 11. Existing issues that must not be hidden

- Project URLs are currently `#`.
- Project status is shown as `Live` without valid destinations.
- Project visuals are generic Unsplash photographs.
- Contact submission is simulated.
- Dashboard predictions are demo calculations in client code.
- Some GitHub figures are hard-coded.
- Professional experience content is missing.
- There is no reduced-motion handling.
- The local source and deployed output differ.

Do not present simulated or incomplete functionality as production-ready.

## 12. Asset requirements

Required:

- Real Flight Fare Prediction screenshot
- Real House Price Prediction screenshot
- Real Power BI/Data Analysis Dashboard screenshot
- Interactive `/dashboard` screenshot
- Correct project repository/demo/case-study URLs
- Updated résumé PDF
- Experience, internship, freelance, or research history
- Verified project years, metrics, and status

Recommended:

- Clean portrait or profile image
- Existing AR wordmark asset, if one exists
- Social/Open Graph image
- Proper favicon
- One-sentence outcome for each project

Project images should be at least 1600px wide and prepared near a 2:1 ratio.

## 13. Implementation and verification phases

1. Reconcile local source with the canonical repository/deployed commit.
2. Validate content, links, claims, and functionality.
3. Centralize portfolio content into typed data where practical.
4. Establish typography, colour, spacing, layout, focus, and responsive tokens.
5. Implement the static homepage composition.
6. Add navigation, accordion, hover, reveal, and reduced-motion behavior.
7. Restyle the dashboard without breaking its controls.
8. Run responsive, keyboard, focus, contrast, zoom, and screen-reader-oriented checks.
9. Run lint and production build.
10. Compare reference and implementation screenshots at identical viewports and correct visible mismatches.
11. Check every internal and external link.
12. Deploy only after Aston explicitly approves the completed local result.

## 14. Risks

- The local/deployed divergence may cause valid work to be overwritten.
- The visual target is Framer-generated and some motion may require interpretation.
- Close visual matching must not copy the reference creator's content, branding, or assets.
- Missing real project assets will materially reduce credibility and fidelity.
- The light-first direction differs from the current dark-first identity.
- Large images and animation can damage mobile performance without careful sizing.
- Accessibility cannot be confirmed from screenshots alone.
- Simulated forms and predictions require honest labeling or real integrations.

## 15. Final acceptance criteria

- The result is immediately identifiable as Aston Rodriguez's portfolio.
- It is visually close to the reference in composition, typography, spacing, project proportions, controls, transitions, and overall calm editorial atmosphere.
- No reference creator content, branding, assets, links, or biography remains.
- Every project CTA has a valid destination or is clearly disabled/omitted.
- Contact behavior is honest and functional.
- Dashboard functionality remains available and accurately described.
- Desktop, tablet, mobile, keyboard, reduced-motion, and zoom states work.
- No console errors, lint errors, broken links, or production-build failures remain.
