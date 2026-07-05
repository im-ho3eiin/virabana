import Container from "@/components/ui/container";

const stats = [
  { value: "20+", label: "سال تجربه" },
  { value: "120+", label: "پروژه انجام شده" },
  { value: "50+", label: "مهندس متخصص" },
  { value: "15+", label: "پروژه در حال اجرا" },
];

export default function AboutCompany() {
  return (
    <section className="py-24 bg-neutral-50">
      <Container>

        <div className="grid gap-16 lg:grid-cols-2 items-center">

          {/* متن */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              درباره شرکت بنیاد
            </h2>

            <p className="text-neutral-600 leading-8 mb-6">
              شرکت مهندسی و ساختمانی بنیاد با سال‌ها تجربه در حوزه طراحی،
              اجرا و مدیریت پروژه‌های عمرانی فعالیت می‌کند. هدف ما اجرای
              پروژه‌های ساختمانی با بالاترین استانداردهای مهندسی و کیفیت
              ساخت است.
            </p>

            <p className="text-neutral-600 leading-8">
              تیم ما متشکل از مهندسان و متخصصان با تجربه است که با استفاده
              از دانش روز و فناوری‌های نوین، پروژه‌های مختلف مسکونی،
              تجاری و اداری را با موفقیت اجرا کرده‌اند.
            </p>
          </div>

          {/* آمار */}
          <div className="grid grid-cols-2 gap-8">

            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border bg-white p-8 text-center"
              >
                <div className="text-3xl font-bold mb-2">
                  {item.value}
                </div>

                <div className="text-sm text-neutral-600">
                  {item.label}
                </div>
              </div>
            ))}

          </div>

        </div>

      </Container>
    </section>
  );
}
