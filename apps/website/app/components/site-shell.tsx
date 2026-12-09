import { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpLeft, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router";
import { BrandLogo } from "./brand-logo";
import { siteConfig } from "../config/site";

const navigation = [
  { to: "/about", label: "درباره ما" },
  { to: "/services", label: "خدمات" },
  { to: "/projects", label: "پروژه‌ها" },
  { to: "/process", label: "فرآیند" },
  { to: "/journal", label: "مجله" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname, location.search]);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);
  return <header className="site-header">
    <div className="header-inner">
      <BrandLogo />
      <nav className="desktop-nav" aria-label="ناوبری اصلی">{navigation.map((item) => <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>{item.label}</NavLink>)}</nav>
      <Link className="button button-dark header-cta" to="/estimate">درخواست مشاوره <ArrowUpLeft size={16} aria-hidden="true" /></Link>
      <button className="icon-button menu-toggle" type="button" aria-label={open ? "بستن منو" : "باز کردن منو"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>{open ? <X size={21} /> : <Menu size={21} />}</button>
    </div>
    <div className={`mobile-menu ${open ? "is-open" : ""}`} id="mobile-navigation" hidden={!open}>
      <nav aria-label="ناوبری موبایل">{navigation.map((item, index) => <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? "mobile-link active" : "mobile-link"}><span className="latin-index" dir="ltr">0{index + 1}</span>{item.label}<ArrowDownLeft size={17} aria-hidden="true" /></NavLink>)}<Link className="mobile-link mobile-estimate" to="/estimate">درخواست مشاوره پروژه <ArrowUpLeft size={17} /></Link><Link className="mobile-link" to="/contact">تماس با ما <ArrowUpLeft size={17} /></Link></nav>
    </div>
  </header>;
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main"><div className="footer-brand"><BrandLogo variant="reverse" /><p>رویکردی روشن به بازسازی و اجرای فضا.</p><p className="footer-area">محدوده خدمت: {siteConfig.serviceArea}</p></div>
      <div className="footer-links"><div><span className="footer-label">دسترسی</span><Link to="/about">درباره ما</Link><Link to="/services">خدمات</Link><Link to="/projects">پروژه‌ها <span className="demo-inline">نمایشی</span></Link><Link to="/process">فرآیند همکاری</Link></div><div><span className="footer-label">ارتباط</span><Link to="/estimate">درخواست مشاوره</Link><Link to="/journal">مجله <span className="demo-inline">نمایشی</span></Link><Link to="/contact">تماس با ما</Link><Link to="/privacy">حریم خصوصی</Link></div></div>
    </div><div className="footer-bottom"><span>© ویرا‌بنا</span><span>{siteConfig.tagline}</span><span className="demo-inline">نسخه نمایشی فاز اول</span></div>
  </footer>;
}