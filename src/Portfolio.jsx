import React from 'react';
import './Portfolio.css'; // Import the normal CSS
import myPhoto from './assets/me.png';


export default function Portfolio() {
  const name = 'Besufekad Mateos';
  const title = 'Flutter & Web Developer';
  const bio = `I build polished mobile and web applications using Flutter and modern web stacks. I focus on clean UI, reliable performance, and delivering features that help clients reach their users.`;

  const skills = [
    'Flutter',
    'React',
    'JavaScript / TypeScript',
    'HTML & CSS',
    'Firebase',
    'REST APIs',
    'Git & GitHub',
    'Responsive Design',
  ];

  const projects = [
    {
      title: 'Quiz App (Web)',
      description:
        'Multi-level quiz platform with categories, timers, and explanations. Built with Flutter Web / React and Firebase (sample).',
      link: '#',
    },
    {
      title: 'Lyrics Library',
      description:
        'Searchable music lyrics site with artist & song pages, dark mode, and responsive layout.',
      link: '#',
    },
    {
      title: 'E‑commerce UI Showcase',
      description: 'Product listing, cart UI, and checkout flow built as a polished frontend prototype.',
      link: '#',
    },
  ];

  return (
    <div className="portfolio">
      <header className="header">
        <div className="header-container">
          <div className="logo-section">
            <div className="logo">BM</div>
            <div>
              <h1 className="name">{name}</h1>
              <p className="title">{title}</p>
            </div>
          </div>
          <nav className="nav">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main className="main">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-text">
            <p className="hi">Hi, I’m</p>
            <h2 className="hero-name">{name}</h2>
            <p className="hero-title">{title}</p>
            <p className="bio">{bio}</p>

            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">See my work</a>
              <a href="/Besufekad_Mateos_CV.pdf" className="btn-secondary">Download CV</a>
            </div>
          </div>

   <div className="hero-image">
  <div className="image-frame">
    <img src={myPhoto} alt="Besufekad Mateos" className="profile-pic" />
  </div>
</div>


        </section>

        {/* Projects Section */}
        <section id="projects" className="projects">
          <h3>Selected Projects</h3>
          <p>A few projects that show my skills and approach to building apps.</p>

          <div className="projects-grid">
            {projects.map((p, i) => (
              <article key={i} className="project-card">
                <h4>{p.title}</h4>
                <p>{p.description}</p>
                <a href={p.link}>View project →</a>
              </article>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="skills">
          <h3>Skills</h3>
          <div className="skills-list">
            {skills.map((s) => (
              <span key={s} className="skill">{s}</span>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="about">
          <h3>About Me</h3>
          <p>I’m a developer who enjoys turning ideas into working products...</p>

          <div className="about-grid">
            <div>
              <h4>What I enjoy</h4>
              <ul>
                <li>Building fast, responsive user interfaces</li>
                <li>Connecting apps to APIs and Firebase</li>
                <li>Learning new tools and improving workflows</li>
              </ul>
            </div>

            <div>
              <h4>How I work</h4>
              <ul>
                <li>Clear communication and frequent updates</li>
                <li>Delivering well-tested, maintainable code</li>
                <li>Respecting deadlines and budgets</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact">
          <div class="contact-header">
  <h2>Contact</h2>
  <p>Interested in working together? Send me a message.</p>
</div>


          <form action="mailto:your-email@example.com" method="post" encType="text/plain" className="contact-form">
            <input type="text" name="Name" placeholder="Your name" required />
            <input type="email" name="Email" placeholder="you@example.com" required />
            <input type="text" name="Subject" placeholder="Subject" />
            <textarea name="Message" rows={5} placeholder="Tell me about your project" required />

            <div className="form-actions">
              <button type="submit" className="btn-primary">Send message</button>
              <a href="mailto:your-email@example.com" className="email-link">Or email me directly</a>
            </div>
          </form>
        </section>

        <footer className="footer">
          <p>Made by {name} — {title}</p>
          <p>© {new Date().getFullYear()} {name}. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
