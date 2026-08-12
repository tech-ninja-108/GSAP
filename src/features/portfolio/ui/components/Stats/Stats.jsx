import { stats } from "../../../api/portfolioData";

function Stats() {
  return (
    <section className="relative overflow-hidden bg-[#635bff] px-5 py-24 sm:px-8 lg:px-[4vw]">
      <div className="pointer-events-none absolute -right-40 -top-60 h-[600px] w-[600px] rounded-full bg-white/10 blur-2xl" />

      <div className="relative z-10 mx-auto grid max-w-[1400px] gap-px bg-white/20 sm:grid-cols-3">
        {stats.map(([label, number, text]) => (
          <div key={label} className="reveal min-h-[260px] bg-[#635bff] p-7">
            <span className="font-mono text-[7px] tracking-[.15em] opacity-70">
              {label}
            </span>

            <strong className="mt-16 block font-mono text-7xl leading-none tracking-[-.1em] sm:text-8xl">
              {number}
            </strong>

            <p className="mt-7 text-xs opacity-60">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;
