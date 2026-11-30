import React, { useEffect, useRef, useState } from "react";
import {
  GitBranch,
  Share2,
  Code2,
  ExternalLink,
  Mail,
  Smartphone,
  MapPin,
  Menu,
  X,
  Briefcase,
  GraduationCap,
  Award,
  Sparkles,
  Terminal,
  FolderGit2,
  User,
  Send
} from "lucide-react";
import profilePic from "./profile.jpeg";
import interviewImg from "./InterviewIQ.jpg";
import exp1 from "./expense-tracker.png";
import exp2 from "./image.png";
import exp3 from "./image1.png";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const revealRefs = useRef([]);

  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  // Scroll Reveal Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Top Scroll Progress Bar
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      setScrollProgress(windowHeight > 0 ? (totalScroll / windowHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const experiences = [
    {
      title: "Software Development Engineer Intern",
      org: "National Informatics Centre (NIC)",
      desc: "Architected full-stack web applications using the MERN stack (MongoDB, Express, React, Node.js). Designed responsive React interfaces, engineered secure REST APIs, and optimized database schemas for public administrative portals.",
      date: "Jan 2025 – Jun 2025",
    },
    {
      title: "Frontend Developer Intern",
      org: "AICTE OIB-SIP",
      desc: "Developed responsive web interfaces using React.js, HTML, CSS. Built reusable components and ensured cross-browser compatibility.",
      date: "May 2024 – Jul 2024",
    },
  ];

  const skills = [
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Python",
    "Java",
    "DSA",
    "Git",
    "SQL",
  ];

  const projects = [
    {
      title: "InterviewIQ.AI",
      featured: true,
      desc: "AI-powered mock interview platform that conducts role-specific technical interviews, evaluates answers in real time, and generates actionable feedback reports.",
      tags: ["React", "Node.js", "AI / LLM", "Full-Stack"],
      img: interviewImg,
      live: "https://ai-interview-client-gx0c.onrender.com/",
      code: "https://github.com/bhavna-dabral/AI-interview",
    },
    {
      title: "Forever",
      desc: "Full-stack MERN e-commerce platform supporting complete customer shopping journeys and admin inventory/order management workflows.",
      tags: ["MongoDB", "Express", "React", "Node.js"],
      img: exp2,
      live: "https://forever-frontend-neon-seven.vercel.app/",
      code: "https://github.com/bhavna-dabral/forever-full-stack",
    },
    {
      title: "Budget Tracker",
      desc: "Personal finance manager to track income and expenses with an interactive dashboard, visual analytics charts, and smart categorization.",
      tags: ["React", "Charts", "JavaScript", "CSS3"],
      img: exp1,
      live: "https://finance-tracker1-tau.vercel.app/",
      code: "https://github.com/bhavna-dabral/Expence-tracker",
    },
    {
      title: "Personal Voice Assistant",
      desc: "Python-based desktop voice assistant automating daily tasks including launching apps, live web search, and media playback.",
      tags: ["Python", "Speech Recognition", "Automation"],
      code: "https://github.com/bhavna-dabral/Ai-Assistant",
    },
    {
      title: "Myntra Clone",
      desc: "Responsive e-commerce storefront inspired by Myntra built with semantic HTML, modern CSS, and interactive JavaScript filtering.",
      tags: ["HTML5", "CSS3", "JavaScript"],
      img: exp3,
      live: "https://myntra-clone-omega-six.vercel.app/",
      code: "https://github.com/bhavna-dabral/Myntra-Clone",
    },
  ];

  const certificates = [
    "Web Development Internship — AICTE OIB-SIP",
    "Data Analytics Virtual Experience — Tata GenAI",
    "SQL (Intermediate) — HackerRank",
  ];

  return (
    <div className="bg-blobs">
      {/* Scroll Progress Indicator */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* ===== NAVBAR ===== */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <Terminal size={22} className="accent-icon" />
          <span>Bhavna<span className="dot">.</span></span>
        </a>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#certificates" onClick={closeMenu}>Certificates</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <button
          className="menu-btn"
          aria-label="Toggle Menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* ===== HOME ===== */}
      <section id="home" className="home">
        <div className="home-left">
          <div className="badge-pill">
            <Sparkles size={15} />
            <span>Open to Software Engineering Opportunities</span>
          </div>
          <h1>
            Hello, I'm <span>Bhavna</span>
          </h1>
          <p className="typing">
            Full-Stack Developer | MERN Stack | Java &amp; Python
          </p>
          <p className="hero-sub">
            Building scalable web applications, intelligent AI tools, and clean user experiences.
          </p>
          <div className="hero-buttons">
            <a
              href="https://github.com/bhavna-dabral/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <GitBranch size={18} /> GitHub
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn outline"
            >
              <Share2 size={18} /> LinkedIn
            </a>
            <a
              href="https://leetcode.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn outline"
            >
              <Code2 size={18} /> LeetCode
            </a>
          </div>
        </div>

        <div className="home-right">
          <div className="profile-ring">
            <img src={profilePic} alt="Bhavna" />
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="section">
        <h2 className="section-title">
          <User size={26} className="accent-icon" /> About Me
        </h2>
        <div ref={addToRefs} className="glass-card about-card reveal-up">
          <p className="about-text">
            I am <strong>Bhavna</strong>, a dedicated Full-Stack Developer with hands-on experience in the{" "}
            <strong>MERN stack</strong>. I have strong programming knowledge in{" "}
            <strong>Java and Python</strong> and am passionate about building modern,
            scalable, and user-friendly web applications. I thrive in collaborative
            environments, enjoy problem-solving, and continuously improve my skills to
            deliver high-quality, impactful solutions.
          </p>
        </div>
      </section>

      {/* ===== EDUCATION ===== */}
      <section id="education" className="section">
        <h2 className="section-title">
          <GraduationCap size={28} className="accent-icon" /> Education
        </h2>
        <div className="timeline">
          <div className="timeline-item left reveal-up" ref={addToRefs}>
            <span className="timeline-date">2023 – 2026</span>
            <h3>MCA (Computer Science)</h3>
            <p>NIT Raipur, Chhattisgarh</p>
          </div>
          <div className="timeline-item right reveal-up" ref={addToRefs}>
            <span className="timeline-date">2018 – 2021</span>
            <h3>BSc Computer Science</h3>
            <p>CCS University, Meerut, India</p>
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE ===== */}
      <section id="experience" className="section">
        <h2 className="section-title">
          <Briefcase size={26} className="accent-icon" /> Experience
        </h2>
        <div className="timeline">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className={`timeline-item ${i % 2 === 0 ? "left" : "right"} reveal-up`}
              ref={addToRefs}
            >
              <span className="timeline-date">{exp.date}</span>
              <h3>
                {exp.title} — <span className="org-name">{exp.org}</span>
              </h3>
              <p>{exp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section id="skills" className="section">
        <h2 className="section-title">
          <Code2 size={28} className="accent-icon" /> Technical Skills
        </h2>
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="skill-card reveal-up"
              style={{ transitionDelay: `${i * 40}ms` }}
              ref={addToRefs}
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" className="section">
        <h2 className="section-title">
          <FolderGit2 size={28} className="accent-icon" /> Featured Projects
        </h2>
        <div className="projects-grid">
          {projects.map((proj, i) => (
            <div
              key={i}
              className={`project-card reveal-up ${proj.featured ? "featured-project" : ""}`}
              ref={addToRefs}
            >
              {proj.featured && (
                <span className="featured-badge">
                  <Sparkles size={13} /> Featured AI Project
                </span>
              )}

              {proj.img ? (
                <div className="project-img-wrap">
                  <img src={proj.img} alt={proj.title} />
                </div>
              ) : (
                <div className="project-placeholder">
                  <Sparkles size={34} />
                  <span>{proj.title}</span>
                </div>
              )}

              <div className="project-body">
                <h3>{proj.title}</h3>
                <p>{proj.desc}</p>

                {proj.tags && (
                  <div className="project-tags">
                    {proj.tags.map((tag, idx) => (
                      <span key={idx} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-links">
                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                  <a
                    href={proj.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn outline"
                  >
                    <GitBranch size={16} /> Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CERTIFICATES ===== */}
      <section id="certificates" className="section">
        <h2 className="section-title">
          <Award size={28} className="accent-icon" /> Certifications
        </h2>
        <div className="cert-list">
          {certificates.map((cert, i) => (
            <div key={i} className="cert-item reveal-up" ref={addToRefs}>
              <Award size={20} className="accent-icon shrink-0" />
              <span>{cert}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="section">
        <h2 className="section-title">
          <Send size={26} className="accent-icon" /> Get In Touch
        </h2>
        <div className="contact-grid">
          <a href="mailto:bhavnadabral00@gmail.com" className="contact-card">
            <Mail size={22} className="accent-icon" />
            <span>bhavnadabral00@gmail.com</span>
          </a>
          <a href="tel:+919548207683" className="contact-card">
            <Smartphone size={22} className="accent-icon" />
            <span>9548207683</span>
          </a>
          <div className="contact-card">
            <MapPin size={22} className="accent-icon" />
            <span>India</span>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Bhavna Dabral • Built with React</p>
      </footer>
    </div>
  );
}