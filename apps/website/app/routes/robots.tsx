export function loader() {
  return new Response("User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: /sitemap.xml\n", { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}