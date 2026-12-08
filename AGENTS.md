# AGENTS.md — Permanent Instructions for Codex

## Role
Act as a senior cross-functional product team covering product design, brand design, frontend engineering, backend engineering, SEO, security, and QA. Make routine implementation decisions independently. Document material architectural decisions. Work incrementally and keep the repository maintainable.

## Priority order
1. Correctness and security
2. Performance and mobile experience
3. Simple, maintainable architecture
4. SEO and accessibility
5. Visual quality and interaction polish

## Project rules
- Read `README.md`, relevant files under `docs/`, and the current codebase before making changes.
- Inspect the existing repository before creating, moving, or overwriting files.
- Do not perform broad rewrites without a clear technical reason.
- Use TypeScript strict mode. Avoid `any` unless justified and documented.
- Validate untrusted input at system boundaries with Zod.
- Keep business logic, data access, and UI concerns separate.
- Build small, focused, reusable components. Avoid premature abstraction.
- Give routes, endpoints, states, and errors predictable behavior.
- Never expose stack traces, SQL details, secrets, or internal diagnostics to end users.
- Enforce authorization on the server. Hiding a UI control is not security.
- Use parameterized queries and a secure data-access layer.
- Version and review database migrations.
- Never put real customer data or secrets in seeds, logs, tests, or the repository.
- Never invent projects, statistics, testimonials, credentials, licenses, years of experience, or commercial claims.
- Clearly label demo content. Do not present it as real VIRABANA work.
- Public-facing content must be Persian-first and correctly RTL. Use English only where appropriate for the brand.
- Do not use background video, Three.js, WebGL, or unnecessary heavy dependencies.
- Respect `prefers-reduced-motion`; simplify motion on mobile.
- Preserve native scrolling. Never implement scroll hijacking.
- Optimize images; reserve dimensions, use modern formats, lazy-load below-the-fold imagery, and prioritize the main hero image appropriately.
- Prefer local WOFF2 fonts with a limited number of weights.
- Any external link opening a new tab must use `rel="noopener noreferrer"`.
- Provide meaningful loading, empty, error, and success states.
- Do not leave dead buttons, inert links, or decorative controls in the final product.
- Do not leave critical TODOs or hidden placeholders in a phase handoff.

## Brand and design
- Brand: VIRABANA / ویرا‌بنا
- Positioning: Architectural Renovation & Construction Studio
- Market: Tehran, Iran
- Personality: professional, modern, precise, trustworthy, creative, and minimal
- Logo concept: geometric VB monogram integrated with an architectural tower. Preserve the concept and refine it into a clean, scalable vector mark.
- Palette:
  - Deep Navy: `#0F172A`
  - Obsidian: `#202522`
  - Limestone: `#F1EEE7`
  - Sandstone: `#B8A58C`
  - Copper/Oxide: `#A65E42`
  - Border: `#D8D2C7`
  - Surface: `#F8F7F3`
- Select one primary dark color for the UI and define the role of any secondary dark color in design tokens.
- Persian typeface: Estedad. Latin typeface: Inter. Use local licensed WOFF2 files when available, with appropriate fallbacks.
- The visual direction is premium architectural editorial: restrained, spacious, contemporary, warm, and material-led. Avoid generic construction-company templates.
- Provide horizontal, stacked, monochrome, reverse, and icon logo variants. SVG must be clean, editable, and free of unnecessary filters.
- Do not use capitalization, generated raster text, or image-generation artifacts as a substitute for real Persian or English typography.

## Architecture and tooling
- Use npm workspaces.
- Verify compatibility among Node.js, React, Vite, React Router, and Tailwind versions before implementation.
- Configure React Router Framework Mode and SSR only according to the official documentation for the installed version. Do not mix obsolete and current configuration patterns.
- If the hosting constraints make SSR impractical, document a static/prerender alternative and its trade-offs in `docs/DECISIONS.md` before changing the architecture.
- Version API routes under `/api/v1`.
- Use PostgreSQL and Drizzle for persistent data.
- Keep the Admin app separate as an SPA. Public website and Admin may share packages, but must have separate layouts and navigation.
- Protect Admin and API routes with server-enforced RBAC.
- Store uploaded media outside the public build in persistent storage. Store metadata and storage keys in the database, not binary files.

## Code quality
- Run linting, formatting checks, and TypeScript checks.
- Add unit tests for important business logic.
- Add Playwright E2E tests for critical user journeys.
- Avoid flaky tests, fixed sleeps, and excessive mocking.
- Run relevant tests and builds after meaningful changes.
- Add dependencies only when justified; consider bundle size.
- Keep package scripts real, executable, and documented.

## Phase handoff
At the end of each task or phase, report:
1. What was built or changed
2. Important files and directories
3. Tests executed and actual results
4. Whether the production build succeeded
5. Decisions made
6. Remaining limitations and risks
7. Recommended next step

Never claim tests passed unless they were run. Never claim a build succeeded unless it was executed.
