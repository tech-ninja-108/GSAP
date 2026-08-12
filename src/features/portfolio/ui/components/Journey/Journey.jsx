import SectionHeader from "../../../../../shared/components/SectionHeader/SectionHeader";
import { journey } from "../../../api/portfolioData";

function Journey() {
  return (
    <section
      id="journey"
      className="mx-auto max-w-[1400px] px-5 py-28 sm:px-8 lg:px-[4vw] lg:py-36"
    >
      <SectionHeader number="04" title="JOURNEY" right="MY PROGRESS" />

      <div className="reveal mt-20 grid items-end gap-10 lg:grid-cols-[1fr_.5fr]">
        <h2 className="font-mono text-6xl leading-[.78] tracking-[-.1em] sm:text-8xl lg:text-[110px]">
          ALWAYS
          <br />
          <span className="text-[#635bff]">MOVING.</span>
        </h2>

        <p className="max-w-sm text-sm leading-7 text-zinc-500">
          Every project teaches something new. This is the journey so far.
        </p>
      </div>

      <div className="timeline mt-20 border-t border-white/10">
        {journey.map((item, index) => (
          <div
            key={item.year}
            className="timeline-item grid min-h-[180px] grid-cols-[60px_25px_1fr] gap-4 border-b border-white/10 py-8 sm:grid-cols-[140px_40px_1fr] sm:gap-8"
          >
            <span className="font-mono text-xs text-[#635bff]">
              {item.year}
            </span>

            <div className="relative flex justify-center">
              <span className="absolute h-full w-px bg-zinc-800" />

              <span className="relative z-10 mt-1 h-2.5 w-2.5 rounded-full border-2 border-[#635bff] bg-[#07070a]" />
            </div>

            <div>
              <span className="font-mono text-[7px] text-zinc-600">
                0{index + 1}
              </span>

              <h3 className="mt-2 text-xl font-medium sm:text-2xl">
                {item.title}
              </h3>

              <p className="mt-3 max-w-xl text-xs leading-7 text-zinc-500">
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Journey;
