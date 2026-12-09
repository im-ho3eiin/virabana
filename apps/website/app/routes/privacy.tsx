import { Container, PageIntro } from "../components/ui";

const sections = [
  { title: "وضعیت نسخه فعلی", text: "این وب‌سایت در فاز اول به سرویس ثبت درخواست یا ذخیره‌سازی سروری متصل نیست. فرم‌ها فقط تجربه رابط کاربری را به‌صورت محلی شبیه‌سازی می‌کنند و اطلاعات واردشده برای پیگیری ارسال نمی‌شود." },
  { title: "اطلاعاتی که وارد می‌کنید", text: "از وارد کردن اطلاعات حساس، اسناد هویتی یا جزئیاتی که برای نمایش فرم لازم نیستند خودداری کنید. درخواست‌های نمایشی پس از پایان نشست مرورگر در سامانه‌ای ثبت نمی‌شوند." },
  { title: "فناوری‌های مرورگر", text: "زیرساخت میزبان ممکن است اطلاعات فنی درخواست‌ها را مطابق تنظیمات خود پردازش کند. مدت نگهداری و دامنه این داده‌ها در این نسخه مشخص نشده است." },
  { title: "نسخه عملیاتی آینده", text: "نوع داده‌های پردازش‌شده، مبنای پردازش، مدت نگهداری، ارائه‌دهندگان زیرساخت و روش تماس درباره داده‌ها باید پس از تعیین پیاده‌سازی واقعی، با بررسی حقوقی تکمیل شوند." },
];
export default function Privacy() {
  return <><PageIntro eyebrow="حریم خصوصی / 06" title="داده‌ها، با وضوح و مسئولیت." text="این متن پایه برای نسخه نمایشی فاز اول تهیه شده است و سیاست حریم خصوصی نهایی یا تأییدشده حقوقی نیست." crumbs={[{ label: "خانه", to: "/" }, { label: "حریم خصوصی" }]} /><section className="privacy-page"><Container className="privacy-grid"><aside className="privacy-sidebar"><span className="eyebrow">نسخه نمایشی</span><p>بازبینی حقوقی پیش از استفاده عملیاتی لازم است.</p><span className="privacy-date">بازبینی: ۹ دسامبر ۲۰۲۶</span></aside><div className="privacy-sections">{sections.map((section, index) => <article key={section.title}><span className="large-index" dir="ltr">0{index + 1}</span><div><h2>{section.title}</h2><p>{section.text}</p></div></article>)}<div className="legal-review-note"><strong>نیازمند بررسی حقوقی</strong><p>هر توضیح وابسته به ابزارهای تحلیلی، میزبانی، پردازش اطلاعات تماس یا گردش درخواست‌ها باید با پیاده‌سازی واقعی تطبیق داده شود.</p></div></div></Container></section></>;
}