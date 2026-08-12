// import SectionHeader from "../../../../shared/components/SectionHeader/SectionHeader";
// import ProjectCard from "./ProjectCard";
// import { projectss } from "../../../portfolio/api/portfolioData";
import { projectss } from "../../../api/portfolioData";

import SectionHeader from "../../../../../shared/components/SectionHeader/SectionHeader";
import ProjectCard from "./ProjectsCard";

function projects() {
  return (
    <section
      id="work"
      className="bg-[#09090c] px-5 py-28 sm:px-8 lg:px-[4vw] lg:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          number="03"
          title="SELECTED WORK"
          right="RECENT PROJECTS"
        />

        <div className="reveal mt-20 grid items-end gap-10 lg:grid-cols-[1fr_.5fr]">
          <div>
            <span className="font-mono text-[8px] tracking-[.18em] text-[#635bff]">
              SELECTED CASE STUDIES
            </span>

            <h2 className="mt-6 font-mono text-6xl leading-[.78] tracking-[-.1em] sm:text-8xl lg:text-[110px]">
              THINGS
              <br />
              I'VE <span className="text-[#635bff]">BUILT.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-zinc-500">
            A selection of projects exploring interfaces, products, animation
            and frontend development.
          </p>
        </div>

        <div className="mt-20 grid gap-7 lg:grid-cols-2">
          {projectss.map((project, index) => (
            <ProjectCard key={project.number} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default projects;
