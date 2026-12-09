import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import { SiteFooter, SiteHeader } from "./components/site-shell";
import { getPageSeo } from "./config/site";
import "./app.css";

export async function loader({ request }: Route.LoaderArgs) {
  return { origin: new URL(request.url).origin };
}

export function meta({ location, loaderData }: Route.MetaArgs) {
  const seo = getPageSeo(location.pathname);
  const origin = loaderData?.origin ?? "";
  const canonical = origin ? new URL(location.pathname, origin).href : location.pathname;
  return [
    { title: seo.title },
    { name: "description", content: seo.description },
    { tagName: "link", rel: "canonical", href: canonical },
    { property: "og:type", content: "website" },
    { property: "og:title", content: seo.title },
    { property: "og:description", content: seo.description },
    { property: "og:url", content: canonical },
    { name: "robots", content: seo.noindex ? "noindex, nofollow" : "index, follow" },
  ];
}

export function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="fa-IR" dir="rtl"><head><meta charSet="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><meta name="theme-color" content="#f1eee7" /><Meta /><Links /></head><body>{children}<ScrollRestoration /><Scripts /></body></html>;
}

export default function App() {
  return <><a className="skip-link" href="#main-content">رفتن به محتوای اصلی</a><SiteHeader /><main id="main-content"><Outlet /></main><SiteFooter /></>;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const status = isRouteErrorResponse(error) ? error.status : 500;
  const heading = status === 404 ? "این مسیر پیدا نشد." : "بارگذاری صفحه انجام نشد.";
  return <html lang="fa-IR" dir="rtl"><head><meta charSet="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>{status === 404 ? "صفحه پیدا نشد | ویرا‌بنا" : "خطا | ویرا‌بنا"}</title><meta name="robots" content="noindex, nofollow" /><Links /></head><body><div className="error-page"><SiteHeader /><main className="error-content"><span className="eyebrow">{status === 404 ? "404 / مسیر ناموجود" : "خطای موقت"}</span><h1>{heading}</h1><p>می‌توانید به صفحه اصلی بازگردید یا خدمات را مرور کنید.</p><div className="button-row"><a className="button button-dark" href="/">صفحه اصلی</a><a className="button button-outline" href="/services">مشاهده خدمات</a></div></main><SiteFooter /></div><Scripts /></body></html>;
}