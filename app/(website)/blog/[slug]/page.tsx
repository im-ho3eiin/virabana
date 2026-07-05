import { notFound } from "next/navigation";
import Container from "@/components/ui/container";
import { prisma } from "@/lib/prisma";

type PageProps = {
  params: {
    slug: string;
  };
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export default async function BlogDetailPage({ params }: PageProps) {
  const post = await prisma.blogPost.findUnique({
    where: {
      slug: params.slug,
    },
    include: {
      author: {
        select: {
          name: true,
        },
      },
    },
  });

  if (!post) {
    notFound();
  }

  return (
    <section className="py-24">
      <Container>
        <article className="mx-auto max-w-3xl">
          <h1 className="mb-4 text-4xl font-bold leading-relaxed">
            {post.title}
          </h1>

          <div className="mb-8 flex flex-wrap gap-3 text-sm text-neutral-500">
            <span>{formatDate(post.createdAt)}</span>

            {post.author?.name && (
              <span>نویسنده: {post.author.name}</span>
            )}
          </div>

          {post.image && (
            <img
              src={post.image}
              alt={post.title}
              className="mb-10 h-96 w-full rounded-xl object-cover"
            />
          )}

          <div className="space-y-6 whitespace-pre-line leading-8 text-neutral-700">
            {post.content}
          </div>
        </article>
      </Container>
    </section>
  );
}
