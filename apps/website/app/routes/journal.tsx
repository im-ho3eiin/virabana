import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Route } from "./+types/journal";
import { ArticleCard, Container, EmptyState, PageIntro } from "../components/ui";
import { articles } from "../data/content";

export async function loader(_: Route.LoaderArgs) { return { articles }; }
const categories = ["همه موضوع‌ها", ...new Set(articles.map((item) => item.category))];
export default function Journal({ loaderData }: Route.ComponentProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [page, setPage] = useState(1);
  const pageSize = 2;
  const filtered = useMemo(() => loaderData.articles.filter((article) => (category === categories[0] || article.category === category) && `${article.title} ${article.excerpt} ${article.category}`.includes(query.trim())), [category, query, loaderData.articles]);
  const pageCount = Math.ceil(filtered.length / pageSize);
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  function updateQuery(value: string) { setQuery(value); setPage(1); }
  function updateCategory(value: string) { setCategory(value); setPage(1); }
  return <><PageIntro eyebrow="مجله / محتوای نمایشی" title="فکر و انتخاب، پیش از اجرا." text="مقاله‌های این صفحه برای نمایش رابط کاربری هستند؛ توصیه فنی یا محتوای تحریریه تأییدشده محسوب نمی‌شوند." crumbs={[{ label: "خانه", to: "/" }, { label: "مجله" }]} /><section className="journal-page"><Container><div className="demo-banner"><span className="demo-banner-mark">i</span><p>تمام مقاله‌ها نمونه نمایشی هستند و برای موتورهای جست‌وجو noindex شده‌اند.</p></div><div className="journal-toolbar"><label className="journal-search"><Search size={18} /><span className="visually-hidden">جست‌وجوی مقاله</span><input type="search" value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="جست‌وجو در موضوع و عنوان" /></label><label className="category-select"><span>دسته‌بندی</span><select value={category} onChange={(event) => updateCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label></div>{visible.length ? <div className="article-grid">{visible.map((article, index) => <ArticleCard key={article.slug} title={article.title} category={article.category} excerpt={article.excerpt} slug={article.slug} image={article.image} index={(page - 1) * pageSize + index + 1} />)}</div> : <EmptyState title="مقاله‌ای با این مشخصات پیدا نشد." text="عبارت یا دسته دیگری را امتحان کنید." />}{pageCount > 1 && <nav className="pagination" aria-label="صفحه‌های مجله">{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} type="button" aria-current={page === number ? "page" : undefined} onClick={() => setPage(number)}>{number.toLocaleString("fa-IR")}</button>)}</nav>}<p className="journal-result-count">نمایش {visible.length.toLocaleString("fa-IR")} از {filtered.length.toLocaleString("fa-IR")} مقاله نمایشی</p></Container></section></>;
}