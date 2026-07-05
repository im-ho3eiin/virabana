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

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <section className="py-24">
      <Container>
        <div className="mb-14 text-center">
          <h1 className="mb-4 text-4xl font-bold">
            وبلاگ
          </h1>

          <p className="text-neutral-600">
            مقالات و مطالب تخصصی در حوزه مهندسی و ساخت و ساز
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="text-center text-neutral-500">
            هنوز مقاله‌ای ثبت نشده است.
          </p>
        ) : (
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
        )}
      </Container>
    </section>
  );
}
