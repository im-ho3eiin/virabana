import Link from "next/link";
import Container from "@/components/ui/container";

export default function CTA() {
  return (
    <section className="py-24">
      <Container>

        <div className="rounded-2xl bg-neutral-900 px-10 py-16 text-center text-white">

          <h2 className="text-3xl font-bold mb-4">
            برای شروع پروژه خود با ما تماس بگیرید
          </h2>

          <p className="mb-8 text-neutral-300 max-w-2xl mx-auto">
            تیم مهندسی بنیاد آماده ارائه مشاوره و اجرای پروژه‌های
            ساختمانی شما با بالاترین استانداردهای مهندسی است.
          </p>

          <div className="flex justify-center gap-4">

            <Link
              href="/contact"
              className="rounded-lg bg-white px-6 py-3 text-sm font-medium text-black hover:bg-neutral-200"
            >
              تماس با ما
            </Link>

            <Link
              href="/projects"
              className="rounded-lg border border-white px-6 py-3 text-sm font-medium hover:bg-white hover:text-black"
            >
              مشاهده پروژه‌ها
            </Link>

          </div>

        </div>

      </Container>
    </section>
  );
}
