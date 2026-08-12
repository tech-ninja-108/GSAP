function Marquee() {
  const words = ["DESIGN", "DEVELOP", "CREATE", "ANIMATE", "BUILD"];

  const marqueeWords = [...words, ...words, ...words, ...words];

  return (
    <section className="overflow-hidden border-y border-white/10 bg-[#635bff] py-5">
      <div className="animate-marquee flex w-max">
        {marqueeWords.map((word, index) => (
          <div
            key={`${word}-${index}`}
            className="flex items-center gap-12 px-6 font-mono text-xs tracking-[.15em] text-white"
          >
            {word}
            <span>✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Marquee;
