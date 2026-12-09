# Decision Log

## D-001 — Brand direction
**تصمیم:** حفظ و توسعه کانسپت مونوگرام VB با برج معماری یکپارچه.
**دلیل:** ارتباط سریع با معماری و ساخت‌وساز، قابلیت تبدیل به نشان اختصاصی.
**الزام:** نسخه وکتور تمیز و نسخه ساده‌شده آیکون تولید شود.

## D-002 — Market
**تصمیم:** بازار هدف نسخه اول تهران است.
**الزام:** اطلاعات منطقه‌ای فقط در صورت وجود پروژه/محتوای واقعی منتشر شود.

## D-003 — Frontend
**تصمیم:** React + TypeScript + Vite + Tailwind در npm workspaces.
**الزام:** نسخه‌ها و سازگاری در زمان اجرا بررسی و lockfile ثبت شود.

## D-004 — Rendering
**تصمیم:** صفحات عمومی SSR و پنل مدیریت SPA.
**قید:** پیاده‌سازی SSR فقط با پیکربندی رسمی نسخه نصب‌شده React Router Framework Mode. در صورت محدودیت هاست، جایگزین static/prerender با تحلیل مستند انتخاب شود.

## D-005 — Backend
**تصمیم:** Express + PostgreSQL + Drizzle + Zod و REST API با prefix `/api/v1`.

## D-006 — Admin & CRM
**تصمیم:** پنل اختصاصی با RBAC و وضعیت‌های مشخص CRM.
**قید:** مجوزدهی در سرور enforce شود.

## D-007 — Performance
**تصمیم:** بدون ویدیوی پس‌زمینه و بدون Three.js در نسخه اول. تصاویر AVIF/WebP و فونت local و lazy loading.

## D-008 — Hosting
**تصمیم:** انتخاب هاست بر اساس Node persistent process، PostgreSQL، reverse proxy، SSL، فضای ذخیره‌سازی پایدار، backup و امکان migration باشد. نام ارائه‌دهنده فعلاً تعیین نشده است.

## D-009 — Content integrity
**تصمیم:** هیچ پروژه، آمار، testimonial یا ادعای تجاری ساختگی منتشر نشود.

## D-010 — Phase 01 workspace implementation
The public app is placed in `apps/website` under the required npm workspace. The official React Router generator supplied the version-matched Framework Mode SSR configuration. Admin and API work remain deferred.

## D-011 — Phase 01 typography and imagery
No licensed local Estedad/Inter font files or verified portfolio images were present. System font fallbacks are used. Architecture imagery is visibly identified as illustrative/demo content and is not represented as work by VIRABANA. Demo projects and journal content are noindex.