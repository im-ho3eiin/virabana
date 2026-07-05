'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type ContentBlock =
  | {
      id: string;
      type: 'text';
      text: string;
    }
  | {
      id: string;
      type: 'image';
      imageUrl: string;
      alt: string;
    };

export default function NewProjectPage() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [location, setLocation] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [excerpt, setExcerpt] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [content, setContent] = useState<ContentBlock[]>([]);

  const [loading, setLoading] = useState(false);
  const [coverUploading, setCoverUploading] = useState(false);
  const [error, setError] = useState('');

  function isLatin(text: string) {
    return /^[a-zA-Z0-9\s-]+$/.test(text);
  }

  function slugify(input: string) {
    return input
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
      .replace(/-+/g, '-');
  }

  function addTextBlock() {
    setContent((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        type: 'text',
        text: '',
      },
    ]);
  }

  function addImageBlock() {
    setContent((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        type: 'image',
        imageUrl: '',
        alt: '',
      },
    ]);
  }

  function updateBlock(id: string, updates: Partial<ContentBlock>) {
    setContent((prev) =>
      prev.map((block) => (block.id === id ? ({ ...block, ...updates } as ContentBlock) : block))
    );
  }

  function removeBlock(id: string) {
    setContent((prev) => prev.filter((block) => block.id !== id));
  }

  async function handleCoverUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setCoverUploading(true);

    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      body: formData,
    });

    const data = await res.json();
    setCoverUploading(false);

    if (!res.ok) {
      alert(data.message || 'خطا در آپلود کاور');
      return;
    }

    setCoverImage(data.imageUrl);
  }

  async function handleBlockImageUpload(e: React.ChangeEvent<HTMLInputElement>, blockId: string) {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || 'خطا در آپلود تصویر');
      return;
    }

    updateBlock(blockId, { imageUrl: data.imageUrl });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError('');

    const res = await fetch('/api/admin/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title,
        slug,
        location,
        isFeatured,
        excerpt,
        description,
        content,
        coverImage,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || 'خطا در ذخیره پروژه');
      setLoading(false);
      return;
    }

    router.push(`/admin/projects/${data.id}/edit`);
    router.refresh();
  }

  return (
    <div className="max-w-4xl">
      <h1 className="mb-8 text-3xl font-bold">افزودن پروژه جدید</h1>

      <form onSubmit={handleSubmit} className="space-y-6 rounded-xl border bg-white p-6">
        <div>
          <label className="mb-2 block text-sm">عنوان پروژه</label>
          <input
            value={title}
            onChange={(e) => {
              const value = e.target.value;
              setTitle(value);

              if (isLatin(value)) {
                setSlug(slugify(value));
              }
            }}
            className="w-full rounded-lg border px-4 py-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm">Slug / آدرس URL</label>
          <input
            value={slug}
            onChange={(e) => setSlug(slugify(e.target.value))}
            className="w-full rounded-lg border px-4 py-3"
            dir="ltr"
            placeholder="my-project-name"
          />
          <p className="mt-2 text-xs text-neutral-500">
            اگر عنوان فارسی است، اسلاگ را دستی با حروف انگلیسی وارد کنید.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm">موقعیت پروژه</label>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full rounded-lg border px-4 py-3"
            placeholder="مثلاً تهران، زعفرانیه"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            id="isFeatured"
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
          />
          <label htmlFor="isFeatured" className="text-sm">
            نمایش در پروژه‌های منتخب
          </label>
        </div>

        <div>
          <label className="mb-2 block text-sm">توضیح کوتاه</label>
          <textarea
            rows={3}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="w-full rounded-lg border px-4 py-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm">عکس کاور</label>
          <label className="inline-block cursor-pointer rounded bg-neutral-800 px-4 py-2 text-white">
            انتخاب تصویر
            <input type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} />
          </label>{' '}
          {coverUploading && <p className="mt-2 text-sm">در حال آپلود کاور...</p>}
          {coverImage && (
            <div className="mt-4">
              <img
                src={coverImage}
                alt="cover"
                className="h-64 w-full max-w-md rounded-lg border object-cover"
              />
            </div>
          )}
        </div>

        <div className="space-y-4 rounded-xl border p-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={addTextBlock}
              className="rounded-lg bg-black px-4 py-2 text-white"
            >
              افزودن متن
            </button>

            <button
              type="button"
              onClick={addImageBlock}
              className="rounded-lg bg-neutral-800 px-4 py-2 text-white"
            >
              افزودن عکس
            </button>
          </div>

          <div className="space-y-4">
            {content.map((block, index) => (
              <div key={block.id} className="space-y-3 rounded-xl border p-4">
                <p className="text-sm text-neutral-500">بلوک {index + 1}</p>

                {block.type === 'text' && (
                  <textarea
                    rows={5}
                    value={block.text}
                    onChange={(e) => updateBlock(block.id, { text: e.target.value })}
                    className="w-full rounded-lg border px-4 py-3"
                    placeholder="متن این بخش را وارد کنید"
                  />
                )}

                {block.type === 'image' && (
                  <>
                    <label className="inline-block cursor-pointer rounded bg-neutral-800 px-4 py-2 text-white">
                      انتخاب تصویر
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleBlockImageUpload(e, block.id)}
                      />
                    </label>

                    <input
                      type="text"
                      value={block.alt}
                      onChange={(e) => updateBlock(block.id, { alt: e.target.value })}
                      className="w-full rounded-lg border px-4 py-3"
                      placeholder="متن alt تصویر"
                    />

                    {block.imageUrl && (
                      <img
                        src={block.imageUrl}
                        alt={block.alt || 'content-image'}
                        className="h-64 w-full max-w-md rounded-lg border object-cover"
                      />
                    )}
                  </>
                )}

                <button
                  type="button"
                  onClick={() => removeBlock(block.id)}
                  className="text-sm text-red-600"
                >
                  حذف بلوک
                </button>
              </div>
            ))}
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <p className="mb-3 text-sm text-neutral-500">
          تصاویر گالری بعد از ذخیره پروژه، در صفحه ویرایش قابل افزودن هستند.
        </p>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-black px-6 py-3 text-white disabled:opacity-50"
        >
          {loading ? 'در حال ذخیره...' : 'ذخیره پروژه'}
        </button>
      </form>
    </div>
  );
}
