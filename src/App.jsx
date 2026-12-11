
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import {
  SiPython,
  SiDjango,
  SiFastapi,
  SiJavascript,
  SiReact,
  SiPostgresql,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiDocker
} from "react-icons/si";

import {
  FaCode,
  FaUtensils,
  FaUniversity,
  FaImage,
  FaCalculator,
  FaServer,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
  FaBriefcase,
  FaGraduationCap
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

const roles = [
  "Python Developer",
  "Backend Developer",
  "Full Stack Developer"
];

const links = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Contact"
];

const skills = [
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "Django", icon: SiDjango, color: "#44B78B" },
  { name: "FastAPI", icon: SiFastapi, color: "#009688" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "React.js", icon: SiReact, color: "#61DAFB" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "HTML", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: SiCss, color: "#1572B6" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" }
];

const projects = [
  {
    name: "TachyonPulse",
    description:
      "A production async and thread profiling tool. Currently contributing to backend development and profile processing.",
    icon: FaServer,
    color: "#22d3ee",
    tech: ["Python", "FastAPI", "Backend"],
    github: "https://github.com/sukesh2294/TachyonPulse",
    ongoing: true
  },
  {
    name: "Restro",
    description:
      "A simple restaurant website built as a frontend development project.",
    icon: FaUtensils,
    color: "#fb923c",
    tech: ["Frontend", "Web Development"],
    github: "https://github.com/deychotu2-cloud/rstrooo"
  },
  {
    name: "Post Management",
    description: "A project focused on post management.",
    icon: FaCode,
    color: "#a855f7",
    tech: ["Development"],
    github: "https://github.com/deychotu2-cloud/popst-management"
  },
  {
    name: "Bank Project",
    description:
      "A personal development project based on banking concepts.",
    icon: FaUniversity,
    color: "#34d399",
    tech: ["Development"],
    github: "https://github.com/deychotu2-cloud/bank-project"
  },
  {
    name: "Pro PNG Maker",
    description:
      "An image-related utility project focused on PNG files.",
    icon: FaImage,
    color: "#f472b6",
    tech: ["Utility"],
    github: "https://github.com/deychotu2-cloud/pro-png-maker"
  },
  {
    name: "Loan EMI Calculator",
    description:
      "A calculator project focused on loan EMI calculations.",
    icon: FaCalculator,
    color: "#facc15",
    tech: ["Calculator", "Utility"],
    github: "https://github.com/deychotu2-cloud/LOAN-EMI-CALCULATOR-"
  }
];

const socials = [
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    color: "#0A66C2",
    url: "https://www.linkedin.com/in/arpan-dey-301908250/"
  },
  {
    name: "GitHub",
    icon: SiGithub,
    color: "#FFFFFF",
    url: "https://github.com/deychotu2-cloud"
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    color: "#E4405F",
    url: "https://www.instagram.com/trickster_arpan/"
  },
  {
    name: "X",
    icon: FaXTwitter,
    color: "#FFFFFF",
    url: "https://x.com/Arpande49179563"
  }
];

const codeLines = [
  { text: "# A little about me", color: "#64748b" },
  { text: "class Developer:", color: "#c084fc" },
  { text: '    name = "Arpan Dey"', color: "#86efac" },
  { text: '    role = "Python Developer"', color: "#86efac" },
  { text: '    focus = "Backend"', color: "#86efac" },
  { text: "    skills = [", color: "#cbd5e1" },
  { text: '        "Python", "Django",', color: "#86efac" },
  { text: '        "FastAPI", "React"', color: "#86efac" },
  { text: "    ]", color: "#cbd5e1" },
  { text: "    learning = True", color: "#c084fc" },
  { text: "", color: "#ffffff" },
  { text: "# Always learning...", color: "#64748b" },
  { text: 'print("Keep building!")', color: "#22d3ee" }
];

const highlights = [
  {
    title: "Clean Code",
    description: "Readable and maintainable code",
    icon: FaCode,
    color: "#22d3ee"
  },
  {
    title: "Backend Systems",
    description: "APIs, databases and server logic",
    icon: FaServer,
    color: "#a855f7"
  },
  {
    title: "Continuous Learning",
    description: "Learning something new every day",
    icon: FaGraduationCap,
    color: "#34d399"
  }
];

function App() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

useEffect(() => {
  const handleScroll = () => {
    const sections = document.querySelectorAll("section[id]");

    sections.forEach((section) => {
      const top = section.offsetTop - 150;
      const bottom = top + section.offsetHeight;

      if (window.scrollY >= top && window.scrollY < bottom) {
        setActiveSection(section.id);
      }
    });
  };

  handleScroll();

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Typing animation

  useEffect(() => {

    const role = roles[roleIndex];

    const timer = setTimeout(() => {

      if (!deleting) {

        if (text === role) {
          setDeleting(true);
        } else {
          setText(role.slice(0, text.length + 1));
        }

      } else {

        if (text === "") {
          setDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        } else {
          setText(role.slice(0, text.length - 1));
        }

      }

    }, !deleting && text === role ? 1500 : deleting ? 50 : 100);

    return () => clearTimeout(timer);

  }, [text, deleting, roleIndex]);

  return (

    <div className="min-h-screen bg-[#080b18] text-white overflow-x-clip">

      {/* Navbar */}

      <nav className="sticky top-0 z-50 bg-[#080b18]/80 backdrop-blur-lg flex flex-wrap justify-between items-center px-6 md:px-16 py-6">

        <a
          href="#home"
          className="text-2xl font-bold text-cyan-400"
        >
          &lt;Arpan /&gt;
        </a>

        <div className="hidden lg:flex gap-8">

          {links.map((link) => (

            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`relative pb-2 transition-colors duration-300 ${
  activeSection === link.toLowerCase()
    ? "text-cyan-400 border-b-2 border-cyan-400"
    : "text-gray-300 hover:text-cyan-400"
}`}
            >
              {link}
            </a>

          ))}

        </div>

        <button
          className="lg:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {menuOpen && (

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden w-full flex flex-col gap-5 pt-6"
          >

            {links.map((link) => (

              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="hover:text-cyan-400"
              >
                {link}
              </a>

            ))}

          </motion.div>

        )}

      </nav>

      {/* Home Section */}

      <section
        id="home"
        className="relative isolate min-h-[85vh] flex flex-col-reverse md:flex-row items-center justify-center gap-10 md:gap-16 px-6 md:px-16 py-12 scroll-mt-24"
      >

        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="max-w-xl text-center md:text-left"
        >

          <p className="text-cyan-400 text-xl mb-4">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Arpan Dey
          </h1>

          <h2 className="text-2xl md:text-3xl text-purple-400 mb-6 min-h-10">

            {text}

            <span className="typing-cursor">|</span>

          </h2>

          <p className="text-gray-400 leading-relaxed">
            I enjoy building backend systems, REST APIs
            and modern web applications using Python
            and other web technologies.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="bg-cyan-400 text-black px-6 py-3 rounded-lg font-semibold"
            >
              View Projects
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="border border-cyan-400 px-6 py-3 rounded-lg hover:bg-cyan-400/10"
            >
              Contact Me
            </motion.a>

          </div>

          <div className="flex justify-center md:justify-start gap-6 mt-8">

            {socials.map((social) => (

              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                whileHover={{ scale: 1.2, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-300 hover:text-cyan-400 transition-colors"
              >

                <social.icon size={26} />

              </motion.a>

            ))}

          </div>

        </motion.div>

        <motion.img
          src="/Avatar.png"
          alt="Arpan's avatar"
          className="w-60 md:w-96 max-w-full rounded-full shadow-[0_0_60px_#6236ff55]"
          animate={{ y: [0, -15, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          whileHover={{ scale: 1.05, rotate: 3 }}
        />

      </section>

      {/* About Section */}

      <section
        id="about"
        className="relative px-6 md:px-16 py-24 scroll-mt-24"
      >

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >

          <p className="text-cyan-400 tracking-widest text-sm mb-3">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-cyan-400">Me</span>
          </h2>

        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">

          {/* Python Code Editor */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -5 }}
            className="code-editor bg-[#111522] border border-cyan-400/30 rounded-2xl overflow-hidden min-w-0"
          >

            <div className="flex items-center gap-2 bg-white/5 border-b border-white/10 px-5 py-4">

              <span className="w-3 h-3 rounded-full bg-red-500"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
              <span className="w-3 h-3 rounded-full bg-green-500"></span>

              <div className="flex items-center gap-2 ml-4 text-gray-400 text-sm">

                <SiPython color="#3776AB" size={18} />

                developer.py

              </div>

            </div>

            <div className="p-5 md:p-8 font-mono text-xs sm:text-sm leading-loose overflow-x-auto">

              {codeLines.map((line, index) => (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.15
                  }}
                  className="flex gap-4 whitespace-pre"
                >

                  <span className="text-gray-600 select-none w-5 shrink-0">
                    {index + 1}
                  </span>

                  <span style={{ color: line.color }}>

                    {line.text}

                    {index === codeLines.length - 1 && (
                      <span className="typing-cursor text-cyan-400">|</span>
                    )}

                  </span>

                </motion.div>

              ))}

            </div>

            <div className="flex justify-between items-center px-5 py-3 border-t border-white/10 text-xs text-gray-500">

              <div className="flex items-center gap-2">

                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>

                Ready

              </div>

              <span>Python 3</span>

            </div>

          </motion.div>

          {/* About Text */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <h3 className="text-3xl md:text-4xl font-bold mb-6">

              A little about <span className="text-cyan-400">me.</span>

            </h3>

            <p className="text-gray-300 leading-loose mb-5">

              I'm a B.Tech Computer Science and Engineering
              student with an interest in
              <span className="text-cyan-400"> backend development </span>
              and web technologies.

            </p>

            <p className="text-gray-300 leading-loose mb-5">

              I enjoy working with
              <span className="text-purple-400"> Python</span>,
              building REST APIs, designing databases and
              understanding how applications work behind
              the scenes.

            </p>

            <p className="text-gray-300 leading-loose mb-6">

              I learn by building projects, solving problems
              and exploring new technologies. I also work
              with frontend technologies to understand
              complete web applications.

            </p>

            <div className="flex flex-wrap gap-3">

              {[
                "Backend Development",
                "REST APIs",
                "Problem Solving",
                "Web Development"
              ].map((item) => (

                <motion.span
                  key={item}
                  whileHover={{ scale: 1.08 }}
                  className="bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-sm px-4 py-2 rounded-full"
                >
                  {item}
                </motion.span>

              ))}

            </div>

          </motion.div>

        </div>

        {/* Developer Highlight Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-6xl mx-auto mt-12">

          {highlights.map((item, index) => (

            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{
                y: -8,
                scale: 1.03,
                borderColor: item.color
              }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center"
            >

              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: `${item.color}15` }}
              >

                <item.icon size={28} color={item.color} />

              </div>

              <h3 className="text-lg font-bold mb-2">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm">
                {item.description}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* Skills Section */}

      <section
        id="skills"
        className="px-6 md:px-16 py-24 scroll-mt-24"
      >

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          My <span className="text-cyan-400">Skills</span>
        </motion.h2>

        <p className="text-gray-400 text-center mb-12">
          Technologies I work with and learn
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">

          {skills.map((skill, index) => (

            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/5 border border-white/10 hover:border-cyan-400 rounded-xl p-6 flex flex-col items-center gap-4 transition-colors"
            >

              <skill.icon
                size={45}
                color={skill.color}
              />

              <h3 className="font-semibold text-center">
                {skill.name}
              </h3>

            </motion.div>

          ))}

        </div>

      </section>

      {/* Projects Section */}

      <section
        id="projects"
        className="px-6 md:px-16 py-24 scroll-mt-24"
      >

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          My <span className="text-cyan-400">Projects</span>
        </motion.h2>

        <p className="text-gray-400 text-center mb-12">
          Some of the projects I have worked on
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {projects.map((project, index) => (

            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-white/5 border border-white/10 hover:border-cyan-400/60 rounded-2xl overflow-hidden flex flex-col transition-colors"
            >

              <div
                className="h-44 flex items-center justify-center"
                style={{
                  background: `radial-gradient(circle, ${project.color}25, transparent)`
                }}
              >

                <project.icon
                  size={65}
                  color={project.color}
                  className="group-hover:scale-110 transition-transform duration-300"
                />

              </div>

              <div className="p-6 flex flex-col flex-1">

                <div className="flex flex-wrap items-center gap-3 mb-4">

                  <h3 className="text-xl font-bold">
                    {project.name}
                  </h3>

                  {project.ongoing && (

                    <span className="text-xs text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full">
                      In Progress
                    </span>

                  )}

                </div>

                <p className="text-gray-400 leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">

                  {project.tech.map((tech) => (

                    <span
                      key={tech}
                      className="text-xs bg-cyan-400/10 text-cyan-400 px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.95 }}
                  className="mt-auto flex items-center justify-center gap-2 border border-white/20 hover:border-cyan-400 hover:text-cyan-400 py-3 rounded-lg transition-colors"
                >

                  <SiGithub size={20} />

                  View Source Code

                </motion.a>

              </div>

            </motion.div>

          ))}

        </div>

        <div className="text-center mt-12">

          <motion.a
            href="https://github.com/deychotu2-cloud?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-cyan-400 text-black font-semibold px-6 py-3 rounded-lg"
          >

            <SiGithub size={22} />

            View All Projects

          </motion.a>

        </div>

      </section>

      {/* Experience and Education Section */}

      <section
        id="experience"
        className="px-6 md:px-16 py-24 scroll-mt-24"
      >

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          My <span className="text-cyan-400">Journey</span>
        </motion.h2>

        <p className="text-gray-400 text-center mb-12">
          My experience and educational background
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">

          {/* Internship */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-white/5 border border-white/10 hover:border-cyan-400 rounded-2xl p-8 transition-colors"
          >

            <FaBriefcase
              size={35}
              className="text-cyan-400 mb-5"
            />

            <p className="text-cyan-400 mb-3">
              Experience
            </p>

            <h3 className="text-2xl font-bold mb-2">
              Python Developer Intern
            </h3>

            <p className="text-purple-400 mb-3">
              Infotact Solutions
            </p>

            <p className="text-gray-400 text-sm mb-4">
              December 2026 - Present
            </p>

            <p className="text-gray-300 leading-relaxed">
              Currently working on TachyonPulse, focusing
              on backend development, FastAPI and profile
              processing.
            </p>

            <span className="inline-block mt-5 text-green-400 bg-green-400/10 px-4 py-2 rounded-full text-sm">
              Ongoing Internship
            </span>

          </motion.div>

          {/* Education */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-white/5 border border-white/10 hover:border-purple-400 rounded-2xl p-8 transition-colors"
          >

            <FaGraduationCap
              size={40}
              className="text-purple-400 mb-5"
            />

            <p className="text-purple-400 mb-3">
              Education
            </p>

            <h3 className="text-2xl font-bold mb-3">
              B.Tech
            </h3>

            <p className="text-cyan-400 mb-4">
              Computer Science & Engineering
            </p>

            <p className="text-gray-300 leading-relaxed">
              Learning computer science, programming,
              software development and modern web
              technologies through practical projects.
            </p>

          </motion.div>

        </div>

      </section>

      {/* Contact Section */}

      <section
        id="contact"
        className="px-6 md:px-16 py-24 scroll-mt-24"
      >

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >

          <p className="text-cyan-400 mb-3">
            LET'S CONNECT
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="text-cyan-400">Touch</span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto mb-12">
            Interested in working together or discussing
            technology? Feel free to connect with me.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

            {socials.map((social, index) => (

              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/5 border border-white/10 hover:border-cyan-400 rounded-xl p-6 flex flex-col items-center gap-4 transition-colors"
              >

                <social.icon
                  size={35}
                  color={social.color}
                />

                <h3 className="font-semibold">
                  {social.name}
                </h3>

              </motion.a>

            ))}

          </div>

        </motion.div>

      </section>

      {/* Footer */}

      <footer className="border-t border-white/10 px-6 md:px-16 py-8">

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">

          <a
            href="#home"
            className="text-2xl font-bold text-cyan-400"
          >
            &lt;Arpan /&gt;
          </a>

          <p className="text-gray-400 text-sm">
            Made by <span className="text-cyan-400">@arpan</span>
          </p>

          <motion.a
            href="#home"
            whileHover={{ y: -5 }}
            aria-label="Back to top"
            className="bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 p-3 rounded-full"
          >

            <FaArrowUp size={18} />

          </motion.a>

        </div>

      </footer>

    </div>

  );

}

export default App;
