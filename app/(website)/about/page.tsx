import Container from "@/components/ui/container";

export default function AboutPage() {
  return (
    <section className="py-24">
      <Container>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <h1 className="text-4xl font-bold mb-6">
              درباره ما
            </h1>

            <p className="text-neutral-600 leading-8 mb-6">
              ما یک شرکت مهندسی و ساختمانی هستیم که با هدف ارائه
              خدمات حرفه‌ای در حوزه طراحی، مدیریت و اجرای پروژه‌های
              عمرانی فعالیت می‌کنیم.
            </p>

            <p className="text-neutral-600 leading-8 mb-6">
              تیم ما متشکل از مهندسان و متخصصان با تجربه است که
              با استفاده از دانش فنی، خلاقیت و مدیریت حرفه‌ای
              تلاش می‌کنند پروژه‌ها را با بالاترین کیفیت اجرا کنند.
            </p>

            <p className="text-neutral-600 leading-8">
              تمرکز ما بر کیفیت اجرا، زمان‌بندی دقیق و رضایت
              کارفرما است.
            </p>

          </div>

          <div>

            <img
              src="/images/about.jpg"
              alt="about"
              className="w-full h-[420px] object-cover rounded-xl"
            />

          </div>

        </div>

      </Container>
    </section>
  );
}
