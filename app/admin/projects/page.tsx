import { prisma } from "@/lib/prisma";
import Link from "next/link";
import DeleteProjectButton from "../../api/admin/projects/delete-project-button";

export default async function AdminProjectsPage() {

  const projects = await prisma.project.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div>

      <div className="flex items-center justify-between mb-8">

        <h1 className="text-3xl font-bold">
          پروژه‌ها
        </h1>

        <Link
          href="/admin/projects/new"
          className="bg-black text-white px-5 py-3 rounded-lg hover:bg-neutral-800 text-sm"
        >
          افزودن پروژه
        </Link>

      </div>

      <div className="space-y-4">

        {projects.length === 0 && (
          <div className="bg-white border rounded-lg p-6 text-neutral-500">
            هنوز پروژه‌ای ثبت نشده است.
          </div>
        )}

        {projects.map((project) => (

          <div
            key={project.id}
            className="border p-4 rounded-lg bg-white flex items-center justify-between"
          >

            <div>
              <h2 className="font-semibold">
                {project.title}
              </h2>

              <p className="text-sm text-neutral-500" dir="ltr">
                {project.slug}
              </p>
            </div>

            <div className="flex gap-4 text-sm items-center">

              <Link
                href={`/projects/${project.slug}`}
                className="text-neutral-600 hover:text-black"
              >
                مشاهده
              </Link>

              <Link
                href={`/admin/projects/${project.id}/edit`}
                className="text-blue-600 hover:text-blue-800"
              >
                ویرایش
              </Link>

              <DeleteProjectButton projectId={project.id} />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}
