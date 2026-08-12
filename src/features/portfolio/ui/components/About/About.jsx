// import SectionHeader from "../../../../shared/components/SectionHeader/SectionHeader";
// import { aboutHighlights } from "../../../portfolio/api/portfolioData";
import { aboutHighlights } from "../../../api/portfolioData.js";

import SectionHeader from "../../../../../shared/components/SectionHeader/SectionHeader";

function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1500px] px-5 py-28 sm:px-8 lg:px-[4vw] lg:py-36"
    >
      <SectionHeader number="01" title="ABOUT ME" right="WHO I AM" />

      <div className="mt-20 grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <div className="reveal group relative h-[480px] overflow-hidden rounded-2xl sm:h-[600px]">
          <img
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=90"
            alt="Creative workspace"
            className="h-full w-full object-cover grayscale transition duration-1000 group-hover:scale-105 group-hover:grayscale-0"
          />

          <div className="absolute bottom-5 left-5 right-5 flex justify-between rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-[7px] tracking-[.15em] text-zinc-400 backdrop-blur-xl">
            <span>CREATIVE MIND</span>
            <span>01</span>
          </div>
        </div>

        <div className="reveal">
          <span className="font-mono text-[8px] tracking-[.18em] text-[#635bff]">
            A LITTLE ABOUT ME
          </span>

          <h2 className="mt-6 font-mono text-5xl leading-[.82] tracking-[-.09em] sm:text-7xl">
            CODE IS MY
            <br />
            <span className="text-[#635bff]">CREATIVE</span>
            <br />
            LANGUAGE.
          </h2>

          <p className="mt-9 max-w-xl text-sm leading-8 text-zinc-500">
            I'm Satyam, a Computer Science student and frontend developer who
            enjoys turning ideas into polished digital experiences.
          </p>

          <p className="mt-4 max-w-xl text-sm leading-8 text-zinc-500">
            I work with React, JavaScript, Tailwind CSS and GSAP to build
            interfaces that are functional, responsive and visually memorable.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-[#635bff] font-mono text-xl">
              S
            </div>

            <div>
              <strong className="block text-sm">Satyam</strong>

              <span className="font-mono text-[7px] text-zinc-600">
                FRONTEND DEVELOPER
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-px bg-white/10 sm:grid-cols-3">
        {aboutHighlights.map(([no, title, text]) => (
          <div key={no} className="reveal min-h-[190px] bg-[#111116] p-7">
            <span className="font-mono text-[8px] text-[#635bff]">{no}</span>

            <strong className="mt-14 block text-sm tracking-wider">
              {title}
            </strong>

            <p className="mt-3 text-xs text-zinc-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
