// import { navLinks } from "../../../features/portfolio/api/portfolioData";
import { navLinks } from "../../../features/portfolio/api/portfolioData";

function Navbar({ menuOpen, onMenuToggle, goTo }) {
  return (
    <header className="nav-animation fixed left-0 top-0 z-[5000] flex h-[76px] w-full items-center justify-between border-b border-white/10 bg-[#07070acc] px-5 backdrop-blur-xl sm:px-8 lg:px-[4vw]">
      <button
        type="button"
        onClick={() => goTo("#home")}
        className="flex items-center gap-3 text-left"
      >
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#756dff] to-[#3932ff] font-mono text-sm font-bold shadow-[0_0_30px_rgba(99,91,255,.3)]">
          S
        </span>

        <span className="font-bold tracking-[.12em]">
          SATYAM
          <small className="block text-[6px] tracking-[.25em] text-zinc-600">
            DEVELOPER
          </small>
        </span>
      </button>

      <nav className="hidden items-center gap-6 lg:flex">
        {navLinks.map((item) => (
          <button key={item.id} type="button" onClick={() => goTo(item.id)}>
            {item.label}
          </button>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => goTo("#contact")}
        className="hidden border border-white/15 px-4 py-3 font-mono text-[8px] tracking-[.13em] transition hover:bg-white hover:text-black lg:block"
      >
        LET'S TALK <span className="text-[#635bff]">↗</span>
      </button>

      <button
        type="button"
        aria-label="Toggle menu"
        onClick={onMenuToggle}
        className="flex flex-col gap-1.5 lg:hidden"
      >
        <span className="h-px w-6 bg-white" />
        <span className="ml-auto h-px w-4 bg-[#635bff]" />
      </button>

      <div
        className={`absolute left-3 right-3 top-[68px] rounded-2xl border border-white/10 bg-[#111116f5] p-4 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
      >
        {navLinks.map((item, index) => (
          <button
            type="button"
            key={item.id}
            onClick={() => goTo(item.id)}
            className="flex w-full items-center gap-4 border-b border-white/10 py-4 text-left font-mono text-xs"
          >
            <span className="text-[#635bff]">
              {String(index + 1).padStart(2, "0")}
            </span>
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}

export default Navbar;
