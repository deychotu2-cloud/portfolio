import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import {
  SiPython,
  SiDjango,
  SiFastapi,
  SiReact,
  SiJavascript,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiDocker,
  SiTailwindcss,
  SiHtml5,
  SiCss,
} from "react-icons/si";

import {
  FaLinkedin,
  FaInstagram,
  FaXTwitter,
  FaArrowUpRightFromSquare,
  FaArrowDown,
  FaBars,
  FaXmark,
} from "react-icons/fa6";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "Python", icon: SiPython },
  { name: "Django", icon: SiDjango },
  { name: "FastAPI", icon: SiFastapi },
  { name: "JavaScript", icon: SiJavascript },
  { name: "React", icon: SiReact },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "HTML", icon: SiHtml5 },
  { name: "CSS", icon: SiCss },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "Docker", icon: SiDocker },
];

const projects = [
  {
    name: "TachyonPulse",
    type: "BACKEND DEVELOPMENT",
    description:
      "A production profiling tool for Python async and thread performance. Currently working on backend development.",
    stack: ["Python", "FastAPI"],
    url: "https://github.com/sukesh2294/TachyonPulse",
    ongoing: true,
  },
  {
    name: "Restro",
    type: "WEB DEVELOPMENT",
    description:
      "A restaurant website with a simple and modern frontend interface.",
    stack: ["Frontend", "Web"],
    url: "https://github.com/deychotu2-cloud/rstrooo",
    live: "https://deychotu2-cloud.github.io/rstrooo/",
  },
  {
    name: "Post Management",
    type: "APPLICATION",
    description:
      "An application for creating and managing posts.",
    stack: ["Web Development"],
    url: "https://github.com/deychotu2-cloud/popst-management",
    live: "https://deychotu2-cloud.github.io/popst-management/",
  },
  {
    name: "Bank Project",
    type: "PROGRAMMING",
    description:
      "A project based on basic banking operations and application logic.",
    stack: ["Programming"],
    url: "https://github.com/deychotu2-cloud/bank-project",
  },
  {
    name: "Pro PNG Maker",
    type: "UTILITY TOOL",
    description:
      "A utility project for working with PNG images.",
    stack: ["Utility", "Web"],
    url: "https://github.com/deychotu2-cloud/pro-png-maker",
    live: "https://deychotu2-cloud.github.io/png-maker/",
  },
  {
    name: "Loan EMI Calculator",
    type: "WEB APPLICATION",
    description:
      "A simple application for calculating loan installments.",
    stack: ["Calculator", "Web"],
    url: "https://github.com/deychotu2-cloud/LOAN-EMI-CALCULATOR-",
    live: "https://deychotu2-cloud.github.io/LOAN-EMI-CALCULATOR-/",
  },
];

const socials = [
  {
    name: "GitHub",
    icon: SiGithub,
    url: "https://github.com/deychotu2-cloud",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/arpan-dey-301908250/",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    url: "https://www.instagram.com/trickster_arpan/",
  },
  {
    name: "Twitter",
    icon: FaXTwitter,
    url: "https://x.com/Arpande49179563",
  },
];

const links = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Contact",
];

function App() {
  const root = useRef(null);
  const cursor = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      anchors: true,
    });

    const update = (time) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
        scrollTrigger: {
          trigger: ".hero",
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none restart none",
        },
      });

      tl.from(".navbar", {
        y: -150,
        opacity: 0,
        duration: 1,
      })

        .from(
          ".hero-label span",
          {
            x: (i) => (i === 0 ? -300 : 300),
            opacity: 0,
            duration: 1,
            stagger: 0.1,
          },
          "-=0.7"
        )

        .from(
          ".hero-title",
          {
            y: -250,
            rotation: -15,
            scale: 1.5,
            opacity: 0,
            duration: 1.8,
          },
          "-=0.8"
        )

        .from(
          ".hero-portrait",
          {
            y: 400,
            rotation: 20,
            scale: 0.3,
            opacity: 0,
            duration: 1.8,
            ease: "back.out(1.3)",
          },
          "-=1.4"
        )

        .from(
          ".floating-tag",
          {
            x: (i) => (i % 2 === 0 ? -600 : 600),
            rotation: (i) => (i % 2 === 0 ? -90 : 90),
            scale: 0,
            opacity: 0,
            duration: 1.4,
            stagger: 0.15,
            ease: "back.out(1.5)",
          },
          "-=1.2"
        )

        .from(
          ".hero-bottom > *",
          {
            y: 200,
            opacity: 0,
            rotation: 10,
            duration: 1.2,
            stagger: 0.2,
          },
          "-=0.8"
        );

      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 65,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, root);

    const moveCursor = (event) => {
      if (cursor.current) {
        cursor.current.style.left = `${event.clientX}px`;
        cursor.current.style.top = `${event.clientY}px`;
      }
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      ctx.revert();
      gsap.ticker.remove(update);
      lenis.destroy();
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <div ref={root} className="website">
      <div ref={cursor} className="cursor-glow" />

      <div className="noise" />

      {/* BACKGROUND BUBBLES */}

      <div className="website-bubbles" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => (
          <span
            key={i}
            style={{
              "--x": `${(i * 37) % 100}%`,
              "--size": `${10 + (i * 13) % 70}px`,
              "--duration": `${6 + (i % 8)}s`,
              "--delay": `${-(i % 12)}s`,
              "--drift": `${i % 2 === 0 ? 100 : -100}px`,
            }}
          />
        ))}
      </div>

      {/* NAVBAR */}

      <nav className="navbar">
        <a href="#home" className="brand">
          AD<span>.</span>
        </a>

        <div className="desktop-nav">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`}>
              {link}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-contact">
          LET'S TALK <FaArrowUpRightFromSquare />
        </a>

        <button
          className="menu-button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaXmark /> : <FaBars />}
        </button>

        {menuOpen && (
          <div className="mobile-nav">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO SECTION */}

      <section id="home" className="hero">
        <div className="hero-grid" />

        <div className="red-glow" />

        <div className="hero-label">
          <span>INDEPENDENT DEVELOPER</span>
          <span>PORTFOLIO / 2026</span>
        </div>

        <h1 className="hero-title">PORTFOLIO</h1>

        <div className="hero-portrait">
          <img src="/Avatar.png" alt="Arpan Dey avatar" />
        </div>

        <motion.div
          className="floating-tag tag-python"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <SiPython /> Python
        </motion.div>

        <motion.div
          className="floating-tag tag-react"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <SiReact /> React
        </motion.div>

        <motion.div
          className="floating-tag tag-django"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        >
          <SiDjango /> Django
        </motion.div>

        <motion.div
          className="floating-tag tag-fastapi"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4.5, repeat: Infinity }}
        >
          <SiFastapi /> FastAPI
        </motion.div>

        <div className="hero-bottom">
          <div>
            <p className="eyebrow">HELLO, I'M</p>

            <h2>
              ARPAN DEY<span>.</span>
            </h2>

            <div className="hero-role role-flip">
              <div className="role-track">
                <span>Python Developer</span>
                <span>Backend Developer</span>
                <span>Full Stack Developer</span>
                <span>Python Developer</span>
              </div>
            </div>
          </div>

          <a
            href="#about"
            className="scroll-button"
            aria-label="Scroll to about section"
          >
            <FaArrowDown />
          </a>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              EXPLORE MY WORK
              <FaArrowUpRightFromSquare />
            </a>

            <p>Building. Learning. Improving.</p>
          </div>
        </div>
      </section>

      {/* MARQUEE */}

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 8 }, (_, index) => (
            <span key={index}>
              PYTHON <b>✳</b> BACKEND <b>✳</b>
              DEVELOPMENT <b>✳</b>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT SECTION */}

      <section id="about" className="section">
        <div className="section-label reveal">
          01 / INTRODUCTION
        </div>

        <h2 className="section-title reveal">
          BEHIND THE <span>CODE.</span>
        </h2>

        <div className="about-grid">
          <div className="editor reveal">
            <div className="editor-header">
              <div className="editor-dots">
                <i />
                <i />
                <i />
              </div>

              <span>developer.py</span>
            </div>

            <pre>
              <code>
                <span className="code-red">class </span>

                <span className="code-yellow">
                  Developer
                </span>

                {":\n\n"}
                {"    "}

                <span className="code-red">def </span>

                {"__init__(self):\n"}
                {"        self.name = "}

                <span className="code-green">
                  "Arpan Dey"
                </span>

                {"\n        self.role = "}

                <span className="code-green">
                  "Python Developer"
                </span>

                {"\n        self.focus = "}

                <span className="code-green">
                  "Backend"
                </span>

                {"\n\n    "}

                <span className="code-red">def </span>

                {"build(self):\n        "}

                <span className="code-red">
                  return{" "}
                </span>

                <span className="code-green">
                  "Keep improving"
                </span>
              </code>
            </pre>

            <div className="editor-footer">
              <span>● Ready</span>
              <span>Python 3</span>
            </div>
          </div>

          <div className="about-content reveal">
            <h3>
              I build things that work
              <span> behind the scenes.</span>
            </h3>

            <p>
              I'm a B.Tech Computer Science and Engineering
              student interested in backend development and
              building web applications.
            </p>

            <p>
              I work with Python, Django, FastAPI, REST APIs
              and databases. I enjoy understanding how
              applications work beyond the user interface.
            </p>

            <p>
              Currently, I'm improving my development skills
              through hands-on projects and practical experience.
            </p>

            <a href="#experience" className="text-link">
              MORE ABOUT MY JOURNEY
              <FaArrowUpRightFromSquare />
            </a>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}

      <section id="skills" className="section">
        <div className="section-label reveal">
          02 / TECHNOLOGIES
        </div>

        <h2 className="section-title reveal">
          MY TECH <span>STACK.</span>
        </h2>

        <div className="skills-grid">
          {skills.map(({ name, icon: Icon }, index) => (
            <div className="skill-card reveal" key={name}>
              <span className="skill-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <Icon />

              <h3>{name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}

      <section id="projects" className="section">
        <div className="section-label reveal">
          03 / SELECTED WORK
        </div>

        <h2 className="section-title reveal">
          FEATURED <span>PROJECTS.</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              className="project-card reveal"
              key={project.name}
            >
              <div className="project-top">
                <span>
                  PROJECT / {String(index + 1).padStart(2, "0")}
                </span>

                {project.ongoing && (
                  <span className="ongoing">
                    ● ONGOING
                  </span>
                )}
              </div>

              <div className="project-visual">
                <span className="project-bg-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="project-preview-content">
                  <SiGithub />

                  <h2>{project.name}</h2>

                  <p>{project.type}</p>
                </div>

                <div className="project-scanline" />
              </div>

              <p className="project-type">
                {project.type}
              </p>

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tags">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              {/* GITHUB SOURCE LINK */}

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                VIEW SOURCE
                <FaArrowUpRightFromSquare />
              </a>

              {/* LIVE DEMO LINK */}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="live-demo"
                >
                  LIVE DEMO
                  <FaArrowUpRightFromSquare />
                </a>
              )}
            </article>
          ))}
        </div>

        <a
          href="https://github.com/deychotu2-cloud"
          target="_blank"
          rel="noopener noreferrer"
          className="outline-button"
        >
          VIEW ALL PROJECTS
          <FaArrowUpRightFromSquare />
        </a>
      </section>

      {/* EXPERIENCE SECTION */}

      <section id="experience" className="section">
        <div className="section-label reveal">
          04 / MY JOURNEY
        </div>

        <h2 className="section-title reveal">
          EXPERIENCE<span>.</span>
        </h2>

        <div className="experience-card reveal">
          <div>
            <p className="eyebrow">
              DEC 2026 — PRESENT
            </p>

            <h3>Python Developer Intern</h3>

            <h4>Infotact Solutions</h4>

            <p>
              Working on TachyonPulse, focusing on backend
              development, FastAPI and profile processing.
            </p>
          </div>

          <span className="ongoing">
            ● ONGOING
          </span>
        </div>

        <div className="experience-card reveal">
          <div>
            <p className="eyebrow">EDUCATION</p>

            <h3>B.Tech</h3>

            <h4>Computer Science & Engineering</h4>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}

      <section id="contact" className="section contact">
        <div className="section-label reveal">
          05 / GET IN TOUCH
        </div>

        <h2 className="contact-title reveal">
          LET'S BUILD
          <br />
          SOMETHING<span>.</span>
        </h2>

        <p className="reveal">
          Open to learning, collaboration and new opportunities.
        </p>

        <div className="social-grid reveal">
          {socials.map(({ name, icon: Icon, url }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon />

              {name}

              <FaArrowUpRightFromSquare />
            </a>
          ))}
        </div>
      </section>

      {/* FOOTER */}

      <footer>
        <span>© 2026 ARPAN DEY</span>

        <span>DESIGNED & DEVELOPED BY @ARPAN</span>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;