# Public Sitemap and UX Flows

## Routes

| Route | Purpose | Indexing |
| --- | --- | --- |
| `/` | Brand introduction and service discovery | Public |
| `/about` | Working principles | Public |
| `/services` | Initial service areas | Public |
| `/services/:slug` | Service scope and FAQs | Public |
| `/projects` | Demonstration portfolio structure | noindex |
| `/projects/:slug` | Demonstration case detail and gallery | noindex |
| `/process` | Suggested collaboration stages | Public |
| `/estimate` | Four-step local inquiry demonstration | Public |
| `/journal` | Demonstration journal search and categories | noindex |
| `/journal/:slug` | Demonstration article | noindex |
| `/contact` | Contact information state and local form | Public |
| `/privacy` | Phase 01 privacy baseline | Public |
| `/admin` | Deferred Phase 02 notice | noindex |

Unknown routes render a designed 404 recovery state. Route errors render a general recovery layout. `/sitemap.xml` excludes demonstration content. `/robots.txt` excludes `/admin`.

## Main journeys

- Home → service list → service detail → estimate.
- Home → demonstration projects → gallery detail → estimate.
- Estimate → project details → preferences → contact details → review → local demo completion.
- Contact → validated local message completion.
- Journal → search/category filtering → pagination → article → related articles.
- Mobile menu → public route, with Escape and route-change dismissal.