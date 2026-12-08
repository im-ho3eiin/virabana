# VIRABANA — Digital Platform

وب‌سایت و سامانه مدیریت محتوای شرکت ویرا‌بنا (VIRABANA)، با تمرکز بر بازسازی، طراحی و اجرای پروژه‌های ساختمانی در تهران.

## اهداف محصول
- معرفی حرفه‌ای برند و خدمات
- نمایش پروژه‌های واقعی و مطالعات موردی
- دریافت درخواست مشاوره و برآورد اولیه
- مدیریت محتوا، رسانه‌ها و سرنخ‌های فروش از پنل اختصاصی
- رعایت SEO فنی، دسترس‌پذیری، امنیت و عملکرد مناسب روی هاست کم‌منبع

## اصول غیرقابل مذاکره
1. هیچ پروژه، آمار، نظر مشتری، گواهی، سابقه یا ادعای تجاری ساختگی منتشر نشود.
2. محتوای نمونه باید با برچسب واضح «نمونه نمایشی» یا `Demo content` مشخص شود و در محیط تولید ایندکس نشود.
3. رابط عمومی فارسی و RTL باشد؛ انگلیسی فقط در جاهایی که از نظر برند لازم است.
4. طراحی Mobile-first، سریع، کم‌حجم و بدون ویدیوی پس‌زمینه باشد.
5. هیچ کلید، رمز، توکن یا مقدار محرمانه‌ای وارد مخزن Git نشود.
6. همه بخش‌ها ماژولار و قابل توسعه باشند؛ منطق کسب‌وکار در کامپوننت‌های UI دفن نشود.
7. همه تصمیم‌های معماری مهم در `docs/DECISIONS.md` ثبت شوند.

## فناوری‌های پایه
- Node.js LTS و npm
- npm Workspaces monorepo
- TypeScript
- React و Vite
- Tailwind CSS
- React Router Framework Mode برای رندر صفحات عمومی، فقط با پیکربندی رسمی و سازگار با نسخه نصب‌شده
- Express برای API
- PostgreSQL و Drizzle ORM
- Zod برای اعتبارسنجی ورودی و قراردادها
- React Hook Form برای فرم‌ها
- GSAP فقط برای تعاملات محدود و هدفمند؛ CSS برای انیمیشن‌های ساده
- Vitest و Playwright
- Sharp برای پردازش تصویر در سمت سرور/فرآیند مدیریت رسانه

نسخه دقیق پکیج‌ها باید در زمان پیاده‌سازی با هم سازگار و در `package-lock.json` قفل شود. از نصب نسخه‌های شناور و ناسازگار خودداری شود.

## ساختار مخزن پیشنهادی

```text
virabana/
├── apps/
│   ├── website/          # وب‌سایت عمومی، SSR
│   ├── admin/            # پنل مدیریت، SPA
│   └── api/              # API و منطق سمت سرور
├── packages/
│   ├── ui/               # اجزای مشترک
│   ├── schemas/           # Zod schemas
│   ├── types/             # قراردادهای TypeScript
│   ├── config/            # تنظیمات مشترک
│   └── utils/             # ابزارهای بدون وابستگی به UI
├── docs/
├── prompts/
├── AGENTS.md
├── package.json
└── package-lock.json
```

ساختار نهایی را فقط در صورت وجود دلیل فنی مستند تغییر بده. از پیچیدگی زودهنگام پرهیز کن.

## شروع سریع
پس از ایجاد پروژه و تکمیل فایل‌های محیطی:

```bash
npm ci
npm run dev
```

اسکریپت‌های دقیق باید در ریشه تعریف شوند و در این README به‌روز بمانند. نام اسکریپت یا فرمانی را که واقعاً در `package.json` وجود ندارد مستند نکن.

## متغیرهای محیطی
فایل `.env.example` باید نام و توضیح تمام متغیرهای لازم را داشته باشد، اما هیچ مقدار محرمانه‌ای در آن قرار نگیرد. حداقل دسته‌های زیر بررسی شوند:
- محیط اجرا و پورت
- آدرس اتصال PostgreSQL
- کلیدهای session و امنیت
- URL عمومی سایت و API
- مسیر ذخیره‌سازی رسانه
- محدودیت‌های آپلود
- تنظیمات ایمیل/اعلان، فقط اگر واقعاً پیاده‌سازی شده باشد

در زمان توسعه، از داده ساختگی صرفاً در seed توسعه استفاده کن. Seed تولید نباید اطلاعات نمایشی را به‌عنوان اطلاعات واقعی وارد کند.

## ساخت و استقرار
- Build روی محیط توسعه/CI انجام شود.
- روی هاست فقط artifactهای لازم، فایل‌های runtime و تنظیمات محیطی منتقل شوند.
- خروجی static پنل مدیریت و assetهای عمومی از کد و داده‌های محرمانه جدا باشند.
- SSR و API فقط در صورتی روی یک Node process میزبانی شوند که پیکربندی رسمی، health check و جداسازی routeها درست باشد.
- Node باید به شکل persistent process اجرا شود؛ هاست صرفاً اجرای موقت اسکریپت کافی نیست.
- PostgreSQL، فضای ذخیره‌سازی پایدار رسانه، SSL، reverse proxy، backup و امکان اجرای migration باید پیش از انتخاب هاست بررسی شوند.
- رسانه‌های آپلودشده و دیتابیس نباید داخل پوشه‌ای باشند که با هر deploy پاک یا جایگزین می‌شود.
- فایل‌های build، مسیرهای واقعی هاست و روش restart باید در `docs/DEPLOYMENT.md` مستند شوند.

## مستندات
- `AGENTS.md`: قواعد دائمی Codex
- `docs/PROJECT-BRIEF.md`: نیازمندی و محدوده محصول
- `docs/BRAND-GUIDELINES.md`: هویت برند
- `docs/ARCHITECTURE.md`: معماری فنی
- `docs/DATABASE.md`: مدل داده
- `docs/SEO.md`: راهبرد SEO
- `docs/PERFORMANCE.md`: اهداف عملکرد
- `docs/SECURITY.md`: الزامات امنیت
- `docs/DEPLOYMENT.md`: استقرار و نگهداری
- `prompts/PHASE-01-FRONTEND.md`: فاز اول
- `prompts/PHASE-02-BACKEND-ADMIN.md`: فاز دوم
- `prompts/PHASE-03-PRODUCTION.md`: فاز سوم

## ترتیب اجرا و اولویت قطعی
1. **فاز اول — فرانت‌اند کامل و قابل نمایش:** تمام صفحات، routeها، navigation، فرم‌ها، فیلترها، گالری‌ها، responsive، SEO پایه و mock serviceها باید کامل شوند. در پایان این فاز، سایت بدون backend قابل اجرا و demo است.
2. **فاز دوم — بک‌اند و اتصال واقعی:** API، PostgreSQL، احراز هویت، Admin، CMS، CRM، رسانه‌ها و اتصال تمام mock serviceها به API واقعی.
3. **فاز سوم — تکمیل محصول و انتشار:** QA جامع، امنیت، performance، SEO نهایی، deployment، backup و recovery.

طول هر فاز محدودیت زمانی از پیش تعیین‌شده ندارد؛ معیار عبور فقط تکمیل scope و پاس‌شدن معیارهای پذیرش است. هیچ قابلیت مهمی را صرفاً برای کوتاه کردن فاز حذف نکن. هر فاز باید build، test، مستندسازی و گزارش تحویل مستقل داشته باشد.


## Language policy
- Codex execution prompts and `AGENTS.md` are written in English for precise technical instructions.
- Source code, identifiers, API contracts, and technical comments use English.
- Public website content and user-facing UI are Persian-first with correct RTL support.
- Management/reference documentation may remain Persian where it improves owner review.
