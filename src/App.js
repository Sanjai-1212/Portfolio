import React, { useState, useEffect } from 'react';
import './App.css'; // Import your styles

function App() {
  // State for mobile menu toggle
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // State for 'back to top' button visibility
  const [isBackToTopVisible, setIsBackToTopVisible] = useState(false);
  const [email, setEmail] = useState('sanjaisanjai7951@gmail.com');

  // This hook runs once when the component mounts
  // It's used to set up all event listeners and third-party libraries
  useEffect(() => {
    // --- Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          document.querySelectorAll('.nav__link').forEach(link => {
            link.classList.remove('active');
          });
          
          const activeLink = document.querySelector(`.nav__link[href*="#${id}"]`);
          if (activeLink) {
            activeLink.classList.add('active');
          }
        }
      });
    }, { rootMargin: '-30% 0px -70% 0px' });
    sections.forEach(section => navObserver.observe(section));

    // --- Back to Top Button Visibility ---
    const handleScroll = () => {
      setIsBackToTopVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);

    // --- Initialize Typed.js ---
    let typed = null;
    // We access 'Typed' from the global window object
    if (window.Typed && document.getElementById('hero-typed')) {
      typed = new window.Typed('#hero-typed', {
        strings: [
          "Hi, I'm Sanjai G<span class='accent'>.</span>",
          "I'm a Software Development Engineer<span class='accent'>.</span>"
        ],
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2500,
        loop: true,
        smartBackspace: true,
        contentType: 'html',
        cursorChar: '_',
      });
    }

    // --- Cleanup Function ---
    // This runs when the component unmounts to prevent memory leaks
    return () => {
      // Cleanup IntersectionObserver
      navObserver.disconnect();
      
      // Cleanup scroll listener
      window.removeEventListener('scroll', handleScroll);
      
      // Cleanup Typed.js
      if (typed) {
        typed.destroy();
      }
    };

  }, []); // Empty dependency array means this runs only once on mount

  // Helper function to close the mobile menu
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="header">
        <nav className="nav container">
          <a href="#home" className="nav__logo">Portfolio</a>
          
          {/* Mobile menu state is controlled by React */}
          <div className={isMenuOpen ? "nav__menu show-menu" : "nav__menu"}>
            <ul className="nav__list">
              {/* Add onClick to links to close menu on navigation */}
              <li><a href="#home" className="nav__link active" onClick={closeMenu}>Home</a></li>
              <li><a href="#education" className="nav__link" onClick={closeMenu}>Education</a></li>
              <li><a href="#experience" className="nav__link" onClick={closeMenu}>Experience</a></li>
              <li><a href="#skills" className="nav__link" onClick={closeMenu}>Skills</a></li>
              <li><a href="#projects" className="nav__link" onClick={closeMenu}>Projects</a></li>
              <li><a href="#contact" className="nav__link" onClick={closeMenu}>Contact</a></li>
            </ul>
            {/* Mobile menu close button */}
            <div className="nav__close" onClick={() => setIsMenuOpen(false)}>
              <i className="fas fa-times"></i>
            </div>
          </div>
          
          {/* Mobile menu toggle button */}
          <button 
            className="nav__toggle" 
            aria-label="Toggle navigation" 
            onClick={() => setIsMenuOpen(true)}
          >
            <i className="fas fa-bars"></i>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero__grid container">
            <div className="hero__content">
              {/* Target for typing animation */}
              <h1><span id="hero-typed"></span></h1>
              <p className="subtitle">Innovative AI & Data Science student with a proven track record of designing and deploying full-stack applications. Passionate about creating data-centric solutions and leveraging machine learning to solve complex problems.</p>
              <div className="hero__buttons">
                {/* IMPORTANT: Place "SanX resumE.pdf" in the /public folder of your React project.
                  The 'href' is now an absolute path from the public folder.
                */}
                <a href="/SanX resumE.pdf" target="_blank" rel="noopener noreferrer" className="btn">
                  <i className="fas fa-file-pdf"></i> View Resume
                </a>
                <a href="#contact" className="btn btn-secondary"><i className="fas fa-paper-plane"></i> Contact Me</a>
              </div>
            </div>
            <div className="hero__image-container">
              <img src="/my img.jpeg" alt="G. Sanjai" className="hero__image" />
            </div>
          </div>
        </section>

        <section className="education section" id="education">
          <div className="container">
            <h2 className="section-title">My Education</h2>
            <div className="timeline">
              <div className="timeline-item left">
                <div className="timeline-content">
                  {/* UPDATE: Content from resume */}
                  <h3>B.Tech, Artificial Intelligence & Data Science</h3>
                  <h4>Chettinad College of Engineering and Technology, Karur</h4>
                  <p><strong>2023 - 2027</strong><br />CGPA: 7.5 | Relevant Coursework: Data Structures & Algorithms, Machine Learning, Deep Learning, DBMS.</p>
                </div>
              </div>
              {/* ENHANCE: Added back High School for a more complete timeline */}
              <div className="timeline-item right">
                <div className="timeline-content">
                  <h3>Higher Secondary Education</h3>
                  <h4>RN matric highersecondary school, Chinnadharapuram, Karur</h4>
                  <p><strong>Completed:</strong> March 2023<br />Excelled in Physics, Chemistry, and Mathematics.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NEW SECTION: Professional Experience */}
        <section className="experience section" id="experience">
          <div className="container">
            <h2 className="section-title">Professional Experience</h2>
            <div className="experience-item">
              <i className="fas fa-briefcase experience-item__icon"></i>
              <div>
                <h3>Full Stack Developer (Project-Based Internship)</h3>
                <h4>IBM SkillsBuild Program | Jul 2024 - Aug 2024</h4>
                <ul>
                  <li>Orchestrated the development of a full-stack web application using the MERN stack, focusing on scalability and user experience.</li>
                  <li>Designed and implemented a secure RESTful API with Node.js and Express, facilitating robust data transactions and user authentication.</li>
                  <li>Constructed a modular and responsive user interface with React, improving component reusability and cross-device compatibility.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="container">
            <h2 className="section-title">Core Competencies</h2>
            <div className="skills__layout">
              {/* UPDATE: Skill categories now use "skill-pill" spans */}
              <div className="skill-category">
                <h3>Languages</h3>
                <div className="skill-list">
                  <span className="skill-pill">Python</span>
                  <span className="skill-pill">C / C++</span>
                  <span className="skill-pill">Java</span>
                  <span className="skill-pill">JavaScript</span>
                  <span className="skill-pill">SQL</span>
                  <span className="skill-pill">PHP</span>
                </div>
              </div>
              <div className="skill-category">
                <h3>Web Technologies</h3>
                <div className="skill-list">
                  <span className="skill-pill">React</span>
                  <span className="skill-pill">Node.js</span>
                  <span className="skill-pill">Express.js</span>
                  <span className="skill-pill">HTML</span>
                  <span className="skill-pill">CSS</span>
                </div>
              </div>
              <div className="skill-category">
                <h3>Databases & Tools</h3>
                <div className="skill-list">
                  <span className="skill-pill">MongoDB</span>
                  <span className="skill-pill">MySQL</span>
                  <span className="skill-pill">Git & GitHub</span>
                  <span className="skill-pill">Docker</span>
                  <span className="skill-pill">VS Code</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="container">
            <h2 className="section-title">Featured Projects</h2>
            <div className="projects__grid">
              {/* UPDATE: Project 1 from resume */}
              <div className="project-card">
                <div className="project-card__header">
                  <i className="fas fa-robot project-card__icon"></i>
                  <h3 className="project-card__title">Intelligent Customer Churn Prediction</h3>
                </div>
                <p className="project-card__description">Developed a predictive model for customer churn with 92% accuracy by implementing advanced feature engineering and a finely-tuned machine learning pipeline.</p>
                <div className="project-card__stack">
                  <span className="stack-item">Python</span>
                  <span className="stack-item">Scikit-learn</span>
                  <span className="stack-item">Pandas</span>
                </div>
                <div className="project-card__links">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i> View Source</a>
                </div>
              </div>
              {/* UPDATE: Project 2 from resume */}
              <div className="project-card">
                <div className="project-card__header">
                  <i className="fas fa-shopping-cart project-card__icon"></i>
                  <h3 className="project-card__title">E-commerce Recommendation Engine</h3>
                </div>
                <p className="project-card__description">Built and deployed a collaborative filtering recommendation system that personalizes product suggestions, designed to boost user engagement.</p>
                <div className="project-card__stack">
                  <span className="stack-item">SQL</span>
                  <span className="stack-item">Python</span>
                  <span className="stack-item">Collaborative Filtering</span>
                </div>
                <div className="project-card__links">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i> View Source</a>
                </div>
              </div>
              {/* UPDATE: Removed old Project 3 */}
            </div>
          </div>
        </section>

        <section className="achievements section" id="achievements">
          <div className="container">
            <h2 className="section-title">Achievements</h2>
            {/* UPDATE: Achievements from resume */}
            <div className="achievements__grid">
              <div className="card">
                <i className="fas fa-trophy card__icon"></i>
                <div>
                  <h3>Winner, University Hackathon 2024</h3>
                  <p>Placed 1st out of 50+ teams.</p>
                </div>
              </div>
              <div className="card">
                <i className="fas fa-certificate card__icon"></i>
                <div>
                  <h3>Google Certified Associate Cloud Engineer</h3>
                  <p>Validate until 2026.</p>
                </div>
              </div>
              <div className="card">
                <i className="fas fa-medal card__icon"></i>
                <div>
                  <h3>Deep Learning Specialization</h3>
                  <p>Coursera (5-Course Specialization).</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* UPDATE: Removed Extracurriculars section */}

        <section className="contact section" id="contact">
          <div className="container">
            <h2 className="section-title">Get In Touch</h2>
            <p>I'm currently looking for internship opportunities and am open to new projects. Feel free to reach out via email or connect with me on social media.</p>
            <div className="contact__buttons">
              {/* UPDATE: Email from resume, fixed typo */}
              <a href={`mailto:${email}`} className="btn"><i className="fas fa-envelope"></i> Email Me</a>
              <a href="#contact-form" className="btn btn-secondary"><i className="fas fa-address-card"></i> Contact Form</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer__socials">
            {/* UPDATE: Changed placeholder links to generic homepages */}
            <a href="https://github.com" aria-label="GitHub" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i></a>
            <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in"></i></a>
            <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
          </div>
          <p className="footer__copyright">
            <i className="fas fa-copyright"></i> Snxjai All Rights Reserved.
          </p>
        </div>
      </footer>
      
      {/* 'Back to top' button visibility is controlled by React state */}
      <a 
        href="#home" 
        className={isBackToTopVisible ? "back-to-top visible" : "back-to-top"} 
        aria-label="Back to top"
      >
        <i className="fas fa-arrow-up"></i>
      </a>
    </>
  );
}

export default App;
