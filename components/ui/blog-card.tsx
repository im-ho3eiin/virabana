import Link from "next/link";

type BlogCardProps = {
  title: string;
  image?: string | null;
  date: string;
  slug: string;
};

export default function BlogCard({
  title,
  image,
  date,
  slug,
}: BlogCardProps) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="group block overflow-hidden rounded-xl border bg-white"
    >
      <div className="overflow-hidden">
        <img
          src={image || "/images/blog-placeholder.jpg"}
          alt={title}
          className="h-56 w-full object-cover transition group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <p className="mb-2 text-xs text-neutral-500">
          {date}
        </p>

        <h3 className="font-semibold leading-7 group-hover:text-neutral-700">
          {title}
        </h3>
      </div>
    </Link>
  );
}
