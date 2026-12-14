import { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Character from "./Character";

function App() {
  const roles = [
    "AI & Data Science Student",
    "Full-Stack Developer",
    "Creative Problem Solver"
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timer = setTimeout(() => {
      if (!deleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));

        if (displayText.length === currentRole.length) {
          setTimeout(() => setDeleting(true), 1000);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));

        if (displayText.length === 0) {
          setDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, deleting ? 50 : 100);

    return () => clearTimeout(timer);
  }, [displayText, deleting, roleIndex]);

  return (
    <div className="portfolio">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">DP<span></span></h2>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#internships">Internships</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a
          href={`${import.meta.env.BASE_URL}Devipriya_Resume.pdf`}
          download
          className="resume-btn"
        >
          Download Resume
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-left">
          <p className="intro">HELLO, I'M</p>

          <h1>Devipriya M S</h1>

          <h3 className="animated-role">
            {displayText}<span className="cursor">|</span>
          </h3>

          <p className="description">
            Aspiring Full-Stack Developer passionate about
            building intelligent applications.
          </p>

          <a href="#projects" className="project-btn">
            Explore My Projects →
          </a>
        </div>

        <div className="hero-center">
          <div className="character-stage">
            <Canvas camera={{ position: [0, 1, 5], fov: 35 }}>
              <ambientLight intensity={1.5} />

              <directionalLight
                position={[3, 5, 5]}
                intensity={2}
              />

              <Suspense fallback={null}>
                <Character />
              </Suspense>
            </Canvas>
          </div>
        </div>

        <div className="hero-right">
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="about-content">
          <p className="section-label">GET TO KNOW ME</p>

          <h2>A Little About Me</h2>

          <p>
            I'm Devipriya, an AI & Data Science student passionate
            about technology and building meaningful applications.
          </p>

          <p>
            I enjoy working with Java, Python, React and modern web
            technologies. I'm particularly interested in Full-Stack
            Development, Artificial Intelligence and solving
            real-world problems through technology.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section" id="skills">
        <div className="skills-container">
          <p className="section-label">WHAT I WORK WITH</p>
          <h2>My Skills</h2>

          <div className="skills-grid">

            <div className="skill-group">
              <h3>Programming</h3>
              <p>Java</p>
              <p>Python</p>
              <p>JavaScript</p>
            </div>

            <div className="skill-group">
              <h3>Frontend</h3>
              <p>HTML</p>
              <p>CSS</p>
              <p>React</p>
            </div>

            <div className="skill-group">
              <h3>Backend & Database</h3>
              <p>Node.js</p>
              <p>Express.js</p>
              <p>MySQL</p>
              <p>MongoDB</p>
            </div>

            <div className="skill-group">
              <h3>Tools & Technologies</h3>
              <p>Git & GitHub</p>
              <p>Flask</p>
              <p>OpenCV</p>
              <p>Machine Learning</p>
            </div>

          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <div className="projects-container">
          <p className="section-label">WHAT I'VE BUILT</p>
          <h2>My Projects</h2>

          <div className="projects-grid">

            <div className="project-card">
              <span className="project-number">01</span>
              <h3>MediBridge</h3>
              <p>
                An AI-powered application that explains medical reports
                and prescriptions in simple language, with multilingual
                support and audio assistance.
              </p>
              <span className="tech-stack">Python · FastAPI · OCR · LLM</span>

              <a
                href="https://github.com/DevipriyaSenthilKumar/Medibridge-Know-your-results"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub →
              </a>
            </div>

            <div className="project-card">
              <span className="project-number">02</span>
              <h3>Real-Time Chat Application</h3>
              <p>
                A real-time messaging application with authentication,
                image sharing and online/offline user status.
              </p>
              <span className="tech-stack">React · Node.js · Socket.io · JWT</span>

              <a
                href="https://github.com/DevipriyaSenthilKumar/Real-Time-Chat-App-With-Socket-io"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub →
              </a>
            </div>

            <div className="project-card">
              <span className="project-number">03</span>
              <h3>Face Recognition Attendance</h3>
              <p>
                An automated attendance system using face recognition,
                with attendance tracking and report generation.
              </p>
              <span className="tech-stack">Python · Flask · OpenCV · SQLite</span>

              <a
                href="https://github.com/DevipriyaSenthilKumar/Real-Time-Face-Recognition-And-Attendance-System"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub →
              </a>
            </div>

            <div className="project-card">
              <span className="project-number">04</span>
              <h3>Government Scheme Recommendation (ON PROCESS...)</h3>
              <p>
                A research project exploring hybrid RAG for government
                scheme discovery and eligibility verification.
              </p>
              <span className="tech-stack">Python · RAG · BM25 · Embeddings</span>
            </div>

          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience-section" id="internships">
        <div className="experience-container">
          <p className="section-label">MY JOURNEY</p>
          <h2>Experience & Achievements</h2>

          <h3 className="experience-heading">Internships</h3>

          <div className="internship-grid">

            <div className="internship-card">
              <span className="experience-tag">INTERNSHIP</span>
              <h4>DLK Technologies</h4>
              <p>
                Worked with Python and NumPy on data cleaning,
                transformation and exploratory data analysis
                using stock market datasets.
              </p>
              <span className="internship-domain">
                Python · NumPy · Data Analysis
              </span>
            </div>

            <div className="internship-card">
              <span className="experience-tag">INTERNSHIP</span>
              <h4>Metawyse Solutions</h4>
              <p>
                Developed and deployed a full-stack portfolio website,
                working on frontend UI, backend routing and
                application logic.
              </p>
              <span className="internship-domain">
                HTML · CSS · JavaScript · Full Stack
              </span>
            </div>

          </div>

          <h3 className="experience-heading achievement-heading">
            Achievement
          </h3>

          <div className="achievement-card">
            <span className="achievement-icon">🏆</span>

            <div>
              <span className="experience-tag">FIRST PLACE</span>
              <h4>Best Paper Award</h4>
              <p>Auxilium College, Vellore</p>
              <span className="internship-domain">
                18 September 2026
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <div className="contact-container">
          <p className="section-label">LET'S CONNECT</p>

          <p className="contact-description">
            I'm always interested in learning, collaborating
            and exploring new opportunities. Feel free to reach out!
          </p>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=msdevipriya06@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="contact-btn"
          >
            Get In Touch →
          </a>

          <div className="social-links">
            <a
              href="https://github.com/DevipriyaSenthilKumar"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/devipriya-senthil-kumar-1221672a4/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://www.hackerrank.com/profile/msdevipriya06"
              target="_blank"
              rel="noreferrer"
            >
              Hackerank ↗
            </a>
            <a
              href="https://leetcode.com/u/Devipriya_6/"
              target="_blank"
              rel="noreferrer"
            >
              Leetcode ↗
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Devipriya M S. Built with passion.</p>
      </footer>

    </div>
  );
}

export default App;