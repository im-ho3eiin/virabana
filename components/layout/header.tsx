import Link from "next/link";
import { mainNav } from "@/constants/navigation";

export default function Header() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        
        <Link href="/" className="text-lg font-bold">
          بنیاد
        </Link>
        
        <nav className="flex gap-6">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-neutral-700 hover:text-black"
            >
              {item.title}
            </Link>
          ))}
          <Link
  href="/contact"
  className="rounded-md bg-black px-4 py-2 text-sm text-white"
>
  درخواست مشاوره
</Link>
        </nav>

      </div>
    </header>
  );
}
