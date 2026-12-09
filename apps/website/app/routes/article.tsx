import { data, Link } from "react-router";
import { ArrowUpLeft } from "lucide-react";
import type { Route } from "./+types/article";
import { ArticleCard, Container, PageIntro } from "../components/ui";
import { articles } from "../data/content";
export async function loader({ params }: Route.LoaderArgs) {
  const article = articles.find((item) => item.slug === params.slug);
  if (!article) throw data("مقاله پیدا نشد.", { status: 404 });
  return {
    article,
    related: articles.filter((item) => item.slug !== article.slug).slice(0, 2),
  };
}
export function meta({ loaderData }: Route.MetaArgs) {
  const article = loaderData?.article;
  return [
    {
      title: article
        ? `${article.title} | مقاله نمایشی ویرا‌بنا`
        : "مقاله نمایشی | مجله ویرا‌بنا",
    },
    {
      name: "description",
      content: article?.excerpt ?? "محتوای نمایشی برای نمایش ساختار مقاله.",
    },
    { name: "robots", content: "noindex, nofollow" },
  ];
}
export default function Article({ loaderData }: Route.ComponentProps) {
  const { article, related } = loaderData;
  return (
    <>
      <PageIntro
        eyebrow={`مقاله نمایشی / ${article.category}`}
        title={article.title}
        text={article.excerpt}
        crumbs={[
          { label: "خانه", to: "/" },
          { label: "مجله", to: "/journal" },
          { label: "مقاله نمایشی" },
        ]}
      />
      <article className="article-detail">
        <Container>
          <div className="demo-banner">
            <span className="demo-banner-mark">i</span>
            <p>
              محتوای نمایشی، غیرقابل ایندکس؛ این متن جایگزین راهنمایی تخصصی یا
              محتوای تحریریه معتبر نیست.
            </p>
          </div>
          <div className="article-detail-meta">
            <span>{article.category}</span>
            <span>{article.date}</span>
            <span>{article.readTime} مطالعه</span>
          </div>
          <div className="article-hero-image">
            <img
              src={article.image}
              alt="تصویر مرجع نمایشی مقاله"
              width="1600"
              height="1000"
            />
            <span className="image-label">تصویر مرجع / نمونه نمایشی</span>
          </div>
          <div className="article-body">
            <aside>
              <span className="eyebrow">فهرست</span>
              {article.sections.map((section, index) => (
                <a key={section.heading} href={`#section-${index + 1}`}>
                  {section.heading}
                </a>
              ))}
            </aside>
            <div>
              {article.sections.map((section, index) => (
                <section id={`section-${index + 1}`} key={section.heading}>
                  <span className="eyebrow" dir="ltr">
                    0{index + 1}
                  </span>
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                </section>
              ))}
              <div className="article-author-note">
                <span className="demo-badge">محتوای نمایشی</span>
                <p>
                  این مقاله نمونه‌ای برای نمایش قالب است و به نویسنده یا کارشناس
                  مشخصی نسبت داده نمی‌شود.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </article>
      <section className="related-articles">
        <Container>
          <div className="section-topline">
            <div>
              <span className="eyebrow">مطالعه بیشتر / نمایشی</span>
              <h2>موضوعات مرتبط</h2>
            </div>
            <Link className="text-link" to="/journal">
              همه مقاله‌ها <ArrowUpLeft size={16} />
            </Link>
          </div>
          <div className="article-grid">
            {related.map((item, index) => (
              <ArticleCard
                key={item.slug}
                title={item.title}
                category={item.category}
                excerpt={item.excerpt}
                slug={item.slug}
                image={item.image}
                index={index + 1}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
