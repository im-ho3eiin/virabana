import Link from 'next/link';

type ProjectCardProps = {
  title: string;
  excerpt?: string | null;
  location?: string | null;
  image?: string | null;
  slug: string;
};

export default function ProjectCard({
  title,
  excerpt,
  location,
  image,
  slug,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`} className="group block overflow-hidden rounded-xl border">
      <div className="overflow-hidden">
        <img
          src={image || '/placeholder-project.jpg'}
          alt={title}
          className="h-64 w-full object-cover transition group-hover:scale-105"
        />
      </div>

      <div className="p-4">
        <h3 className="font-semibold">{title}</h3>

        {excerpt && (
          <p className="mt-2 text-sm text-neutral-600 line-clamp-2">
            {excerpt}
          </p>
        )}

        {location && (
          <p className="mt-2 text-sm text-neutral-500">
            {location}
          </p>
        )}
      </div>
    </Link>
  );
}
