type Project = {
  title: string;
  description: string;
  tech: string[];
  href?: string;
  image?: string;
};

export function ProjectCard({ title, description, tech, href, image }: Project) {
  return (
    <article className="card overflow-hidden">
      {image && (
        <img src={image} alt="" className="w-full h-48 object-cover" loading="lazy" />
      )}
      <div className="p-6">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-gray-600">{description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {tech.map((t) => (
            <span key={t} className="inline-flex items-center rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-700">{t}</span>
          ))}
        </div>
        {href && (
          <a href={href} className="mt-4 inline-block text-primary-700 hover:text-primary-800 font-medium">
            View project →
          </a>
        )}
      </div>
    </article>
  );
}
