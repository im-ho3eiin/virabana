import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen grid-cols-[260px_1fr] bg-neutral-100">
      {/* sidebar */}

      <aside className="flex flex-col bg-neutral-900 p-6 text-white">
        <h2 className="mb-10 text-xl font-bold">پنل مدیریت</h2>

        <nav className="flex flex-col gap-4 text-sm">
          <Link href="/admin" className="rounded-md px-3 py-2 hover:bg-neutral-800">
            داشبورد
          </Link>

          <Link href="/admin/projects" className="rounded-md px-3 py-2 hover:bg-neutral-800">
            پروژه‌ها
          </Link>

          <Link href="/admin/blog" className="rounded-md px-3 py-2 hover:bg-neutral-800">
            مقالات
          </Link>

          <Link href="/admin/messages" className="rounded-md px-3 py-2 hover:bg-neutral-800">
            پیام‌های تماس
          </Link>

          <Link
            href="/"
            className="mt-6 rounded-md px-3 py-2 text-neutral-400 hover:bg-neutral-800"
          >
            مشاهده سایت
          </Link>
        </nav>
      </aside>

      {/* main content */}

      <main className="p-10">{children}</main>
    </div>
  );
}
