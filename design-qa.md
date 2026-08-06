# Design QA — Aston Rodriguez Portfolio

## Comparison target

- Source: `https://interactive-influence-024773.framer.app/`
- Implementation: `http://localhost:4173/`
- Primary comparison viewport: 1280 × 720
- Compared states: hero, project grid, expertise accordion, about/education transition, footer, and ML dashboard

## Fidelity review

- **Typography:** Manrope is used throughout. The hero, section headings, project titles, muted secondary copy, and footer follow the reference's medium-weight editorial hierarchy and compact letter spacing.
- **Layout and spacing:** The implementation matches the reference's 80px desktop page margins, long white hero, two-column project grid, hairline accordion rows, spacious section cadence, and oversized black footer.
- **Color and surfaces:** The visible system is restricted to white, black, `#969696`, `#666666`, `#f0f0f0`, and `#e5e5e5`, matching the reference. The former dark theme, colored gradients, glows, rounded portfolio cards, and neon accents were removed.
- **Imagery:** Every project uses a real screenshot or source photograph from Aston's work. No Unsplash placeholders, CSS illustrations, fake dashboards, or copied reference assets remain.
- **Icons:** Interface icons use one Phosphor icon family with regular stroke weight.
- **Motion:** Hero elements reveal with restrained vertical easing; sections reveal on entry; project imagery scales subtly on hover; accordion arrows rotate; buttons and links use short tonal transitions. Reduced-motion preferences are respected.
- **Responsive behavior:** Desktop uses the reference's two-column editorial composition. Tablet tightens the hero and content columns. Mobile switches to one column, reduces display scale, keeps 52px controls, exposes project-link buttons without hover, and stacks education/footer content without overflow.

## Functional review

- In-page hero links navigate to Work and About.
- All eight project cards point to verified public repositories or verified live deployments.
- The unresolved `3ddaic.com` domain is intentionally not linked; the verified GitHub repository is used instead.
- Expertise rows expand through semantic controls.
- Email, GitHub, LinkedIn, and dashboard links are present.
- Both dashboard prediction interactions remain functional; the flight prediction flow was exercised successfully in-browser.
- Browser console contained no application errors.
- `npm run lint` passes with zero warnings or errors.
- `npm run build` passes and statically generates `/` and `/dashboard`.

## Accessibility review

- Semantic headings, landmarks, labels, summaries, external-link labels, alt text, a skip link, visible keyboard focus, and reduced-motion handling are present.
- Text/background contrast follows black/gray-on-white and white/gray-on-black combinations used by the reference.
- Mobile targets retain practical tap sizes.

## Result

final result: passed
