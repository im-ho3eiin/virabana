# VIRABANA

VIRABANA is a premium architectural renovation and construction studio serving Tehran, Iran. This repository contains the Phase 01 Persian-first, RTL public website demonstration. No backend is connected and inquiry forms remain local demonstrations.

## Requirements

- Node.js 22.22 or newer
- npm 11

## Run locally

```bash
npm ci
npm run dev
```

The React Router development server prints its local URL.

## Checks

```bash
npm run typecheck
npm run lint
npm run test
npm run test:e2e
npm run build
```

Playwright uses the configured local Chrome executable. Update `apps/website/playwright.config.ts` if Chrome is installed at a different path.

## Workspace

The public SSR website is in `apps/website`. Its mock content and inquiry repositories are isolated in `app/services/` and typed demonstration records live in `app/data/`. There is no API, database, authentication, CMS, CRM, or administrative application in Phase 01. `/admin` only communicates that the portal is planned for Phase 02.

## Content integrity

No verified company project portfolio, contact phone, email, address, testimonials, credentials, or statistics were provided. Project and journal examples are labeled demonstration content and excluded from indexing. Do not treat illustrative architectural images as VIRABANA work. The privacy page is a baseline requiring legal review before operational use.

## Roadmap

1. Phase 01: Complete and demonstrable frontend.
2. Phase 02: Backend, admin panel, CMS, and CRM.
3. Phase 03: Quality assurance, security, performance, and production deployment.

Do not begin a later phase without explicit authorization.