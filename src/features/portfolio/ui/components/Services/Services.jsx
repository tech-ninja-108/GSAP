import SectionHeader from "../../../../../shared/components/SectionHeader/SectionHeader";
import { services } from "../../../api/portfolioData";

function Services() {
  return (
    <section
      id="services"
      className="bg-[#111116] px-5 py-28 sm:px-8 lg:px-[4vw] lg:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader number="05" title="SERVICES" right="WHAT I CAN DO" />

        <div className="reveal mt-20 grid items-end gap-10 lg:grid-cols-[1fr_.5fr]">
          <h2 className="font-mono text-6xl leading-[.78] tracking-[-.1em] sm:text-8xl lg:text-[110px]">
            LET'S MAKE
            <br />
            <span>IT HAPPEN.</span>
          </h2>

          <p className="max-w-sm text-sm leading-7 text-zinc-500">
            From a simple landing page to an animated digital experience, I
            enjoy building things that people remember.
          </p>
        </div>

        <div className="services-grid mt-20 grid gap-px bg-white/10 sm:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.no}
              className="service-card flex min-h-[350px] flex-col justify-between bg-[#111116] p-7 transition duration-500 hover:bg-[#181820]"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[8px] text-zinc-600">
                  {service.no}
                </span>

                <span className="grid h-14 w-14 place-items-center rounded-full border border-white/10 text-xl text-[#635bff]">
                  {service.icon}
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-medium">{service.title}</h3>

                <p className="mt-4 max-w-md text-xs leading-7 text-zinc-500">
                  {service.text}
                </p>

                <button
                  type="button"
                  className="mt-6 flex items-center gap-5 font-mono text-[7px] tracking-[.15em]"
                >
                  EXPLORE
                  <span className="text-[#635bff]">↗</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
