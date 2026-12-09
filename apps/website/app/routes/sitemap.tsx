const publicPaths = ["/", "/about", "/services", "/services/building-renovation", "/services/interior-renovation", "/services/commercial-renovation", "/services/building-execution", "/services/interior-design", "/process", "/estimate", "/contact", "/privacy"];
export async function loader({ request }: { request: Request }) {
  const origin = new URL(request.url).origin;
  const entries = publicPaths.map((path) => `<url><loc>${origin}${path}</loc></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}