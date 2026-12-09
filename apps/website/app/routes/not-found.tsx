import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { ArrowUpLeft } from "lucide-react";
import { Container } from "../components/ui";
export function meta() { return [{ title: "صفحه پیدا نشد | ویرا‌بنا" }, { name: "robots", content: "noindex, nofollow" }]; }
export function loader() { throw new Response("Not Found", { status: 404 }); }
export default function NotFoundRoute() { return null; }
export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return <section className="not-found-page"><Container><span className="error-code" dir="ltr">{notFound ? "404" : "!"}</span><span className="eyebrow">{notFound ? "مسیر ناموجود" : "خطای موقت"}</span><h1>{notFound ? "این صفحه در این مسیر نیست." : "بارگذاری این مسیر انجام نشد."}</h1><p>به صفحه اصلی بازگردید یا خدمات را مرور کنید.</p><div className="button-row"><Link className="button button-dark" to="/">صفحه اصلی <ArrowUpLeft size={16} /></Link><Link className="button button-outline" to="/services">مشاهده خدمات <ArrowUpLeft size={16} /></Link></div></Container></section>;
}