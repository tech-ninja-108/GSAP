import { useScrollTo } from "../../../features/portfolio/hooks/useScrollTo";

function Footer() {
  const { scrollToTop } = useScrollTo();

  return (
    <footer className="grid gap-5 border-t border-white/10 bg-[#050507] px-5 py-8 font-mono text-[7px] tracking-[.12em] text-zinc-600 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-[4vw]">
      <div className="text-lg font-semibold text-white">
        SATYAM<span className="text-[#635bff]">.</span>
      </div>

      <div>© 2026 SATYAM</div>

      <div>BUILT WITH REACT + GSAP</div>

      <button
        type="button"
        onClick={scrollToTop}
        className="text-left transition hover:text-white lg:text-right"
      >
        BACK TO TOP ↑
      </button>
    </footer>
  );
}

export default Footer;
