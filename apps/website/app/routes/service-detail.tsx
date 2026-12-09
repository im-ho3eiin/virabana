import { data, Link } from "react-router";
import { ArrowUpLeft, MoveLeft } from "lucide-react";
import type { Route } from "./+types/service-detail";
import { Container, CTASection, Disclosure, PageIntro } from "../components/ui";
import { services } from "../data/content";

export async function loader({ params }: Route.LoaderArgs) {
  const service = services.find((item) => item.slug === params.slug);
  if (!service) throw data("خدمت موردنظر پیدا نشد.", { status: 404 });
  return { service };
}
export function meta({ loaderData }: Route.MetaArgs) {
  const service = loaderData?.service;
  return [
    {
      title: service
        ? `${service.title} | خدمات ویرا‌بنا`
        : "جزئیات خدمات | ویرا‌بنا",
    },
    {
      name: "description",
      content:
        service?.summary ??
        "شرح حوزه خدمات و محدوده پیشنهادی همکاری با ویرا‌بنا.",
    },
  ];
}
export default function ServiceDetail({ loaderData }: Route.ComponentProps) {
  const { service } = loaderData;
  return (
    <>
      <PageIntro
        eyebrow={service.eyebrow}
        title={service.title}
        text={service.summary}
        crumbs={[
          { label: "خانه", to: "/" },
          { label: "خدمات", to: "/services" },
          { label: service.shortTitle },
        ]}
      />
      <section className="detail-content">
        <Container className="detail-grid">
          <aside className="detail-aside">
            <span className="eyebrow">محدوده پیشنهادی</span>
            <p>
              شرح نهایی و امکان انجام هر مورد پس از بررسی پروژه مشخص می‌شود.
            </p>
            <Link className="text-link" to="/estimate">
              درخواست مشاوره <ArrowUpLeft size={16} />
            </Link>
          </aside>
          <div className="detail-main">
            <h2>شناخت نیاز، پیش از تعریف راه‌حل.</h2>
            <p>{service.description}</p>
            <h3>موارد قابل بررسی</h3>
            <ul className="scope-list">
              {service.scope.map((item, index) => (
                <li key={item}>
                  <span dir="ltr">0{index + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="service-faq">
              <h3>پرسش‌های آغازین</h3>
              <Disclosure items={service.faqs} />
            </div>
          </div>
        </Container>
      </section>
      <section className="related-services">
        <Container>
          <Link className="back-link" to="/services">
            <MoveLeft size={17} /> بازگشت به همه خدمات
          </Link>
        </Container>
      </section>
      <CTASection title="محدوده هر پروژه را با هم روشن کنیم." />
    </>
  );
}
