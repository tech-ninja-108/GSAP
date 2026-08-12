function ProjectCard({ project, index }) {
  return (
    <article
      className={`project-card group rounded-2xl border border-white/10 bg-[#111116] p-4 transition duration-500 hover:-translate-y-2 hover:border-[#635bff]/50 ${
        index % 2 === 1 ? "lg:mt-24" : ""
      }`}
    >
      <div className="relative h-[330px] overflow-hidden rounded-xl bg-black sm:h-[430px]">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-center object-cover opacity-70 transition duration-1000 group-hover:scale-105 group-hover:opacity-100"
        />

        <div className="absolute left-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-black/60 font-mono text-[8px] backdrop-blur-xl">
          {project.number}
        </div>

        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title}`}
            className="absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-black/60 text-lg backdrop-blur-xl transition duration-300 group-hover:rotate-45 group-hover:bg-[#635bff]"
          >
            ↗
          </a>
        ) : (
          <div className="absolute bottom-5 right-5 flex h-12 items-center justify-center rounded-full border border-white/15 bg-black/60 px-4 font-mono text-[8px] tracking-[.12em] text-zinc-500 backdrop-blur-xl cursor-not-allowed">
            COMING SOON
          </div>
        )}

        <div className="absolute bottom-5 left-5 rounded-full border border-white/10 bg-black/60 px-3 py-2 font-mono text-[7px] tracking-[.12em] text-zinc-300 backdrop-blur-xl">
          {project.category}
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-5">
        <div>
          <h3 className="text-3xl font-medium tracking-tight">
            {project.title}
          </h3>

          <p className="mt-3 max-w-xl text-xs leading-6 text-zinc-500">
            {project.description}
          </p>
        </div>

        <span className="shrink-0 font-mono text-[8px] text-zinc-600">
          {project.year}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 px-3 py-2 font-mono text-[7px] text-zinc-500 transition group-hover:border-[#635bff]/30 group-hover:text-zinc-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

export default ProjectCard;
