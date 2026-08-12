function SectionHeader({ number, title, right }) {
  return (
    <div className="reveal flex items-center justify-between border-b border-white/10 pb-5 font-mono text-[7px] tracking-[.18em] text-zinc-600">
      <div className="flex gap-5">
        <span className="text-[#635bff]">{number}</span>

        <strong className="font-normal text-zinc-300">{title}</strong>
      </div>

      <span>{right}</span>
    </div>
  );
}

export default SectionHeader;
