function SkillItem({ no, name, percent }) {
  return (
    <div className="skill-item grid grid-cols-[35px_1fr_70px] items-center gap-3 border-b border-white/10 py-6 sm:grid-cols-[50px_1fr_280px_60px] sm:gap-7">
      <span className="font-mono text-[8px] text-zinc-600">{no}</span>

      <strong className="text-lg font-medium sm:text-2xl">{name}</strong>

      <div className="hidden h-0.5 bg-zinc-800 sm:block">
        <div
          className="h-full bg-gradient-to-r from-[#635bff] to-cyan-300"
          style={{ width: percent }}
        />
      </div>

      <span className="font-mono text-[8px] text-zinc-500">{percent}</span>
    </div>
  );
}

export default SkillItem;
