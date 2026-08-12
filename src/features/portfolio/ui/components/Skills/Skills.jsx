// import SectionHeader from "../../../../shared/components/SectionHeader/SectionHeader";
// import SkillItem from "./SkillItem";
// import { skills } from "../../../portfolio/api/portfolioData";

import SectionHeader from "../../../../../shared/components/SectionHeader/SectionHeader";
import { skills } from "../../../api/portfolioData";
import SkillItem from "./SkillItem";

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#0d0d11] px-5 py-28 sm:px-8 lg:px-[4vw] lg:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader number="02" title="SKILLS" right="WHAT I USE" />

        <div className="reveal mt-20 grid items-end gap-10 lg:grid-cols-[1fr_.5fr]">
          <h2 className="font-mono text-6xl leading-[.78] tracking-[-.1em] sm:text-8xl lg:text-[110px]">
            TOOLS
            <br />
            <span className="text-[#635bff]">I LOVE.</span>
          </h2>

          <p className="max-w-sm text-sm leading-7 text-zinc-500">
            A constantly evolving toolkit for creating responsive interfaces and
            immersive web experiences.
          </p>
        </div>

        <div className="skills-list mt-20 border-t border-white/10">
          {skills.map(([no, name, percent]) => (
            <SkillItem key={name} no={no} name={name} percent={percent} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
