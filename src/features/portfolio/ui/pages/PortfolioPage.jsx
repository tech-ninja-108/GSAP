import { useEffect, useReducer, useRef } from "react";
import Loader from "../../../../shared/components/Loader/Loader";
import {
  initialPortfolioState,
  portfolioActions,
  portfolioReducer,
} from "../../state/portfolioState";
import { useScrollTo } from "../../hooks/useScrollTo";
import { usePortfolioAnimations } from "../../hooks/usePortfolioAnimations";
import Navbar from "../../../../shared/components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Marquee from "../../../../shared/components/Marquee/Marquee";
import About from "../components/About/About";
import Skills from "../components/Skills/Skills";
import Journey from "../components/Journey/Journey";
import Services from "../components/Services/Services";
import Stats from "../components/Stats/Stats";
import Contact from "../components/Contact/Contact";
import Footer from "../../../../shared/components/Footer/Footer";
import Projects from "../../../portfolio/ui/components/Projects/Projects";

function PortfolioPage() {
  const app = useRef(null);

  const [state, dispatch] = useReducer(portfolioReducer, initialPortfolioState);

  const { loading, menuOpen } = state;

  const goTo = useScrollTo();

  usePortfolioAnimations(app, loading);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch({
        type: portfolioActions.finishLoading,
      });
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  const handleMenuToggle = () => {
    dispatch({
      type: portfolioActions.toggleMenu,
    });
  };

  const handleGoTo = (id) => {
    dispatch({
      type: portfolioActions.closeMenu,
    });

    goTo(id);
  };

  return (
    <div ref={app} className="min-h-screen overflow-hidden bg-[#07070a]">
      {loading && <Loader />}

      <Navbar
        menuOpen={menuOpen}
        onMenuToggle={handleMenuToggle}
        goTo={handleGoTo}
      />

      <Hero goTo={handleGoTo} />

      <Marquee />

      <About />

      <Skills />

      <Projects />

      <Journey />

      <Services />

      <Stats />

      <Contact />

      <Footer />
    </div>
  );
}

export default PortfolioPage;
