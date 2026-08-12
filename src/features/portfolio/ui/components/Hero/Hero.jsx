import HeroVisual from "./HeroVisual";

function Hero({ goTo }) {
  return (
    <section
      id="home"
      className="hero relative min-h-screen overflow-hidden px-5 pb-20 pt-36 sm:px-8 lg:px-[4vw] lg:pt-44"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:70px_70px]" />

      <div className="hero-orb animate-glow pointer-events-none absolute right-[10%] top-[20%] h-72 w-72 rounded-full bg-[#635bff]/20 blur-3xl" />

      <div className="hero-orb-two animate-glow pointer-events-none absolute bottom-[5%] left-[10%] h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1450px]">
        <div className="hero-label mb-8 flex items-center gap-3 font-mono text-[8px] tracking-[.2em] text-zinc-600">
          <span className="h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_15px_#4ade80]" />
          AVAILABLE FOR CREATIVE PROJECTS
        </div>

        <h1 className="font-mono text-[18vw] font-medium leading-[.76] tracking-[-.1em] sm:text-[13vw] lg:text-[11vw]">
          <div className="overflow-hidden">
            <span className="hero-word block">I BUILD</span>
          </div>

          <div className="overflow-hidden">
            <span className="hero-word block text-[#635bff]">DIGITAL</span>
          </div>

          <div className="overflow-hidden">
            <span className="hero-word block">
              WORLDS<span className="text-white">.</span>
            </span>
          </div>
        </h1>

        <div className="absolute right-[5%] top-[25%] hidden lg:flex flex-col items-end gap-3 w-[220px]">
          <div className="flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="font-mono text-[9px] tracking-widest text-green-400">
              OPEN TO WORK
            </span>
          </div>

          <a
            href="https://ik.imagekit.io/mye1ya25f/Gemini_Generated_Image_2j4egq2j4egq2j4e.png"
            target="_blank"
            rel="noreferrer"
            className="group relative flex w-full items-center justify-between overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition-all duration-300 hover:border-[#635bff]/50 hover:bg-[#111116] shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_10px_30px_rgba(99,91,255,0.2)]"
          >
            <div className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-[#635bff]/20 to-transparent transition-transform duration-700 group-hover:translate-x-[100%]"></div>

            <div className="relative z-10 flex flex-col items-start gap-1">
              <span className="font-mono text-xs font-bold text-white tracking-widest">
                VIEW CV
              </span>
              <span className="font-mono text-[8px] text-zinc-500 group-hover:text-zinc-300 transition-colors">
                CLICK TO OPEN
              </span>
            </div>

            <div className="relative z-10 grid h-8 w-8 place-items-center rounded-full bg-[#635bff] text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-45">
              ↗
            </div>
          </a>

          <div className="flex flex-wrap justify-end gap-2 mt-1">
            <span className="rounded border border-white/10 bg-white/5 px-2 py-1 font-mono text-[8px] text-zinc-400">
              REACT
            </span>
            <span className="rounded border border-white/10 bg-white/5 px-2 py-1 font-mono text-[8px] text-zinc-400">
              NODE.JS
            </span>
            <span className="rounded border border-white/10 bg-white/5 px-2 py-1 font-mono text-[8px] text-zinc-400">
              GSAP
            </span>
          </div>
        </div>

        <div className="mt-14 grid items-end gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div className="hero-description max-w-[410px]">
            <p className="text-sm leading-8 text-zinc-500 sm:text-base">
              Frontend developer crafting modern interfaces, interactive
              experiences and websites that feel alive.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <button
                onClick={() => goTo("#work")}
                className="group flex items-center gap-10 bg-[#635bff] px-5 py-4 font-mono text-[8px] tracking-[.14em] transition hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(99,91,255,.3)]"
              >
                EXPLORE WORK
                <span className="transition group-hover:translate-x-1">↗</span>
              </button>

              <button
                onClick={() => goTo("#about")}
                className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition hover:bg-white hover:text-black"
              >
                ↓
              </button>
            </div>
          </div>

          <HeroVisual />
        </div>
      </div>

      <div className="absolute bottom-8 right-5 hidden items-center gap-3 font-mono text-[7px] tracking-[.15em] text-zinc-600 sm:flex lg:right-[4vw]">
        SCROLL TO EXPLORE
        <span className="text-[#635bff]">↓</span>
      </div>
    </section>
  );
}

export default Hero;
