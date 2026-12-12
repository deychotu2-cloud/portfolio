import { useEffect, useRef } from "react";
import gsap from "gsap";

function Intro({ onComplete }) {
  const introRef = useRef(null);

  useEffect(() => {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: onComplete,
      });

      gsap.set(".intro-letter", {
        x: (i) => (i % 2 === 0 ? -400 : 400),
        y: (i) => (i % 2 === 0 ? -300 : 300),
        rotation: (i) => (i % 2 === 0 ? -180 : 180),
        rotationX: 180,
        scale: 0.2,
        opacity: 0,
      });

      gsap.set(".intro-portfolio-letter", {
        y: 200,
        rotationX: -120,
        opacity: 0,
      });

      tl.from(".intro-symbol", {
        scale: 0,
        rotation: 360,
        opacity: 0,
        duration: 0.7,
        ease: "back.out(2)",
      })

        .to(".intro-symbol", {
          scale: 3,
          opacity: 0,
          duration: 0.4,
        })

        .to(".intro-letter", {
          x: 0,
          y: 0,
          rotation: 0,
          rotationX: 0,
          scale: 1,
          opacity: 1,
          duration: 1.3,
          stagger: 0.12,
          ease: "expo.out",
        })

        .from(".intro-subtitle", {
          y: 25,
          opacity: 0,
          duration: 0.6,
        }, "-=0.5")

        .to(".intro-name", {
          scale: 1.12,
          duration: 0.7,
          ease: "power2.inOut",
        })

        .to(".intro-letter", {
          y: (i) => (i % 2 === 0 ? -250 : 250),
          rotation: (i) => (i % 2 === 0 ? -90 : 90),
          scale: 0.5,
          opacity: 0,
          stagger: 0.06,
          duration: 0.6,
          ease: "power3.in",
        })

        .to(".intro-subtitle", {
          opacity: 0,
          duration: 0.2,
        }, "<")

        .to(".intro-portfolio-letter", {
          y: 0,
          rotationX: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.07,
          ease: "back.out(1.5)",
        }, "-=0.2")

        .to(".intro-portfolio", {
          scale: 1.08,
          duration: 0.6,
        })

        .to(".intro-flash", {
          opacity: 0.65,
          duration: 0.12,
        })

        .to(".intro-flash", {
          opacity: 0,
          duration: 0.2,
        })

        .to(".intro-portfolio", {
          scale: 2,
          opacity: 0,
          duration: 0.6,
          ease: "power3.in",
        })

        .to(".intro-panel-left", {
          xPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
        }, "-=0.2")

        .to(".intro-panel-right", {
          xPercent: 100,
          duration: 0.9,
          ease: "power4.inOut",
        }, "<")

        .to(".intro-screen", {
          opacity: 0,
          duration: 0.2,
        });

    }, introRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={introRef} className="intro-screen">

      <div className="intro-panel-left" />
      <div className="intro-panel-right" />

      <div className="intro-grid" />
      <div className="intro-noise" />
      <div className="intro-glow" />
      <div className="intro-bubbles" aria-hidden="true">
  {Array.from({ length: 35 }, (_, i) => (
    <span
      key={i}
      style={{
        "--x": `${(i * 37) % 100}%`,
        "--size": `${8 + (i * 13) % 65}px`,
        "--duration": `${4 + (i % 7)}s`,
        "--delay": `${-(i % 10)}s`,
        "--drift": `${(i % 2 === 0 ? 1 : -1) * 100}px`,
      }}
    />
  ))}
</div>

      <div className="intro-symbol">!</div>

      <div className="intro-name">
        {"ARPAN".split("").map((letter, index) => (
          <span className="intro-letter" key={index}>
            {letter}
          </span>
        ))}
      </div>

      <div className="intro-subtitle">
        PYTHON / BACKEND / FULL STACK
      </div>

      <div className="intro-portfolio">
        {"PORTFOLIO".split("").map((letter, index) => (
          <span
            className="intro-portfolio-letter"
            key={index}
          >
            {letter}
          </span>
        ))}
      </div>

      <div className="intro-flash" />

      <button
        className="intro-skip"
        onClick={onComplete}
      >
        SKIP INTRO ↗
      </button>

    </div>
  );
}

export default Intro;