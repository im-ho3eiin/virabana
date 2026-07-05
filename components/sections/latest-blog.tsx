import Link from "next/link";
import Container from "@/components/ui/container";
import BlogCard from "@/components/ui/blog-card";
import { prisma } from "@/lib/prisma";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export default async function LatestBlog() {
  const posts = await prisma.blogPost.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: 3,
  });

  if (!posts.length) return null;

  return (
    <section className="py-24">
      <Container>
        <div className="mb-14 flex items-center justify-between">
          <div>
            <h2 className="mb-2 text-3xl font-bold">
              آخرین مقالات
            </h2>

            <p className="text-neutral-600">
              جدیدترین مطالب و مقالات تخصصی
            </p>
          </div>

          <Link
            href="/blog"
            className="text-sm font-medium text-neutral-700 hover:text-black"
          >
            مشاهده همه
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard
              key={post.id}
              title={post.title}
              date={formatDate(post.createdAt)}
              image={post.image}
              slug={post.slug}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
