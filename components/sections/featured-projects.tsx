import { prisma } from "@/lib/prisma";
import Container from "@/components/ui/container";
import ProjectCard from "@/components/ui/project-card";

export default async function FeaturedProjects() {
  const projects = await prisma.project.findMany({
    where: {
      isFeatured: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 3,
  });

  if (!projects.length) return null;

  return (
    <section className="py-24">
      <Container>
        <div className="mb-14 flex items-center justify-between">
          <div>
            <h2 className="mb-2 text-3xl font-bold">
              پروژه‌های منتخب
            </h2>

            <p className="text-neutral-600">
              برخی از پروژه‌های اجرا شده توسط شرکت
            </p>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              excerpt={project.excerpt}
              location={project.location}
              image={project.coverImage}
              slug={project.slug}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
