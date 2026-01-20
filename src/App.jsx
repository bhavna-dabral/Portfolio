import React, { useEffect, useRef, useState } from "react";
import profilePic from "./profile.png";
import exp1 from "./expense-tracker.png";
import exp2 from "./image.png";
import exp3 from "./image1.png";
import "./index.css";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const revealRefs = useRef([]);

  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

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
      { threshold: 0.2 }
    );

    revealRefs.current.forEach((el) => el && observer.observe(el));
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const experiences = [
    {
      title: "Frontend Developer Intern",
      org: "AICTE OIB-SIP",
      desc: "Developed responsive web interfaces using React.js, HTML, CSS. Built reusable components and ensured cross-browser compatibility.",
      date: "May 2024 – July 2024",
    },
  ];

  const skills = [
    "HTML5", "CSS3", "JavaScript", "React", "Node.js", "Express.js", "MongoDB", "Python", "Java", "DSA", "Git", "SQL",
  ];

  const projects = [
    {
      title: "Expense Tracker",
      desc: "Track income and expenses with interactive dashboard, charts, and categories.",
      img: exp1,
      live: "#",
      code: "https://github.com/bhavna-dabral/Expence-tracker",
    },
    {
      title: "Forever",
      desc: "Full-stack MERN e-commerce platform supporting both user and admin workflows.",
      img: exp2,
      live: "https://forever-frontend-lyart.vercel.app/",
      code: "https://github.com/bhavna-dabral/forever-full-stack",
    },
    {
      title: "Personal Voice Assistant",
      desc: "Python-based voice assistant performing tasks like opening apps, web search, playing music.",

      
      code: "https://github.com/bhavna-dabral/Ai-Assistant",
    },
    {
      title: "Myntra Clone",
      desc: "Responsive clone of Myntra e-commerce website using HTML, CSS, JS with interactive UI.",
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
      {/* ===== NAVBAR ===== */}
      <nav className="navbar">
        <h2 className="logo">Bhavna</h2>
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
        <div className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>☰</div>
      </nav>

      {/* ===== HOME ===== */}
      <section id="home" className="home">
        <div className="home-left">
          <h1>Hello, I'm <span>Bhavna</span></h1>
          <p className="typing">Full-Stack Developer | MERN Stack | Java & Python</p>
          <div className="hero-buttons">
            <a href="https://github.com/bhavna-dabral/" target="_blank" rel="noopener noreferrer" className="btn">GitHub</a>
            <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="btn">LinkedIn</a>
            <a href="https://leetcode.com/" target="_blank" rel="noopener noreferrer" className="btn">LeetCode</a>
          </div>
        </div>
        <div className="home-right">
          <img src={profilePic} alt="Bhavna" />
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p ref={addToRefs} className="about-text">
          I am Bhavna, a dedicated Full-Stack Developer with hands-on experience in the MERN stack.
          I have strong programming knowledge in Java and Python and am passionate about building modern,
          scalable, and user-friendly web applications. I thrive in collaborative environments, enjoy problem-solving,
          and continuously improve my skills to deliver high-quality, impactful solutions.
        </p>
      </section>

      {/* ===== EDUCATION ===== */}
      <section id="education" className="section">
        <h2>Education</h2>
        <div className="timeline">
          <div className="timeline-item left" ref={addToRefs}>
            <h3>MCA (Computer Science)</h3>
            <p>NIT Raipur, Chhattisgarh</p>
            <span>2023 – 2026</span>
          </div>
          <div className="timeline-item right" ref={addToRefs}>
            <h3>BSc Computer Science</h3>
            <p>CCS University, Meerut, India</p>
            <span>2018 – 2021</span>
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE ===== */}
      <section id="experience" className="section">
        <h2>Experience</h2>
        <div className="timeline">
          {experiences.map((exp, i) => (
            <div key={i} className={`timeline-item ${i % 2 === 0 ? "left" : "right"}`} ref={addToRefs}>
              <h3>{exp.title} — {exp.org}</h3>
              <span>{exp.date}</span>
              <p>{exp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section id="skills" className="section">
        <h2>Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <div key={i} className="skill-card" ref={addToRefs}>{skill}</div>
          ))}
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="projects-grid">
          {projects.map((proj, i) => (
            <div key={i} className="project-card" ref={addToRefs}>
              {proj.img && <img src={proj.img} alt={proj.title} />}
              <h3>{proj.title}</h3>
              <p>{proj.desc}</p>
              <div className="project-links">
                {proj.live && <a href={proj.live} target="_blank" rel="noopener noreferrer" className="btn">Live</a>}
                <a href={proj.code} target="_blank" rel="noopener noreferrer" className="btn outline">Code</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CERTIFICATES ===== */}
      <section id="certificates" className="section">
        <h2>Certificates</h2>
        <div className="cert-list">
          {certificates.map((cert, i) => (
            <div key={i} className="cert-item" ref={addToRefs}>{cert}</div>
          ))}
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <div className="contact-grid">
          <div className="contact-card">📧 bhavnadabral00@gmail.com</div>
          <div className="contact-card">📞 +91 95482 07683</div>
          <div className="contact-card">📍 India</div>
        </div>
      </section>
    </div>
  );
}
