function Contact() {
  return (
    <section
      id="contact"
      className="contact relative overflow-hidden bg-[#07070a] px-5 py-32 sm:px-8 lg:px-[4vw] lg:py-40"
    >
      <div className="pointer-events-none absolute right-[-5%] top-0 font-mono text-[30vw] leading-none tracking-[-.15em] text-white/[.015]">
        HI
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="font-mono text-[8px] tracking-[.18em] text-zinc-600">
          <span className="mr-5 text-[#635bff]">06</span>
          CONTACT
        </div>

        <h2 className="mt-24 font-mono text-[18vw] leading-[.75] tracking-[-.1em] sm:text-[13vw] lg:text-[11vw]">
          <div className="overflow-hidden">
            <span className="contact-line block">HAVE AN</span>
          </div>

          <div className="overflow-hidden">
            <span className="contact-line block">IDEA?</span>
          </div>

          <div className="overflow-hidden">
            <span className="contact-line block text-[#635bff]">
              LET'S TALK.
            </span>
          </div>
        </h2>

        <div className="mt-24 flex flex-col justify-between gap-12 border-t border-white/10 pt-8 sm:flex-row">
          <div>
            <span className="block font-mono text-[7px] tracking-[.15em] text-zinc-600">
              DROP ME A LINE
            </span>

            <a
              href="mailto:satyamraj3777@gmail.com"
              className="mt-4 block text-xl transition hover:text-[#635bff] sm:text-2xl"
            >
              satyamraj3777@gmail.com
            </a>
          </div>

          <div className="flex flex-wrap gap-6">
            <a
              href="https://github.com/tech-ninja-108"
              className="font-mono text-[8px] text-zinc-500 transition hover:text-white"
            >
              GITHUB ↗
            </a>

            <a
              href="https://www.linkedin.com/in/satyam-yadav-9b7252319/"
              className="font-mono text-[8px] text-zinc-500 transition hover:text-white"
            >
              LINKEDIN ↗
            </a>

            <a
              href="#"
              className="font-mono text-[8px] text-zinc-500 transition hover:text-white"
            >
              INSTAGRAM ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
