function HeroVisual() {
  return (
    <div className="hero-visual relative mx-auto h-[390px] w-full max-w-[650px] sm:h-[460px]">
      {/* Background Circles */}
      <div className="absolute right-[5%] top-0 h-[420px] w-[420px] rounded-full border border-[#635bff]/15 sm:h-[520px] sm:w-[520px]" />
      <div className="absolute right-0 top-[-45px] h-[520px] w-[520px] rounded-full border border-cyan-300/5" />

      {/* Main Glassmorphism Card */}
      <div className="absolute right-[13%] top-3 z-20 h-[360px] w-[260px] rounded-[25px] border border-white/15 bg-gradient-to-br from-[#20202b] to-[#0d0d12] p-5 shadow-[0_30px_100px_rgba(0,0,0,.7)] transition-transform duration-700 hover:scale-[1.02] sm:h-[420px] sm:w-[340px]">
        <div className="flex justify-between font-mono text-[7px] tracking-[.15em] text-zinc-600">
          <span>CREATIVE</span>
          <span>01 / 03</span>
        </div>

        <div className="relative grid h-[calc(100%-35px)] place-items-center">
          {/* Rotating Ellipses */}
          <div className="absolute h-64 w-20 rotate-[25deg] rounded-[50%] border border-white/10" />
          <div className="absolute h-20 w-64 -rotate-[25deg] rounded-[50%] border border-white/10" />

          {/* Glowing Center 'S' */}
          <div className="grid h-32 w-32 place-items-center rounded-full bg-[radial-gradient(circle,#635bff55,transparent_65%)] font-mono text-[110px] leading-none text-transparent transition-all duration-500 hover:text-white [-webkit-text-stroke:1px_rgba(255,255,255,.7)]">
            S
          </div>
        </div>

        <div className="flex justify-between font-mono text-[7px] tracking-[.15em] text-zinc-600">
          <span>FULLSTACK</span>
          <span>DEVELOPER</span>
        </div>
      </div>

      {/* Badge 1: REACT (Frontend) */}
      <div className="absolute right-0 top-10 z-30 animate-[bounce_4s_infinite] rounded-xl border border-white/10 bg-[#15151ccc] p-4 backdrop-blur-xl transition hover:border-[#635bff]/50">
        <span className="block font-mono text-[6px] tracking-[.15em] text-zinc-600">
          STACK
        </span>
        <strong className="text-xs">REACT</strong>
      </div>

      {/* NAYA BADGE 2: NODE.JS (Backend) */}
      <div className="absolute left-[5%] top-[40%] z-30 animate-[bounce_5s_infinite] rounded-xl border border-white/10 bg-[#15151ccc] p-4 backdrop-blur-xl transition hover:border-green-400/50">
        <span className="block font-mono text-[6px] tracking-[.15em] text-zinc-600">
          BACKEND
        </span>
        <strong className="text-xs text-zinc-300 group-hover:text-white">
          NODE.JS
        </strong>
      </div>

      {/* Badge 3: GSAP (Motion) */}
      <div className="absolute bottom-10 right-[15%] z-30 animate-[bounce_6s_infinite] rounded-xl border border-white/10 bg-[#15151ccc] p-4 backdrop-blur-xl transition hover:border-cyan-400/50">
        <span className="block font-mono text-[6px] tracking-[.15em] text-zinc-600">
          MOTION
        </span>
        <strong className="text-xs">GSAP</strong>
      </div>
    </div>
  );
}

export default HeroVisual;
