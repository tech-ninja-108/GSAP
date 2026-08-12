import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioAnimations(enabled = true) {
  useLayoutEffect(() => {
    if (!enabled) return;

    const context = gsap.context(() => {
      const intro = gsap.timeline();

      intro
        .from(".nav-animation", {
          y: -30,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        })
        .from(
          ".hero-label",
          {
            y: 30,
            opacity: 0,
            duration: 0.5,
          },
          "-=.3",
        )
        .from(
          ".hero-word",
          {
            yPercent: 110,
            opacity: 0,
            stagger: 0.1,
            duration: 1,
            ease: "power4.out",
          },
          "-=.2",
        )
        .from(
          ".hero-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.6,
          },
          "-=.5",
        )
        .from(
          ".hero-visual",
          {
            scale: 0.75,
            opacity: 0,
            rotate: -5,
            duration: 1,
            ease: "back.out(1.4)",
          },
          "-=.7",
        );

      gsap.to(".hero-orb", {
        y: -35,
        x: 25,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-orb-two", {
        y: 35,
        x: -25,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-visual", {
        yPercent: -12,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.from(element, {
          y: 70,
          opacity: 0,
          duration: 0.9,
          ease: "power4.out",
          scrollTrigger: {
            trigger: element,
            start: "top 84%",
            once: true,
          },
        });
      });

      gsap.utils.toArray(".project-card").forEach((card, index) => {
        gsap.from(card, {
          y: 100,
          opacity: 0,
          scale: 0.95,
          duration: 0.9,
          delay: index * 0.08,
          ease: "power4.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        });
      });

      gsap.utils.toArray(".skill-item").forEach((item, index) => {
        gsap.from(item, {
          x: -50,
          opacity: 0,
          duration: 0.7,
          delay: index * 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".skills-list",
            start: "top 80%",
            once: true,
          },
        });
      });

      gsap.utils.toArray(".service-card").forEach((card, index) => {
        gsap.from(card, {
          y: 80,
          opacity: 0,
          rotateX: 10,
          duration: 0.8,
          delay: index * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".services-grid",
            start: "top 80%",
            once: true,
          },
        });
      });

      gsap.from(".timeline-item", {
        x: -80,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".timeline",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".contact-line", {
        yPercent: 120,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".contact",
          start: "top 75%",
          once: true,
        },
      });
    });

    return () => context.revert();
  }, [enabled]);
}
