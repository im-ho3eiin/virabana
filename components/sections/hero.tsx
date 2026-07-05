import Link from "next/link";
import Container from "@/components/ui/container";

export default function Hero() {
  return (
    <section className="py-24">
      <Container>

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* text */}

          <div>
            <h1 className="mb-6 text-4xl font-bold leading-tight lg:text-5xl">
              اجرای پروژه‌های ساختمانی با
              <span className="block text-neutral-500">
                استانداردهای مهندسی روز
              </span>
            </h1>

            <p className="mb-8 text-lg text-neutral-600">
              شرکت مهندسی و ساختمانی بنیاد با تجربه در طراحی،
              اجرا و مدیریت پروژه‌های عمرانی، خدمات حرفه‌ای
              در حوزه ساخت و ساز ارائه می‌دهد.
            </p>

            <div className="flex gap-4">

              <Link
                href="/projects"
                className="rounded-lg bg-black px-6 py-3 text-white hover:bg-neutral-800"
              >
                مشاهده پروژه‌ها
              </Link>

              <Link
                href="/contact"
                className="rounded-lg border px-6 py-3 hover:bg-neutral-100"
              >
                تماس با ما
              </Link>

            </div>
          </div>

          {/* image */}

          <div className="overflow-hidden rounded-xl">
            <img
              src="/images/hero.jpg"
              alt="construction project"
              className="h-[420px] w-full object-cover"
            />
          </div>

        </div>

      </Container>
    </section>
  );
}
