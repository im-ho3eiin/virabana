import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Container from "@/components/ui/container";

type ContentBlock =
  | {
      id: string;
      type: "text";
      text: string;
    }
  | {
      id: string;
      type: "image";
      imageUrl: string;
      alt: string;
    };

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = await prisma.project.findUnique({
    where: { slug },
    include: {
      images: {
        where: { kind: "gallery" },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!project) return notFound();

  const content = (project.content as ContentBlock[] | null) || [];

  return (
    <section className="py-24">
      <Container>
        <div className="max-w-4xl mx-auto">
          {project.coverImage && (
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-96 object-cover rounded-xl mb-8"
            />
          )}

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {project.title}
          </h1>

          {project.excerpt && (
            <p className="text-sm md:text-base text-neutral-500 leading-8 mb-10">
              {project.excerpt}
            </p>
          )}

          <div className="space-y-8">
            {content.map((block) => {
              if (block.type === "text") {
                return (
                  <p
                    key={block.id}
                    className="text-neutral-700 leading-8 text-base"
                  >
                    {block.text}
                  </p>
                );
              }

              if (block.type === "image") {
                return (
                  <img
                    key={block.id}
                    src={block.imageUrl}
                    alt={block.alt || project.title}
                    className="w-full rounded-xl object-cover"
                  />
                );
              }

              return null;
            })}
          </div>

          {project.images.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6">گالری پروژه</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.images.map((image) => (
                  <img
                    key={image.id}
                    src={image.imageUrl}
                    alt={image.alt || project.title}
                    className="w-full h-72 object-cover rounded-xl"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
