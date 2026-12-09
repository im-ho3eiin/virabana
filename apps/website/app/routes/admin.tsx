import { Link } from "react-router";
import { ArrowUpLeft, LockKeyhole } from "lucide-react";
import { Container } from "../components/ui";

export default function AdminDeferred() {
  return <section className="admin-deferred"><Container><span className="admin-icon"><LockKeyhole /></span><span className="eyebrow">درگاه مدیریت</span><h1>پنل مدیریت در فاز دوم ارائه می‌شود.</h1><p>این مسیر در فاز اول فقط وضعیت پروژه را اعلام می‌کند و هیچ قابلیت مدیریتی یا احراز هویتی ندارد.</p><Link className="button button-dark" to="/">بازگشت به وب‌سایت <ArrowUpLeft size={16} /></Link></Container></section>;
}