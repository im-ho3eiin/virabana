import { useMemo, useState } from "react";
import { ArrowUpLeft } from "lucide-react";
import { Link } from "react-router";
import type { Route } from "./+types/projects";
import { Container, EmptyState, PageIntro, ProjectCard } from "../components/ui";
import { projects } from "../data/content";

export async function loader(_: Route.LoaderArgs) { return { projects }; }
const filters = [{ key: "all", label: "همه موارد" }, { key: "residential", label: "مسکونی" }, { key: "commercial", label: "تجاری" }, { key: "execution", label: "اجرا" }] as const;
export default function Projects({ loaderData }: Route.ComponentProps) {
  const [filter, setFilter] = useState<string>("all");
  const visible = useMemo(() => filter === "all" ? loaderData.projects : loaderData.projects.filter((item) => item.category === filter), [filter, loaderData.projects]);
  return <><PageIntro eyebrow="پروژه‌ها / نمونه‌های رابط" title="فضاها و جزئیات." text="هنوز محتوای پروژه واقعی و تأییدشده‌ای برای انتشار در دسترس نیست. موارد این صفحه فقط نمونه نمایشی رابط هستند و پروژه ویرا‌بنا محسوب نمی‌شوند." crumbs={[{ label: "خانه", to: "/" }, { label: "پروژه‌ها" }]} /><section className="projects-listing"><Container><div className="demo-banner"><span className="demo-banner-mark" aria-hidden="true">i</span><p>تمام موارد این فهرست نمونه نمایشی هستند. محتوا و تصاویر به پروژه‌های اجراشده توسط ویرا‌بنا اشاره ندارند.</p></div><div className="filter-bar"><div className="filter-tabs" role="group" aria-label="دسته‌بندی پروژه‌ها">{filters.map((item) => <button className={`filter-tab ${filter === item.key ? "selected" : ""}`} key={item.key} type="button" aria-pressed={filter === item.key} onClick={() => setFilter(item.key)}>{item.label}</button>)}</div><span className="result-count">{visible.length} مورد نمایشی</span></div>{visible.length ? <div className="project-grid project-grid-wide">{visible.map((project) => <ProjectCard key={project.slug} title={project.title} category={project.categoryLabel} summary={project.summary} slug={project.slug} image={project.images[0].src} />)}</div> : <EmptyState title="موردی در این دسته نیست." text="یک دسته دیگر را انتخاب کنید." />}</Container></section><section className="empty-real-projects"><Container className="empty-real-grid"><span className="eyebrow">محتوای تأییدشده</span><div><h2>پروژه واقعی برای نمایش دریافت نشده است.</h2><p>به‌محض فراهم شدن اطلاعات معتبر و مجوز انتشار تصاویر، این بخش می‌تواند میزبان مطالعات موردی واقعی باشد.</p><Link className="text-link" to="/contact">پرسش درباره پروژه‌ها <ArrowUpLeft size={16} /></Link></div></Container></section></>;
}