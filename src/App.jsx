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
  const [isSubmitting, setIsSubmitting] = useState(false);
const [formStatus, setFormStatus] = useState("");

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
<a href="#home" className="logo">
  M S <span>DEVIPRIYA</span>
</a>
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

    <p className="intro">HELLO, I'M DEVIPRIYA</p>

    <h1>
      Building ideas
      <br />
      into <span className="hero-highlight">reality.</span>
    </h1>

    <h3 className="animated-role">
      {displayText}<span className="cursor">|</span>
    </h3>

    <p className="description">
      I'm an AI & Data Science student interested in
      building meaningful software, intelligent applications
      and practical solutions to real-world problems.
    </p>

    <div className="hero-buttons">

      <a href="#projects" className="project-btn">
        Explore My Work <span>↗</span>
      </a>

      <a
        href={`${import.meta.env.BASE_URL}Devipriya_Resume.pdf`}
        className="resume-outline-btn"
        target="_blank"
        rel="noopener noreferrer"
      >
        View Resume ↗
      </a>

    </div>

    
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

</section>

      {/* About Section */}
<section className="about-section" id="about">

  <div className="about-container">

    <div className="about-heading">
      <p className="section-label">01 / ABOUT ME</p>

      <h2>
        Curious mind.
        <br />
        <span className="editorial-text">Practical builder.</span>
      </h2>

      <p className="about-subtitle">
        Turning ideas into useful digital experiences.
      </p>
    </div>

    <div className="about-content">

      <p className="about-intro">
        I'm Devipriya M S, an AI & Data Science student
        who enjoys building applications and exploring
        how technology can solve everyday problems.
      </p>

      <p>
        My interests span Full-Stack Development and
        Artificial Intelligence. I enjoy working with
        Java, Python, React and backend technologies,
        while learning how different parts of an application
        come together to create a useful product.
      </p>

      <p>
        Through projects involving real-time communication,
        face recognition and AI-powered document understanding,
        I've been developing my skills by turning concepts
        into working applications.
      </p>

      <p>
        I'm continuously learning, experimenting with new
        technologies and looking for opportunities to grow
        as a software developer.
      </p>

      <div className="about-interests">
        <span>Full-Stack Development</span>
        <span>Artificial Intelligence</span>
        <span>Problem Solving</span>
      </div>

    </div>

  </div>

</section>

      {/* Skills Section */}
<section className="skills-section" id="skills">

  <div className="skills-container">

    <p className="section-label">03 / TECHNICAL EXPERTISE</p>

    <div className="skills-heading">
      <div>
        <h2>Technologies I <span className="editorial-text">work with.</span></h2>
        <p className="skills-intro">
          Languages, frameworks and tools I use to build applications
          and explore new ideas.
        </p>
      </div>

      <span className="skills-side-label">MY TOOLKIT / 2026</span>
    </div>

    <div className="skills-grid">

      <div className="skill-group">
        <span className="skill-number">01</span>
        <h3>Programming Languages</h3>
        <p className="skill-description">Writing logic and solving problems.</p>

        <div className="skill-tags">
          <span>Java</span>
          <span>Python</span>
          <span>JavaScript</span>
        </div>
      </div>

      <div className="skill-group">
        <span className="skill-number">02</span>
        <h3>Frontend Development</h3>
        <p className="skill-description">Building responsive user interfaces.</p>

        <div className="skill-tags">
          <span>HTML</span>
          <span>CSS</span>
          <span>React</span>
        </div>
      </div>

      <div className="skill-group">
        <span className="skill-number">03</span>
        <h3>Backend & Database</h3>
        <p className="skill-description">Application logic and data management.</p>

        <div className="skill-tags">
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MySQL</span>
          <span>MongoDB</span>
        </div>
      </div>

      <div className="skill-group">
        <span className="skill-number">04</span>
        <h3>AI & Machine Learning</h3>
        <p className="skill-description">Exploring intelligent applications.</p>

        <div className="skill-tags">
          <span>Machine Learning</span>
          <span>LLMs</span>
          <span>RAG</span>
          <span>Agentic AI</span>
        </div>
      </div>

      <div className="skill-group">
        <span className="skill-number">05</span>
        <h3>Tools & Frameworks</h3>
        <p className="skill-description">Tools used in development and projects.</p>

        <div className="skill-tags">
          <span>Git</span>
          <span>GitHub</span>
          <span>Flask</span>
          <span>OpenCV</span>
        </div>
      </div>

    </div>

  </div>

</section>
      {/* Projects Section */}
<section className="projects-section" id="projects">

  <div className="projects-container">

    <p className="section-label">SELECTED WORK</p>

    <h2 className="projects-title">
      Projects I've <span className="editorial-text">built.</span>
    </h2>

    <div className="project-list">

      <article className="project-item">
        <div className="project-info">
          <h3>MediBridge</h3>
          <p className="project-subtitle">
            AI-powered medical report understanding
          </p>
        </div>

        <div className="project-details">
          <p>
            An application that explains medical reports and
            prescriptions in English, Hindi and Tamil, with
            audio assistance.
          </p>

          <p className="project-technologies">
            Python · FastAPI · OCR · LLM · Tesseract
          </p>

          <a href="https://github.com/DevipriyaSenthilKumar/Medibridge-Know-your-results"
            target="_blank" rel="noopener noreferrer">
            View Repository ↗
          </a>
        </div>
      </article>


      <article className="project-item">
        <div className="project-info">
          <h3>Real-Time Chat Application</h3>
          <p className="project-subtitle">
            Real-time communication platform
          </p>
        </div>

        <div className="project-details">
          <p>
            A messaging application with user authentication,
            image sharing and online/offline status tracking.
          </p>

          <p className="project-technologies">
            React · Node.js · Socket.io · JWT
          </p>

          <a href="https://github.com/DevipriyaSenthilKumar/Real-Time-Chat-App-With-Socket-io"
            target="_blank" rel="noopener noreferrer">
            View Repository ↗
          </a>
        </div>
      </article>


      <article className="project-item">
        <div className="project-info">
          <h3>Face Recognition Attendance</h3>
          <p className="project-subtitle">
            Automated attendance management
          </p>
        </div>

        <div className="project-details">
          <p>
            An attendance system using face recognition,
            duplicate-entry prevention and automated reports.
          </p>

          <p className="project-technologies">
            Python · Flask · OpenCV · SQLite · MediaPipe
          </p>

          <a href="https://github.com/DevipriyaSenthilKumar/Real-Time-Face-Recognition-And-Attendance-System"
            target="_blank" rel="noopener noreferrer">
            View Repository ↗
          </a>
        </div>
      </article>


      <article className="project-item">
        <div className="project-info">
          <h3>Government Scheme Recommendation</h3>
          <p className="project-subtitle">
            Research project · In development
          </p>
        </div>

        <div className="project-details">
          <p>
            Exploring hybrid RAG for government scheme discovery
            and eligibility verification.
          </p>

          <p className="project-technologies">
            Python · RAG · BM25 · Embeddings · Cross-Encoder
          </p>
        </div>
      </article>

    </div>

  </div>

</section>

      {/* Experience Section */}
<section className="experience-section" id="internships">

  <div className="experience-container">

    <p className="section-label">EXPERIENCE & RECOGNITION</p>

    <h2 className="experience-title">
      Where I've <span className="editorial-text">grown.</span>
    </h2>

    <h3 className="experience-subheading">Internships</h3>

    <div className="experience-list">

      {/* DLK Technologies */}
      <article className="experience-item">

        <div className="experience-info">
          <h4>DLK Technologies</h4>
          <span>Python Development</span>
        </div>

        <div className="experience-details">
          <p>
            Worked with Python and NumPy on data cleaning,
            transformation and exploratory data analysis
            using stock market datasets.
          </p>

          <p className="experience-technologies">
            Python · NumPy · Data Analysis
          </p>
        </div>

      </article>

      {/* Metawyse Solutions */}
      <article className="experience-item">

        <div className="experience-info">
          <h4>Metawyse Solutions</h4>
          <span>Full-Stack Development</span>
        </div>

        <div className="experience-details">
          <p>
            Developed and deployed a full-stack portfolio
            website, working on frontend interfaces,
            backend routing and application logic.
          </p>

          <p className="experience-technologies">
            HTML · CSS · JavaScript · Full Stack
          </p>
        </div>

      </article>

    </div>

    {/* Achievement */}

    <div className="achievement-section">

      <p className="experience-subheading">Recognition</p>

      <div className="achievement-content">

        <div>
          <span className="achievement-date">
            18 SEPTEMBER 2026
          </span>

          <h3>Best Paper Award</h3>

          <p>
            Recognized for best paper presentation at
            Auxilium College, Vellore.
          </p>
        </div>

        <span className="achievement-symbol">🏆</span>

      </div>

    </div>

  </div>

</section>

      {/* Contact Section */}
{/* CONTACT SECTION */}
<section className="contact-section" id="contact">
  <div className="contact-container">

    <p className="section-label">LET'S CONNECT</p>

    <div className="contact-header">
      <h2>
        Let's talk about{" "}
        <span className="editorial-text">what's next.</span>
      </h2>

      <p>
        Have an opportunity, a project idea or just want to connect?
        Send me a message.
      </p>
    </div>

    <div className="contact-layout">

      {/* LEFT SIDE */}
      <div className="contact-info">

        <div className="contact-info-block">
          <span className="contact-label">EMAIL</span>

          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=msdevipriya06@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
>
  msdevipriya06@gmail.com ↗
</a>
        </div>

        <div className="contact-info-block">
          <span className="contact-label">SOCIAL PROFILES</span>

          <div className="contact-social-links">

            <a
              href="https://github.com/DevipriyaSenthilKumar"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/devipriya-senthil-kumar-1221672a4/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://www.hackerrank.com/profile/msdevipriya06"
              target="_blank"
              rel="noopener noreferrer"
            >
              HackerRank ↗
            </a>

            <a
              href="https://leetcode.com/u/Devipriya_6/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LeetCode ↗
            </a>

          </div>
        </div>

        <p className="contact-note">
          I'm always interested in new ideas, collaborations
          and opportunities.
        </p>

      </div>


      {/* RIGHT SIDE - CONTACT FORM */}
      <form
        className="contact-form"
        onSubmit={async (event) => {

          event.preventDefault();

          const form = event.currentTarget;

          // Validate form
          if (!form.checkValidity()) {
            form.reportValidity();
            return;
          }

          setIsSubmitting(true);
          setFormStatus("");

          const formData = new FormData(form);

          // Web3Forms Access Key
          formData.append(
            "access_key",
            "9ce103cf-cf52-4890-9840-0a353306ab94"
          );

          formData.append(
            "from_name",
            "Devipriya's Portfolio"
          );

          try {

            const response = await fetch(
              "https://api.web3forms.com/submit",
              {
                method: "POST",
                body: formData,
              }
            );

            const result = await response.json();

            console.log("Web3Forms Response:", result);

            if (response.ok && result.success === true) {

              setFormStatus(
                "Your message has been sent successfully!"
              );

              form.reset();

            } else {

              setFormStatus(
                result.message ||
                "Unable to send your message. Please try again."
              );

            }

          } catch (error) {

            console.error("Contact Form Error:", error);

            setFormStatus(
              "Something went wrong. Please try again."
            );

          } finally {

            setIsSubmitting(false);

          }

        }}
      >

        {/* NAME AND EMAIL */}
        <div className="form-row">

          <div className="form-group">

            <label htmlFor="name">Your name</label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
            />

          </div>

          <div className="form-group">

            <label htmlFor="email">Email address</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />

          </div>

        </div>


        {/* SUBJECT */}
        <div className="form-group">

          <label htmlFor="subject">Subject</label>

          <input
            type="text"
            id="subject"
            name="subject"
            placeholder="What is this regarding?"
            required
          />

        </div>


        {/* MESSAGE */}
        <div className="form-group">

          <label htmlFor="message">Your message</label>

          <textarea
            id="message"
            name="message"
            rows="4"
            placeholder="Write your message here..."
            required
          />

        </div>


        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="contact-submit"
          disabled={isSubmitting}
        >

          {isSubmitting
            ? "Sending..."
            : "Send Message ↗"}

        </button>


        {/* STATUS MESSAGE */}
        {formStatus && (

          <p
            className="form-status"
            role="status"
          >
            {formStatus}
          </p>

        )}

      </form>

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