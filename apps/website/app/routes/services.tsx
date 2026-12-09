import { ArrowUpLeft } from "lucide-react";
import { Link } from "react-router";
import type { Route } from "./+types/services";
import { Container, CTASection, PageIntro } from "../components/ui";
import { services } from "../data/content";

export async function loader(_: Route.LoaderArgs) { return { services }; }
export default function Services({ loaderData }: Route.ComponentProps) {
  return <><PageIntro eyebrow="حوزه‌های خدمات / 02" title="هر پروژه، با محدوده‌ای روشن." text="فهرست اولیه حوزه‌های خدمات بر پایه شرح پروژه است. حضور هر مورد در این صفحه به‌تنهایی به‌معنای تأیید صلاحیت، تعهد تجاری یا امکان انجام پروژه نیست." crumbs={[{ label: "خانه", to: "/" }, { label: "خدمات" }]} /><section className="service-catalog"><Container><div className="catalog-note"><span className="eyebrow">فهرست اولیه / قابل بررسی</span><p>دامنه دقیق خدمات پس از گفت‌وگو و شناخت شرایط ملک تعریف می‌شود.</p></div><div className="service-list service-list-large">{loaderData.services.map((service, index) => <article className="service-row service-detail-row" key={service.slug}><span className="service-row-index" dir="ltr">0{index + 1}</span><div><span className="card-category">{service.eyebrow}</span><h2><Link to={`/services/${service.slug}`}>{service.title}</Link></h2><p>{service.summary}</p></div><Link className="service-arrow-link" to={`/services/${service.slug}`} aria-label={`جزئیات ${service.title}`}><ArrowUpLeft size={20} /></Link></article>)}</div></Container></section><section className="service-image-band"><img src="/images/architectural-reference-3.jpg" alt="تصویر مرجع معماری؛ تصویر پروژه اجراشده نیست" loading="lazy" width="1800" height="760" /><Container><span className="image-label">تصویر مرجع معماری</span></Container></section><CTASection /></>;
}