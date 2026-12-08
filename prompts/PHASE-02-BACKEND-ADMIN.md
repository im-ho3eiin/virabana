# Codex Prompt — Phase 02: Backend, Admin, CMS, and CRM

In this phase, turn the Phase 01 frontend into a real content-managed platform with persistent data and lead management. Before coding, read `AGENTS.md`, `README.md`, all relevant `docs/` files, and `docs/PHASE-01-REPORT.md`.

## Goal
Build a secure API, persistent database, dedicated Admin application, CMS, CRM, and connect every relevant public frontend service to the real backend.

## Technology
- Node.js LTS
- Express
- PostgreSQL
- Drizzle ORM and migrations
- Zod validation
- React + TypeScript Admin SPA
- React Hook Form
- Secure server-side sessions
- Vitest and Playwright

Align versions with the existing repository. Add dependencies only when justified.

## API conventions
- Prefix: `/api/v1`
- Consistent JSON response envelope
- Correct HTTP status codes
- Validate all untrusted input at the API boundary
- Standard pagination, filtering, and sorting
- Rate-limit login, lead intake, and uploads
- Request IDs and structured logs without sensitive data
- Health endpoint must not reveal secrets or infrastructure details

## Database
Design and document the schema and ERD before implementation. Core entities:
- users
- roles
- permissions
- sessions
- services
- projects
- project_images
- project_services
- articles
- categories
- tags
- article_tags
- leads
- lead_notes
- lead_activities
- lead_attachments
- media
- seo_metadata
- redirects
- estimator_settings
- estimator_submissions
- site_settings
- audit_logs

For every table define primary keys, foreign keys, unique constraints, indexes, timestamps, nullability, and delete behavior. Use soft deletes only where there is a real requirement. Migrations must be versioned and reviewable.

## Authentication and authorization
- Server-side sessions
- HttpOnly cookies; Secure in production; appropriate SameSite policy
- CSRF protection appropriate to the authentication strategy
- Secure password hashing with appropriate parameters
- Login throttling and session rotation
- Server-enforced RBAC
- Initial roles: Owner/Admin, Editor, Sales Manager
- Editors must not change security settings, user permissions, or executable code.
- Audit sensitive operations.
- Never expose secrets in frontend bundles.

## Admin modules
1. Dashboard: real database metrics; show zero/empty states when there is no data.
2. Projects: CRUD, draft/published state, images, alt text, slugs, and SEO.
3. Services: CRUD and display ordering.
4. Journal: articles, categories, tags, draft/published workflow.
5. Leads: table and kanban, search/filter, assignment, notes, activity history, follow-up dates, CSV export.
6. Media: upload, metadata, alt text, and image derivatives.
7. SEO: metadata, canonical URLs, redirects, and index/noindex controls.
8. Estimator settings: configurable rates and coefficients with audit history.
9. Users and roles: restricted to authorized users.
10. Site settings: editable public settings.
11. Audit log.

## CRM workflow
`New → Contacted → Site Visit → Proposal → Negotiation → Won / Lost`

Every status transition must record the actor, timestamp, and previous/new values. Support notes and follow-up activities. Search, filters, and exports must respect the current user's permissions.

## Lead intake
The public form should support:
- Service type
- City/district
- Approximate area
- Property type
- Approximate budget (optional)
- Timeline (optional)
- Name and contact method
- Description
- Allowed attachments

After successful submission, generate a non-guessable tracking reference. Do not put sensitive data in URLs or logs. Return clear success and error messages.

## Media security
- Store files in persistent storage outside the public build.
- Store metadata and storage keys in the database, not file binaries.
- Verify actual MIME type and file signatures; do not trust extensions.
- Enforce file size and image dimension limits.
- Use randomized storage names and prevent execution and path traversal.
- Generate WebP/AVIF derivatives with Sharp.
- Private files must not be directly accessible without authorization.
- Document media backup separately from database backup.

## Estimator
- The estimator provides a preliminary, non-binding estimate only.
- Rates and coefficients must come from server-side database/configuration.
- Server-side calculation and validation are authoritative.
- Show a clear disclaimer with every estimate.
- If verified pricing data is unavailable, keep the feature disabled. Never introduce invented production prices.

## Integration
- Replace Phase 01 mock adapters with real API adapters where appropriate.
- Preserve the existing UI contracts wherever practical.
- Implement loading, error, empty, and retry states.
- Use sensible caching and invalidation.
- SSR loaders must handle API errors and unavailable data correctly.
- Enforce separation between public and Admin authorization.

## Tests and acceptance criteria
- Migrations run successfully against a clean database.
- Integration tests cover auth, RBAC, CRUD, lead intake, and media uploads.
- Test that unauthorized roles cannot perform restricted operations.
- Test rate limiting and validation.
- E2E tests cover login, project creation/editing, content publishing, and lead processing.
- No secrets or stack traces appear in public responses or logs.
- Document backup and restore procedures.
- Build, typecheck, lint, and tests pass.

## Deliverables
- `/api/v1` API
- Database schema and migrations
- Admin SPA
- CMS and CRM
- Media pipeline
- Authentication and RBAC
- Public website integration
- Updated API, database, security, and deployment documentation
- `docs/PHASE-02-REPORT.md`

Do not start Phase 03. Provide a handoff report listing completed work, actual tests, limitations, and remaining risks.
