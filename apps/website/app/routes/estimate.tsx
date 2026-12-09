import { Container, PageIntro } from "../components/ui";
import { EstimateForm } from "../components/forms";

export default function Estimate() {
  return <><PageIntro eyebrow="درخواست مشاوره / 04" title={<>پروژه را از نقطه<br />شروعش بشناسیم.</>} text="اطلاعات اولیه به ساختن یک گفت‌وگوی دقیق‌تر کمک می‌کند. در این نسخه هیچ قیمت یا برآورد هزینه‌ای تولید نمی‌شود." crumbs={[{ label: "خانه", to: "/" }, { label: "درخواست مشاوره" }]} /><section className="estimate-page"><Container className="estimate-grid"><aside className="estimate-aside"><span className="eyebrow">پیش از شروع</span><h2>هرچه می‌دانید، کافی است.</h2><p>اگر بعضی جزئیات هنوز مشخص نیست، گزینه مناسب را انتخاب کنید یا یادداشت کوتاهی بنویسید.</p><div className="estimate-aside-note"><span className="note-rule" /><p>این فرم نمایشی است و داده‌ها به سرور یا تیمی ارسال نمی‌شوند.</p></div></aside><EstimateForm /></Container></section></>;
}