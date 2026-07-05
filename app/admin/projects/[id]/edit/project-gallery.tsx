"use client";

import { useEffect, useState } from "react";

type Image = {
  id: string;
  imageUrl: string;
  alt?: string | null;
};

export default function ProjectGallery({ projectId }: { projectId: string }) {
  const [images, setImages] = useState<Image[]>([]);
  const [loading, setLoading] = useState(false);
  const [alt, setAlt] = useState("");

  async function fetchImages() {
    const res = await fetch(`/api/admin/projects/${projectId}/images?kind=gallery`);
    const data = await res.json();
    setImages(data);
  }

  useEffect(() => {
    fetchImages();
  }, []);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const formData = new FormData();

    for (const file of Array.from(files)) {
      formData.append("files", file);
    }

    formData.append("alt", alt);
    formData.append("kind", "gallery");

    setLoading(true);

    await fetch(`/api/admin/projects/${projectId}/images`, {
      method: "POST",
      body: formData,
    });

    setLoading(false);
    setAlt("");
    fetchImages();
  }

  async function handleDelete(id: string) {
    await fetch(`/api/admin/projects/${projectId}/images?imageId=${id}`, {
      method: "DELETE",
    });

    fetchImages();
  }

  return (
    <div className="mt-12 border rounded-xl p-6 bg-white">
      <h2 className="text-xl font-semibold mb-4">گالری تصاویر پروژه</h2>

      <div className="space-y-3 mb-6">
        <input
          type="text"
          value={alt}
          onChange={(e) => setAlt(e.target.value)}
          placeholder="alt مشترک برای تصاویر انتخابی"
          className="w-full border rounded-lg px-4 py-3"
        />

        <label className="cursor-pointer inline-block rounded bg-neutral-800 px-4 py-2 text-white">
            انتخاب تصویر
            <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
            />
         </label>
      </div>

      {loading && <p>در حال آپلود...</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {images.map((img) => (
          <div key={img.id} className="relative border rounded-lg p-2">
            <img
              src={img.imageUrl}
              alt={img.alt || "gallery-image"}
              className="w-full h-40 object-cover rounded-lg"
            />

            {img.alt && (
              <p className="text-xs text-neutral-500 mt-2">{img.alt}</p>
            )}

            <button
              onClick={() => handleDelete(img.id)}
              className="absolute top-2 right-2 bg-red-500 text-white text-sm px-2 py-1 rounded"
            >
              حذف
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
