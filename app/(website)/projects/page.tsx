import { prisma } from '@/lib/prisma';
import ProjectCard from '@/components/ui/project-card';

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
  );
}
