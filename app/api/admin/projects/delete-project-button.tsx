"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type DeleteProjectButtonProps = {
  projectId: string;
};

export default function DeleteProjectButton({
  projectId,
}: DeleteProjectButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    const confirmed = confirm("آیا از حذف این پروژه مطمئن هستید؟");

    if (!confirmed) return;

    setLoading(true);

    const res = await fetch(`/api/admin/projects/${projectId}`, {
      method: "DELETE",
    });

    setLoading(false);

    if (!res.ok) {
      alert("خطا در حذف پروژه");
      return;
    }

    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      className="text-red-600 hover:text-red-800 disabled:opacity-50"
    >
      {loading ? "در حال حذف..." : "حذف"}
    </button>
  );
}
