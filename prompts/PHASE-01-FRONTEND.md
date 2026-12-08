# Codex Prompt — Phase 01: Complete, Demonstrable Frontend

You own Phase 01 of the VIRABANA project. Deliver a complete, polished, demonstrable frontend—not a handful of starter pages or wireframes. The absolute priority is to finish the public website experience, all routes, navigation, responsive behavior, interactions, and internal relationships. Do not build the real backend in this phase. All frontend interactions must work using clearly isolated local mock services and typed demo data so the website can be fully explored before backend development begins.

## 0. Read the references first
Read these files before implementation:
- `AGENTS.md`
- `README.md`
- `docs/PROJECT-BRIEF.md`
- `docs/BRAND-GUIDELINES.md`
- `docs/DECISIONS.md`
- Every file under `assets/brand-reference/`

`virabana-brand-direction.png` is the primary visual reference for the approved palette, overall aesthetic, logo/wordmark relationship, typography, and brand presentation. Do not use it as the final logo asset. Rebuild the mark as clean, editable SVG. `original-vb-logo.png` is a secondary reference for preserving the original VB monogram and tower concept.

If the visual reference and written documents differ, preserve the approved overall visual direction and record any material interpretation in `docs/DECISIONS.md`. Do not arbitrarily redesign the brand or drift away from the reference.

## 1. Goal and definition of done
At the end of this phase:
- Every public route listed below exists and is implemented.
- No important route is an empty page or a generic placeholder.
- All navigation links, CTAs, forms, filters, search controls, tabs, dialogs, and required interactions work.
- All pages are designed and tested for desktop, tablet, and mobile.
- Demo content is isolated in local mock data and clearly identified as demo content.
- The project can be started and explored without a backend.
- Build, typecheck, lint, and Phase 01 tests pass.
- The data/service layer is structured so Phase 02 can replace mock adapters with API adapters without rewriting UI components.

## 2. Technology
- npm workspaces
- Node.js LTS
- React + TypeScript strict mode
- Vite
- Tailwind CSS
- React Router Framework Mode and SSR, configured according to the official documentation for the installed version
- React Hook Form and Zod
- Vitest and Playwright
- GSAP only where necessary; prefer CSS

Verify package compatibility before installing. Pin compatible versions and commit the lockfile. Do not combine configuration patterns from different major versions.

## 3. Visual identity — critical
- Brand: VIRABANA / ویرا‌بنا
- Positioning: Architectural Renovation & Construction Studio
- Style: premium architectural editorial; modern, minimal, precise, warm, and trustworthy
- Logo: preserve the integrated architectural tower and VB monogram; refine its geometry and proportions.
- Derive the visual system from the approved reference:
  - deep navy / obsidian
  - warm limestone / ivory
  - sandstone
  - restrained copper / oxide accent
  - muted borders and surfaces
- Match the reference mood: warm light backgrounds, deep navy, restrained copper details, carefully spaced Latin wordmark, and refined Persian typography.
- Use Estedad for Persian and Inter for Latin where licensed local font files are available. Prefer local WOFF2 and load only necessary weights.
- Produce real editable SVG variants: horizontal, stacked, icon, monochrome, and reverse.
- Build Persian and English wordmarks using real typography, not generated raster lettering.
- Create a simplified small-size mark for favicon and social avatar.

## 4. Routes
Implement all of the following:
- `/`
- `/about`
- `/services`
- `/services/:slug`
- `/projects`
- `/projects/:slug`
- `/process`
- `/estimate`
- `/journal`
- `/journal/:slug`
- `/contact`
- `/privacy`
- a proper not-found route
- visible, designed error boundaries

If an `/admin` route is needed in Phase 01, it may show a clear “Admin portal will be available in Phase 02” page. Do not build the real Admin application in this phase.

## 5. Page requirements

### Home
Header, Hero, brand approach, selected projects, services, process, conversion CTA, and Footer. Include before/after only when valid assets exist; otherwise omit it or clearly identify the material as demo content.

### About
Explain the brand's approach without inventing founding dates, team size, years of experience, credentials, or certifications. Present values and working principles. Only introduce named team members when verified information is provided.

### Services
Service listing, useful categorization/filtering where appropriate, clickable service cards, individual service detail pages, scope descriptions, process, FAQs, and CTAs. Use the initial service list from the project brief. Do not claim unverified qualifications or capabilities.

### Projects
Project grid, useful filters, and detailed project pages with gallery, description, project type, and location information. If real project data has not been supplied, label demo entries conspicuously as “Demo / نمونه نمایشی”. Never imply that demo projects were completed by VIRABANA. Demo pages must be marked noindex.

### Process
A clear, responsive timeline or storytelling layout describing the collaboration process. Do not make unverified time or commercial guarantees.

### Estimate
Build a complete multi-step frontend form with validation, progress indicator, back/next navigation, preserved form state, review step, success state, and a demo reference ID. If valid pricing rules are unavailable, do not invent a quote. Show a clear non-binding explanation or a “being prepared” state. Phase 02 will connect this flow to the API.

### Journal
Article listing, categories, search, article detail, related articles, and pagination or load-more behavior. Demo articles must be clearly labeled and noindex. Do not publish filler text as useful editorial content.

### Contact
All contact details must come from a central configuration module. If verified phone numbers or addresses are unavailable, do not invent them. Implement a validated contact form with a demo success state.

### Privacy
Create a structured baseline privacy page. Mark any details that depend on the actual production data-processing setup as requiring legal review. Do not claim legal compliance that has not been verified.

## 6. Frontend interactions and relationships
The following must actually work:
- Header behavior, mobile menu, and active navigation state
- Every CTA routes to the correct page or section
- Breadcrumbs and appropriate back navigation
- Project and article filters and search
- Pagination or load-more behavior
- Image gallery/lightbox with keyboard controls
- Multi-step estimate form and contact form
- Validation, loading, error, empty, and success states
- FAQ accordion
- Dialog/modal with focus management and Escape handling
- Toast or equivalent feedback where appropriate
- Valid internal and external links; no empty `href`
- Scroll-to-top on route changes where appropriate
- Not-found page and error recovery
- Mock services with controllable delay/error behavior for testing, without pretending that a backend exists

## 7. Data and service layer
- Keep demo data in separate typed modules.
- Do not hardcode content arrays directly inside UI components.
- Define service/repository interfaces.
- Implement Phase 01 `Mock*Service` adapters.
- Name and structure contracts so Phase 02 can replace them with `Api*Service` adapters.
- Every demo record must carry an explicit `isDemo` or equivalent marker.
- Never present fabricated contact details, prices, projects, testimonials, or statistics as real.
- Do not expose fake API endpoints as production endpoints.

## 8. Architecture
Use a feature-based structure and separation of concerns:
- app / routes
- features (home, about, services, projects, process, estimate, journal, contact)
- components
- layouts
- services / repositories
- data / mock
- schemas
- styles / tokens
- assets

Build reusable components where appropriate: Header, Footer, Button, Container, SectionHeading, Card, Breadcrumb, FormField, Dialog, Accordion, Gallery, EmptyState, ErrorState, and LoadingState.

## 9. SEO and accessibility
- Real SSR and metadata present in the initial HTML
- Unique title and description, canonical URL, and Open Graph metadata
- Basic sitemap and robots configuration
- noindex for demo content, previews, and non-public routes
- Semantic HTML and correct heading hierarchy
- Keyboard navigation and visible focus
- Meaningful alt text
- `lang="fa-IR"` and correct RTL direction
- Correct direction handling for Latin fragments
- Adequate contrast and reduced-motion support

## 10. Performance and motion
- No background video
- No Three.js or WebGL
- Preserve native scrolling; no scroll hijacking
- Short, meaningful reveals and transitions
- Very limited parallax, only if it does not harm performance
- Simpler motion on mobile
- Respect `prefers-reduced-motion`
- AVIF/WebP and responsive image sizes
- Appropriate priority for the hero image; lazy-load below-the-fold imagery
- Reserve image dimensions to prevent layout shift
- Optimize font loading
- Dynamic-import non-critical heavy sections
- Use bundle analysis if needed
- Lighthouse mobile 90+, LCP ≤2.5s, INP <200ms, CLS <0.1 are targets, not guarantees. Report measured results honestly.

## 11. Tests and acceptance criteria
- `npm ci` works from the committed lockfile.
- Typecheck, lint, unit tests, and production build pass.
- Playwright covers every major route and critical journey.
- Test mobile and desktop layouts and verify no horizontal overflow.
- Test menu, navigation, filters, gallery, dialogs, forms, validation, and success/error states.
- Test SSR metadata and noindex behavior for demo content.
- Test keyboard navigation and reduced motion.
- No broken links, inert buttons, or unfinished placeholders remain.
- Provide a walkthrough of the complete website and its key user journeys.

## 12. Documentation and handoff
Update:
- README with actual setup/run/build commands
- Brand guidelines and design system
- Sitemap and UX flows
- Architecture and performance documentation
- `docs/PHASE-01-REPORT.md`

The report must include all implemented routes and interactions, actual test commands/results, build status, known issues, and Phase 02 handoff notes.

## Phase boundary
Do not implement the real backend, PostgreSQL, Express API, authentication, CRM, or Admin application in this phase. Prepare only the contracts and mock adapters needed for later integration. The Phase 01 deliverable must be a complete, independently runnable, fully explorable frontend.
