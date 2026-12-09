export const siteConfig = {
  name: "VIRABANA",
  persianName: "ویرا‌بنا",
  serviceArea: "تهران، ایران",
  tagline: "معماری. بازسازی. اجرا.",
  contact: {
    phone: null as string | null,
    email: null as string | null,
    address: null as string | null,
  },
} as const;

export type PageSeo = {
  title: string;
  description: string;
  noindex?: boolean;
};

const knownPages: Record<string, PageSeo> = {
  "/": { title: "ویرا‌بنا | بازسازی و اجرای پروژه‌های ساختمانی", description: "رویکرد ویرا‌بنا به بازسازی و اجرای پروژه‌های ساختمانی در تهران؛ از شناخت نیاز تا برنامه‌ریزی روشن و اجرای دقیق." },
  "/about": { title: "درباره ویرا‌بنا", description: "با رویکرد و اصول کاری ویرا‌بنا در بازسازی و اجرای پروژه‌های ساختمانی آشنا شوید." },
  "/services": { title: "خدمات بازسازی و اجرا | ویرا‌بنا", description: "حوزه‌های خدمات پیشنهادی ویرا‌بنا در بازسازی ساختمان، فضای داخلی و اجرای پروژه." },
  "/projects": { title: "پروژه‌های نمایشی | ویرا‌بنا", description: "نمونه‌های نمایشی برای معرفی ساختار مطالعات موردی و گالری پروژه‌ها.", noindex: true },
  "/process": { title: "فرآیند همکاری | ویرا‌بنا", description: "مراحل پیشنهادی همکاری از گفت‌وگوی اولیه تا تحویل پروژه، با محدوده و تصمیم‌های روشن." },
  "/estimate": { title: "درخواست مشاوره پروژه | ویرا‌بنا", description: "اطلاعات اولیه پروژه خود را برای درخواست مشاوره ثبت کنید. ارسال فرم در این نسخه نمایشی محلی است." },
  "/journal": { title: "مجله نمایشی | ویرا‌بنا", description: "محتوای نمایشی برای ارائه ساختار مجله و قابلیت‌های جست‌وجو و دسته‌بندی.", noindex: true },
  "/contact": { title: "تماس با ویرا‌بنا", description: "برای گفت‌وگو درباره نیاز پروژه، پیام خود را از طریق فرم نمایشی ارسال کنید." },
  "/privacy": { title: "حریم خصوصی | ویرا‌بنا", description: "توضیحات پایه درباره داده‌های واردشده در نسخه نمایشی وب‌سایت ویرا‌بنا." },
  "/admin": { title: "پنل مدیریت | ویرا‌بنا", description: "درگاه مدیریت در فاز دوم پروژه ارائه خواهد شد.", noindex: true },
};

export function getPageSeo(pathname: string): PageSeo {
  const basePath = pathname.replace(/\/$/, "") || "/";
  if (knownPages[basePath]) return knownPages[basePath];
  if (basePath.startsWith("/projects/")) {
    return { title: "مطالعه موردی نمایشی | ویرا‌بنا", description: "محتوای نمایشی برای نمایش ساختار صفحه پروژه.", noindex: true };
  }
  if (basePath.startsWith("/services/")) {
    return { title: "جزئیات خدمات | ویرا‌بنا", description: "شرح حوزه خدمات و محدوده پیشنهادی همکاری با ویرا‌بنا." };
  }
  if (basePath.startsWith("/journal/")) {
    return { title: "مقاله نمایشی | مجله ویرا‌بنا", description: "محتوای نمایشی برای نمایش ساختار مقاله.", noindex: true };
  }
  return { title: "صفحه پیدا نشد | ویرا‌بنا", description: "صفحه موردنظر در دسترس نیست.", noindex: true };
}