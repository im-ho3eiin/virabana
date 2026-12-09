# Phase 01 Report

## Scope and rendering

Phase 01 delivers a Persian-first, right-to-left public website using the npm workspace in `apps/website`. React Router Framework Mode renders the public pages with SSR. Admin, backend APIs, authentication, database, CMS, CRM, and production media handling remain outside this phase.

## Public routes

- `/` introduces the studio approach, services, process, illustrative imagery, and consultation flow.
- `/about` presents working principles without unverified biographies or company claims.
- `/services` and `/services/:slug` show the service scope and FAQs from the project brief.
- `/projects` and `/projects/:slug` demonstrate filters, case details, and a keyboard-operable image gallery. All examples are labeled demo content and noindexed.
- `/process` explains the proposed collaboration stages.
- `/estimate` provides a validated four-step local consultation flow. It does not calculate a price or send data to a server.
- `/journal` and `/journal/:slug` provide demo search, category filters, pagination, article navigation, and noindex metadata.
- `/contact` shows only centrally configured, verified contact details and a validated local demo form.
- `/privacy` explains the demo data state and marks production details for legal review.
- Unknown paths and route errors render Persian recovery states. `/admin` is a noindex Phase 02 notice.
- `/robots.txt` and `/sitemap.xml` provide basic technical SEO endpoints.

## Architecture and design

Reusable interface pieces live in `apps/website/app/components`. Route modules live in `apps/website/app/routes`. Typed content and Zod form schemas are separated into `app/data` and `app/schemas`. `MockContentRepository` and `MockInquiryRepository` implement replaceable repository contracts without a production API.

Five editable SVG brand assets cover horizontal, stacked, monochrome, reverse, and icon variants. Design tokens define the palette and typography fallbacks. No licensed local Estedad or Inter fonts or verified project portfolio were supplied. The site therefore uses system font fallbacks and visibly labels local architectural imagery as illustrative demo material.

SSR page metadata includes route-specific titles and descriptions, canonical URLs, Open Graph tags, and robots directives. Demo project and journal routes are excluded from indexing. Image dimensions are reserved, the hero is prioritized, and supporting images are lazy-loaded. Reduced motion is supported.

## Verification results

Commands were run on Node.js 22.23.2 and npm 11.5.2.

- `npm ci` passed from the committed lockfile and installed 376 packages.
- `npm run typecheck` passed.
- `npm run lint` passed.
- `npm test` passed with 2 files and 7 tests.
- `npm run test:e2e --workspace @virabana/website -- --workers=2` passed with 28 tests. Coverage includes public routes, SSR metadata, responsive overflow, keyboard interactions, forms, project and journal controls, reduced motion, and axe checks for serious and critical findings.
- `npm run build` passed for client and SSR server bundles.
- Targeted Prettier formatting checks passed.
- Lighthouse scores and Core Web Vitals were not measured.

## Limitations and Phase 02 handoff

Contact details remain unset until verified. Forms store no data and return demo references. Project and article records are illustrative only. The privacy text requires legal review against the eventual production data flow. Images are local JPEG reference assets without responsive variants. Licensed local fonts were unavailable. Replace mock repository adapters with API adapters in a later phase while preserving the route and form contracts. No Phase 02 implementation is included.
