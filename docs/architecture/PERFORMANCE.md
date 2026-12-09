# Phase 01 Rendering and Performance

React Router Framework Mode SSR is enabled through the installed React Router configuration in `apps/website/react-router.config.ts`. Route loaders provide typed local demonstration data. The server renders page titles, descriptions, canonical URLs, Open Graph metadata, and robots directives.

The three illustrative architectural reference images are stored locally as JPEG files in `apps/website/public/images/`. Their current sizes are approximately 52 KB, 38 KB, and 28 KB. Markup reserves image dimensions, prioritizes the home hero, and lazy-loads supporting images. The current assets do not include responsive image variants or AVIF/WebP encodings. No licensed local Estedad or Inter font files were supplied, so the site uses system fallbacks and avoids additional font requests.

The interface uses CSS transitions and honors reduced-motion preferences. It does not use background video, Three.js, WebGL, or animation libraries. Lighthouse performance targets have not been measured and are not reported as achieved.
