import { useEffect, useRef } from "react";
import gsap from "gsap";

function Loader() {
  const loaderRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // 1. Text ko neeche se fade-in karte hue upar laana
    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
    )
      // 2. Thodi der ruk kar text ko gayab karna
      .to(textRef.current, {
        opacity: 0,
        y: -40,
        duration: 0.5,
        delay: 0.4,
        ease: "power3.in",
      })
      // 3. Poore black background ko upar slide karke hata dena
      .to(loaderRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: "expo.inOut",
      });
  }, []);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#07070a] text-white"
    >
      <div className="overflow-hidden">
        <h1
          ref={textRef}
          className="font-mono text-4xl font-bold tracking-[0.2em] md:text-6xl"
        >
          SATYAM<span className="text-[#635bff]">.</span>
        </h1>
      </div>
    </div>
  );
}

export default Loader;
