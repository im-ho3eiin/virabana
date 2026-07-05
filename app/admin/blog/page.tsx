import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

async function deletePost(id: string) {
  "use server";

  await prisma.blogPost.delete({
    where: { id },
  });

  revalidatePath("/admin/blog");
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      author: {
        select: { name: true },
      },
    },
  });

  return (
    <div>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            مدیریت مقالات
          </h1>
          <p className="text-neutral-600">
            لیست مقالات ثبت شده در سایت
          </p>
        </div>

        <Link
          href="/admin/blog/new"
          className="bg-black text-white px-5 py-3 rounded-lg text-sm hover:bg-neutral-800 transition"
        >
          افزودن مقاله
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="bg-white border rounded-xl p-8 text-center text-neutral-500">
          هنوز مقاله‌ای ثبت نشده است.
        </div>
      ) : (
        <div className="bg-white border rounded-xl overflow-hidden">
          <table className="w-full text-sm text-right">
            <thead className="bg-neutral-50 border-b">
              <tr>
                <th className="p-4 font-semibold">عنوان</th>
                <th className="p-4 font-semibold">نویسنده</th>
                <th className="p-4 font-semibold">تاریخ</th>
                <th className="p-4 font-semibold">عملیات</th>
              </tr>
            </thead>

            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b last:border-0">
                  <td className="p-4 font-medium">
                    {post.title}
                  </td>

                  <td className="p-4 text-neutral-500">
                    {post.author?.name || "نامشخص"}
                  </td>

                  <td className="p-4 text-neutral-500">
                    {formatDate(post.createdAt)}
                  </td>

                  <td className="p-4">
                    <div className="flex gap-4">

                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="text-neutral-600 hover:text-black"
                      >
                        مشاهده
                      </Link>

                      <Link
                        href={`/admin/blog/${post.id}/edit`}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        ویرایش
                      </Link>

                      <form action={deletePost.bind(null, post.id)}>
                        <button
                          type="submit"
                          className="text-red-600 hover:text-red-800"
                        >
                          حذف
                        </button>
                      </form>

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

    </div>
  );
}
