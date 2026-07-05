import Container from "@/components/ui/container";
import { Building2, HardHat, ClipboardCheck, DraftingCompass } from "lucide-react";

const services = [
  {
    title: "طراحی معماری",
    description: "طراحی حرفه‌ای ساختمان‌های مسکونی، تجاری و اداری با استانداردهای روز.",
    icon: DraftingCompass,
  },
  {
    title: "اجرای پروژه",
    description: "اجرای کامل پروژه‌های ساختمانی با استفاده از تیم اجرایی مجرب.",
    icon: HardHat,
  },
  {
    title: "مدیریت پروژه",
    description: "مدیریت زمان، هزینه و منابع برای اجرای بهینه پروژه‌های عمرانی.",
    icon: ClipboardCheck,
  },
  {
    title: "مشاوره مهندسی",
    description: "ارائه خدمات مشاوره در حوزه ساخت و توسعه پروژه‌های ساختمانی.",
    icon: Building2,
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-neutral-50">
      <Container>

        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold mb-4">
            خدمات ما
          </h2>

          <p className="text-neutral-600 max-w-2xl mx-auto">
            ارائه مجموعه‌ای کامل از خدمات مهندسی و ساختمانی برای
            اجرای موفق پروژه‌های عمرانی
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="rounded-xl border bg-white p-6 hover:shadow-lg transition"
              >
                <Icon className="mb-4 h-8 w-8 text-neutral-700" />

                <h3 className="mb-2 text-lg font-semibold">
                  {service.title}
                </h3>

                <p className="text-sm text-neutral-600">
                  {service.description}
                </p>
              </div>
            );
          })}

        </div>

      </Container>
    </section>
  );
}
