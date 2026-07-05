import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import EditProjectForm from "./project-edit-form";
import ProjectGallery from "./project-gallery";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      images: {
        where: { kind: "gallery" },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!project) return notFound();

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">ویرایش پروژه</h1>

      <EditProjectForm project={project} />

      <ProjectGallery projectId={project.id} />
    </div>
  );
}
