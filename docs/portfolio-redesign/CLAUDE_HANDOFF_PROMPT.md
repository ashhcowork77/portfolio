# Claude Handoff Prompt

Copy everything below the divider into Claude while working in this repository.

---

You are working in the existing Aston Rodriguez portfolio repository.

Repository path:

`D:\Development\PROJECTS\portfolio-main`

Current deployed portfolio:

https://portfolio-gules-mu-16.vercel.app/

Future visual reference:

https://interactive-influence-024773.framer.app/

Authoritative library of Aston's portfolio-eligible work:

`D:\Development`

## Your assignment

Prepare the repository's technical and content foundation so a later Codex session can complete the high-fidelity visual redesign.

Do not attempt to invent or finish the final visual design. Do not deploy. Do not copy the reference creator's content, branding, imagery, links, biography, resources, or services.

## Mandatory reading before changes

Read these files completely:

1. `AGENTS.md`
2. `docs/portfolio-redesign/README.md`
3. `docs/portfolio-redesign/REDESIGN_SPEC.md`
4. `docs/portfolio-redesign/CONTENT_ASSET_CHECKLIST.md`
5. Relevant current Next.js 16 documentation under `node_modules/next/dist/docs/`

This project uses a Next.js version with breaking changes. Do not rely on generic or older Next.js knowledge when the bundled documentation differs.

## Important repository fact

This folder is the correct Aston Rodriguez portfolio codebase, but it does not match the exact deployed source state.

Known differences include:

- The deployed hero has the large Aston Rodriguez heading and availability indicator; local `Hero.tsx` does not render them.
- Local hero CSS still contains styles for missing hero elements.
- The deployed project section uses a desktop grid while local CSS specifies a vertical list.
- The deployed GitHub section contains a contribution graph that is absent from local `GithubStats.tsx`.
- This folder currently has no `.git` metadata.

Treat reconciliation as the first task. Do not overwrite potentially newer production behavior blindly.

## Phase A: inspect and report

Before editing:

1. Inspect all relevant source files, routes, components, styles, and assets.
2. Compare local content and functionality with the deployed homepage and `/dashboard`.
3. Identify every meaningful local-versus-deployed mismatch.
4. Determine whether a canonical Git repository or Vercel-linked source can be recovered from information available to you. Do not guess.
5. Inventory all internal links, external links, project URLs, image URLs, form behavior, dashboard behavior, hard-coded statistics, and content claims.
6. Check the workspace for existing user changes and preserve them.
7. Inspect `D:\Development\PROJECTS` and `D:\Development\WORK` for Aston's completed work. Build a factual project inventory with project name, purpose, stack, completion state, available screenshots, Git remote, live URL, and evidence of Aston's contribution.
8. Recommend four to six strongest portfolio projects. Do not assume the three projects currently hard-coded in the portfolio must remain.

Give Aston a concise reconciliation report before any broad rewrite if the correct source baseline remains ambiguous.

## Phase B: permitted foundation work

Proceed only with changes that do not require unresolved content or design decisions.

Permitted work:

- Reconcile source files after establishing which version is authoritative.
- Preserve the current homepage and `/dashboard` behavior.
- Centralize repeated portfolio content into a typed data structure where this reduces inconsistency.
- Replace the placeholder project dataset with verified real projects from `D:\Development` only after the final project selection is supported by evidence or confirmed by Aston.
- Replace misleading internal placeholders only when valid destinations are known.
- Remove or relabel `Live` states only when evidence shows they are inaccurate.
- Make simulated contact and dashboard behavior clearly described in code/content, or connect real functionality only if Aston supplies the endpoint/integration details.
- Correct clearly broken semantic HTML, missing accessible names, keyboard behavior, or focus behavior without redesigning the page.
- Add `prefers-reduced-motion` safety where it can be done without changing the future visual direction.
- Clean up obsolete or contradictory code only after proving it is unused and not part of the desired deployed state.
- Update documentation so the next designer understands the authoritative source and remaining decisions.

Do not fabricate project URLs, metrics, experience, screenshots, testimonials, employers, clients, or credentials.

## Work that must wait for Codex visual implementation

Unless Aston explicitly expands your assignment, do not complete these items:

- Final typography or font selection
- Final colour palette
- Final navigation composition
- Final hero layout
- Final project-card layout
- Final accordion styling
- Final footer styling
- Final motion choreography
- New AI-generated visual assets
- Pixel matching against the Framer reference
- Deployment

You may preserve or stabilize existing styling, but do not turn the site into a different visual direction that the later redesign must undo.

## Content and functionality requirements

Preserve:

- Aston Rodriguez
- M.Sc. Data Science Student and ML & Product Builder positioning
- Existing projects and technical details
- About information
- Education
- Existing dashboard route and controls
- Skills and technology stack
- GitHub, LinkedIn, email, and contact information
- Theme behavior if it is still required

Known issues that require validation:

- Project links currently use `#`.
- Project cards claim `Live` without destinations.
- Project images are generic Unsplash photos.
- Contact submission simulates success.
- Dashboard predictions are client-side demo calculations.
- Some GitHub statistics are hard-coded.
- Professional experience content has not been provided.

Do not conceal these issues. Fix them only when the necessary source material exists; otherwise document them clearly.

## Engineering expectations

- Follow Next.js 16 App Router guidance from the bundled docs.
- Prefer Server Components for static content.
- Keep Client Components narrow and purposeful.
- Preserve TypeScript quality.
- Avoid unnecessary dependencies.
- Preserve all valid existing behavior.
- Keep changes easy to review.
- Do not modify unrelated files.
- Do not deploy or create external side effects.
- Run proportionate lint/build/tests after authorized code changes.

## Required handoff when finished

Provide:

1. The authoritative source decision and how it was established.
2. A list of every file changed.
3. A summary of content and functionality preserved.
4. A summary of links or claims corrected.
5. Remaining missing assets, links, and decisions.
6. Any local-versus-production differences still unresolved.
7. Lint, build, and test results.
8. Clear instructions for the next Codex session to begin the visual redesign.

Do not deploy. Stop after the foundation work and handoff report.

---
