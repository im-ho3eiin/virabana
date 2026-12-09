import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/services/building-renovation",
  "/services/interior-renovation",
  "/services/commercial-renovation",
  "/services/building-execution",
  "/services/interior-design",
  "/projects",
  "/projects/sample-residence",
  "/projects/sample-commercial",
  "/projects/sample-execution",
  "/process",
  "/estimate",
  "/journal",
  "/journal/planning-a-renovation",
  "/journal/choosing-materials",
  "/journal/renovation-conversation",
  "/contact",
  "/privacy",
  "/admin",
];

test("every public route renders a meaningful page", async ({ page }) => {
  test.setTimeout(120_000);
  for (const path of publicRoutes) {
    const response = await page.goto(path, { waitUntil: "domcontentloaded" });
    expect(response?.status(), path).toBe(200);
    await expect(page.locator("h1").first(), path).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "fa-IR");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  }
});

test("SSR sends page metadata and keeps demo records out of search indexes", async ({
  request,
}) => {
  const home = await request.get("/");
  const homeHtml = await home.text();
  expect(home.status()).toBe(200);
  expect(homeHtml).toContain("از ایده تا اجرا");
  expect(homeHtml).toContain('rel="canonical"');
  expect(homeHtml).toContain('property="og:title"');
  expect(homeHtml).toContain('name="robots" content="index, follow"');
  const serviceDetail = await request.get("/services/building-renovation");
  expect(await serviceDetail.text()).toContain(
    "بازسازی ساختمان | خدمات ویرا‌بنا",
  );
  const demo = await request.get("/projects/sample-residence");
  const demoHtml = await demo.text();
  expect(demoHtml).toContain("پروژه نمایشی ویرا‌بنا");
  expect(demoHtml).toContain('name="robots" content="noindex, nofollow"');
  const article = await request.get("/journal/planning-a-renovation");
  expect(await article.text()).toContain("مقاله نمایشی ویرا‌بنا");
  expect(await article.text()).toContain(
    'name="robots" content="noindex, nofollow"',
  );
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.headers()["content-type"]).toContain("application/xml");
  expect(await sitemap.text()).not.toContain("/projects/");
});

test("mobile navigation opens, follows a link, and closes", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  if (!isMobile) await page.setViewportSize({ width: 390, height: 844 });
  const menu = page.getByRole("button", { name: "باز کردن منو" });
  await menu.click();
  await expect(
    page.getByRole("navigation", { name: "ناوبری موبایل" }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "ناوبری موبایل" })
    .getByRole("link", { name: /خدمات/ })
    .click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(
    page.getByRole("button", { name: "باز کردن منو" }),
  ).toHaveAttribute("aria-expanded", "false");
});

test("project category filters show matching demo cards", async ({ page }) => {
  await page.goto("/projects", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "تجاری" }).click();
  await expect(page.locator(".project-card")).toHaveCount(1);
  await expect(page.locator(".project-card h3")).toContainText("فضای کار");
  await expect(page.getByText("1 مورد نمایشی")).toBeVisible();
  await page.getByRole("button", { name: "همه موارد" }).click();
  await expect(page.locator(".project-card")).toHaveCount(3);
});

test("journal search, category filtering, and pagination respond", async ({
  page,
}) => {
  await page.goto("/journal", { waitUntil: "networkidle" });
  await expect(page.getByRole("button", { name: "۲" })).toBeVisible();
  await page.getByRole("button", { name: "۲" }).click();
  await expect(page.locator(".article-card")).toHaveCount(1);
  await page.getByRole("searchbox", { name: "جست‌وجوی مقاله" }).fill("مصالح");
  await expect(page.locator(".article-card")).toHaveCount(1);
  await expect(page.locator(".article-card h3")).toContainText("مصالح");
  await page
    .getByRole("searchbox", { name: "جست‌وجوی مقاله" })
    .fill("بدون نتیجه");
  await expect(
    page.getByText("مقاله‌ای با این مشخصات پیدا نشد."),
  ).toBeVisible();
});

test("estimate flow validates, preserves input, reviews, and confirms demo submission", async ({
  page,
}) => {
  await page.goto("/estimate", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "ادامه" }).click();
  await expect(page.getByText("یک حوزه خدمات را انتخاب کنید.")).toBeVisible();
  await page.getByLabel("حوزه موردنظر").selectOption("building-renovation");
  await page.getByLabel("نوع ملک").selectOption("residential");
  await page.getByLabel("متراژ تقریبی (مترمربع)").fill("120");
  await page.getByLabel("محدوده (اختیاری)").fill("شمال تهران");
  await page.getByRole("button", { name: "ادامه" }).click();
  await page.getByLabel("بازه بودجه").selectOption("not-decided");
  await page.getByLabel("زمان‌بندی موردنظر").selectOption("flexible");
  await page.getByRole("button", { name: "ادامه" }).click();
  await page.getByLabel("نام", { exact: true }).fill("نام آزمایشی");
  await page.getByLabel("شماره همراه").fill("09123456789");
  await page.getByLabel("شرح کوتاه درخواست").fill("بازسازی فضای مسکونی");
  await page.getByRole("button", { name: "ادامه" }).click();
  await expect(
    page.getByRole("heading", { name: "پیش از ثبت، اطلاعات را مرور کنید." }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "ثبت نمایشی درخواست" })
    .click({ timeout: 60_000 });
  await expect(page.getByRole("status")).toContainText("درخواست نمایشی ثبت شد");
  await expect(page.getByText(/DEMO-/)).toBeVisible();
});

test("contact form validates and displays demo completion state", async ({
  page,
}) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "ارسال نمایشی پیام" }).click();
  await expect(page.getByText("نام باید دست‌کم ۲ حرف باشد.")).toBeVisible();
  await page.getByLabel("نام", { exact: true }).fill("نام آزمایشی");
  await page.getByLabel("شماره همراه").fill("09123456789");
  await page.getByLabel("موضوع").selectOption("project");
  await page.getByLabel("پیام").fill("شرح درخواست برای آزمودن فرم تماس نمایشی");
  await page.getByRole("button", { name: "ارسال نمایشی پیام" }).click();
  await expect(page.getByRole("status")).toContainText("پیام نمایشی ثبت شد");
  await expect(page.getByRole("status")).toContainText(
    "برای پیگیری واقعی ارسال نمی‌کند",
  );
});

test("gallery opens as a keyboard-operable dialog and closes with Escape", async ({
  page,
}) => {
  await page.goto("/projects/sample-residence", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /نمایش تصویر 1/ }).click();
  const dialog = page.getByRole("dialog", { name: "گالری تصاویر" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("01 / 03")).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByText("02 / 03")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});

test("unknown paths and admin are intentional, recoverable states", async ({
  page,
}) => {
  await page.goto("/path-that-does-not-exist");
  await expect(
    page.getByRole("heading", { name: "این صفحه در این مسیر نیست." }),
  ).toBeVisible();
  await page.getByRole("link", { name: "صفحه اصلی", exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/admin");
  await expect(
    page.getByRole("heading", { name: "پنل مدیریت در فاز دوم ارائه می‌شود." }),
  ).toBeVisible();
});

test("main page has no serious or critical automated accessibility findings", async ({
  page,
}) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(
    results.violations.filter(
      (item) => item.impact === "critical" || item.impact === "serious",
    ),
  ).toEqual([]);
});

test("mobile viewport has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const dimensions = await page.evaluate(() => ({
    width: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.width);
});
test("all routes fit a narrow mobile viewport without horizontal overflow", async ({
  page,
}) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 360, height: 800 });
  for (const path of publicRoutes) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    const dimensions = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(dimensions.scrollWidth, path).toBeLessThanOrEqual(dimensions.width);
  }
});

test("all public route layouts have no serious or critical accessibility findings", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const findings: { path: string; rule: string; selector: string }[] = [];
  for (const path of publicRoutes) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    findings.push(
      ...results.violations
        .filter(
          (item) => item.impact === "critical" || item.impact === "serious",
        )
        .flatMap((item) =>
          item.nodes.map((node) => ({
            path,
            rule: item.id,
            selector: node.target.join(", "),
          })),
        ),
    );
  }
  expect(findings).toEqual([]);
});

test("reduced-motion preference disables smooth scroll behavior", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect
    .poll(() =>
      page
        .locator("html")
        .evaluate((element) => getComputedStyle(element).scrollBehavior),
    )
    .toBe("auto");
});
