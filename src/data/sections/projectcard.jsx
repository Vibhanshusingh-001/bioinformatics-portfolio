export default function ProjectCard({ project }) {
  return (
    <article className="border border-white/10
      rounded-xl p-6 bg-white/[0.02]
      hover:border-emerald-400/50
      transition duration-300">

      <p className="text-emerald-400 text-sm mb-3">
        {project.category}
      </p>

      <h3 className="text-xl font-bold mb-4">
        {project.title}
      </h3>

      <p className="text-gray-400 text-sm leading-7">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-5">
        {project.tools.map((tool) => (
          <span key={tool}
            className="text-xs bg-emerald-500/10
            text-emerald-300 px-3 py-1 rounded-full">
            {tool}
          </span>
        ))}
      </div>
    </article>
  );
}