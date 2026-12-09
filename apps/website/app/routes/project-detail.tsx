import { useEffect, useState } from "react";
import { data, Link } from "react-router";
import { ArrowUpLeft } from "lucide-react";
import type { Route } from "./+types/project-detail";
import { Gallery } from "../components/gallery";
import { Container, CTASection, PageIntro } from "../components/ui";
import { projects } from "../data/content";

export async function loader({ params }: Route.LoaderArgs) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) throw data("مورد نمایشی پیدا نشد.", { status: 404 });
  return { project };
}
export function meta({ loaderData }: Route.MetaArgs) {
  const project = loaderData?.project;
  return [
    {
      title: project
        ? `${project.title} | پروژه نمایشی ویرا‌بنا`
        : "مطالعه موردی نمایشی | ویرا‌بنا",
    },
    {
      name: "description",
      content:
        project?.summary ?? "محتوای نمایشی برای نمایش ساختار صفحه پروژه.",
    },
    { name: "robots", content: "noindex, nofollow" },
  ];
}
export default function ProjectDetail({ loaderData }: Route.ComponentProps) {
  const { project } = loaderData;
  const [imageError, setImageError] = useState(false);
  useEffect(() => {
    if (!imageError) return;
    const timer = window.setTimeout(() => setImageError(false), 6000);
    return () => window.clearTimeout(timer);
  }, [imageError]);
  return (
    <>
      <PageIntro
        eyebrow={`مورد نمایشی / ${project.categoryLabel}`}
        title={project.title}
        text={project.summary}
        crumbs={[
          { label: "خانه", to: "/" },
          { label: "پروژه‌ها", to: "/projects" },
          { label: project.title },
        ]}
      />
      <section className="project-detail">
        <Container>
          <div className="demo-banner">
            <span className="demo-banner-mark" aria-hidden="true">
              i
            </span>
            <p>
              این صفحه به‌طور کامل نمایشی است. تصاویر و شرح این مورد به پروژه‌ای
              اجراشده توسط ویرا‌بنا اشاره نمی‌کنند.
            </p>
          </div>
          <div className="project-facts">
            <div>
              <span>دسته</span>
              <b>{project.categoryLabel}</b>
            </div>
            <div>
              <span>محدوده</span>
              <b>{project.location}</b>
            </div>
            <div>
              <span>وضعیت محتوا</span>
              <b>نمونه نمایشی</b>
            </div>
          </div>
          <Gallery images={project.images} />
          <div className="project-description">
            <span className="eyebrow">یادداشت مورد</span>
            <div>
              {project.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <Link className="text-link" to="/projects">
                بازگشت به فهرست <ArrowUpLeft size={16} />
              </Link>
            </div>
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
