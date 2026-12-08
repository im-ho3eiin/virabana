# Codex Prompt — Phase 03: QA, Performance, Security, and Production Deployment

Prepare the complete platform for production release. First read `AGENTS.md`, README, all relevant documentation, and the reports from Phases 01 and 02. Do not rewrite the architecture without a documented reason.

## Goals
- Resolve defects and quality gaps
- Optimize performance and SEO
- Perform a security review
- Run end-to-end and browser compatibility tests
- Prepare reproducible production builds and deployment
- Document operations, backup, and recovery

## Performance
- Create production builds and analyze bundles
- Remove unused code and unnecessary dependencies
- Apply route-level code splitting
- Optimize AVIF/WebP images, `sizes`, and `srcset`
- Lazy-load non-critical imagery
- Subset fonts and limit font weights
- Prevent layout shifts
- Configure cache headers for versioned assets
- Measure SSR response time
- Test under mobile network/device throttling

Targets: Lighthouse mobile 90+, LCP ≤2.5s, INP <200ms, CLS <0.1. Report actual measurements honestly. Do not manipulate scores or present targets as guarantees.

## SEO
- Crawl every public route
- Verify unique titles and descriptions
- Verify canonical URLs
- Verify sitemap.xml and robots.txt
- Verify Open Graph and social previews
- Use structured data only for verified real information
- Verify breadcrumbs and internal linking
- Implement 301 redirects for changed slugs
- Set noindex for Admin, previews, and demo content
- Verify SSR HTML and crawlable content
- Prevent thin or doorway pages for Tehran districts

## Security review
Review:
- Dependency vulnerabilities
- Security headers and a suitable Content Security Policy
- Cookie flags
- CSRF, XSS, SQL injection, and authorization
- Rate limiting and abuse prevention
- File upload validation and path traversal
- Secrets and environment separation
- Production error handling
- Log redaction
- Session invalidation and password reset flow, if implemented
- Direct access to private files
- Backup encryption and restricted access

For every finding, report severity, affected path, impact, and remediation. Critical and high-severity issues must be fixed before release unless an explicit risk acceptance is documented.

## QA
- Playwright E2E on mobile and desktop viewports
- Lead form from submission through CRM visibility
- Article and project publishing workflows
- Role/permission matrix
- Keyboard-only navigation
- Reduced-motion behavior
- RTL, Persian numbers, dates, and text
- 404, 500, empty states, and network failures
- Chromium, Firefox, and WebKit where supported by CI
- Broken links and missing assets

## Deployment design
Write deployment documentation based on the actual hosting capabilities. Do not invent a provider or assume features that have not been verified.

Hosting requirements:
- Node.js LTS and persistent process support
- Reverse proxy and SSL
- Accessible PostgreSQL with backups
- Persistent media storage outside release directories
- Sufficient disk for uploads and derivatives
- Controlled migration execution
- Logs and restart policy
- Health checks and basic monitoring
- Cron/scheduled jobs only if the application actually needs them

Deployment runbook:
1. Run `npm ci`
2. Run tests and build in CI/local environment
3. Run migrations in a controlled step
4. Transfer required artifacts
5. Configure environment variables on the host
6. Restart services safely
7. Run health checks
8. Run smoke tests
9. Document rollback

Never place `.env`, database dumps, private uploads, or unnecessary source files in the public web root.

## Backup and recovery
- Define database backup schedule
- Define media backup schedule
- Define retention policy
- Store backups separately and securely
- Test restore procedures periodically
- Document a recovery runbook
- State ownership and frequency. Do not claim an untested backup is reliable.

## Acceptance criteria
- All required builds and tests pass.
- No unresolved critical/high issue remains without documented risk acceptance.
- Main forms and CRM workflows work end-to-end.
- Technical SEO baseline is complete.
- Deployment is reproducible from the documentation.
- Secrets are absent from the repository and client bundles.
- Rollback and backup/restore procedures are documented.
- No fabricated projects or demo data are published as real content.

## Deliverables
- QA and security reports
- Lighthouse and Core Web Vitals reports, where measurement is possible
- Production build
- Deployment runbook
- Backup and recovery runbook
- `docs/PHASE-03-REPORT.md`
- Final, accurate README

At the end, clearly distinguish what was actually tested, what still requires access to the hosting account/domain, and what remains incomplete. Never claim successful deployment unless it was actually deployed and verified.
