import React, { useState, useEffect } from "react";
import "./App.css";

// Franklin_Portfolio_React.jsx
// Converted to use local CSS (App.css) instead of Tailwind utilities.
// Default export a React component. Replace asset paths as needed.

export default function FranklinPortfolio() {
  const resumeUrl = "/assets/Franklin_Resume_Nov_2025.pdf"; // put your PDF in public/assets/

  const initialContact = {
    name: "Franklin Infantraj J",
    location: "Tiruchirapalli, TN, India",
    phone: "+91 63748 03543",
    email: "infantrajf91@gmail.com",
    linkedin: "https://www.linkedin.com/in/franklin-infant-raj-06082001-",
    github: "https://github.com/franklininfanrraj",
  };

  const initialSections = {
    objective:
      "M.Sc. Artificial Intelligence graduate with foundations in AI, machine learning, and data science. Seeking to contribute to innovative AI and data projects.",
    education: [
      {
        title: "M.Sc. Artificial Intelligence — Bharathidasan University",
        date: "July 2023 – May 2025",
        details: "Relevant coursework: Machine Learning, NLP, Algorithms, Big Data, Image Processing, R Programming. Percentage: 73",
      },
      {
        title: "B.Sc. Computer Science — Bishop Heber College",
        date: "July 2019 – May 2022",
        details: "Relevant coursework: Python, Java, PHP, SQL, Software Engineering. Percentage: 76",
      },
    ],
    experience: [
      {
        title: "Data Analyst & AI Intern — Novi Tech",
        date: "Feb 2025 – Mar 2025",
        bullets: [
          "Built data analysis pipelines and contributed to AI model development for business use-cases.",
        ],
      },
      {
        title: "Front-End Developer Trainee — VM Medicare",
        date: "Jan 2022 – Oct 2022",
        bullets: [
          "Implemented front-end features and learned production web workflows.",
        ],
      },
    ],
    projects: [
      {
        title: "Loan Eligibility Prediction System",
        desc: "Automated loan approval using XGBoost with explainability via SHAP. Stack: Python, XGBoost, Streamlit, SHAP.",
        repo: "",
      },
      {
        title: "AI Resume Agent",
        desc: "n8n agent that parses resumes and matches candidates to job descriptions using OpenAI and MySQL automation.",
        repo: "",
      },
      {
        title: "Smart Customer Intake and Service Management System",
        desc: "Realtime web system using Firebase Realtime Database to manage customer service data for a local shop.",
        repo: "",
      },
    ],
    certifications: [
      "Artificial Intelligence and Data Analysis (NoviTech)",
      "Python Data Science, AI and Development (IBM)",
      "Generative AI (Simplilearn)",
      "n8n No-Code Automation (Simplilearn)",
      "Database Management System (NPTEL)",
    ],
    skills: [
      "Python", "Machine Learning", "Data Science", "SQL/MySQL", "Firebase", "JavaScript", "HTML/CSS", "n8n Automation", "Canva", "Streamlit",
    ],
  };

  const [contact, setContact] = useState(initialContact);
  const [sections, setSections] = useState(initialSections);
  const [resumeExists, setResumeExists] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { from: "bot", text: "Hi — I can help update your profile. Try: 'name: Your Name' or 'objective: Short intro' or describe yourself and I'll make an objective." },
  ]);
  const [chatInput, setChatInput] = useState("");

  function postBotReply(userText) {
    // simple parsing: name: ..., objective: ...
    const lower = userText.toLowerCase();
    let reply = "Okay — I've updated your profile.";
    if (lower.includes("name:")) {
      const name = userText.split(/name:\s*/i)[1];
      if (name) setContact((c) => ({ ...c, name: name.trim() }));
      reply = `Got it — I'll use "${name ? name.trim() : ""}" as your name.`;
    } else if (lower.includes("objective:")) {
      const obj = userText.split(/objective:\s*/i)[1];
      if (obj) setSections((s) => ({ ...s, objective: obj.trim() }));
      reply = `Objective updated.`;
    } else {
      // generate a short objective from the user's message (naive)
      const generated = userText.trim();
      if (generated.length > 10) {
        setSections((s) => ({ ...s, objective: generated }));
        reply = `I wrote a short objective from your message.`;
      } else {
        reply = `Thanks — tell me more or use 'name:' / 'objective:' commands.`;
      }
    }
    setChatMessages((m) => [...m, { from: "bot", text: reply }]);
  }

  function handleSendChat(e) {
    e && e.preventDefault();
    if (!chatInput.trim()) return;
    const text = chatInput.trim();
    setChatMessages((m) => [...m, { from: "user", text }]);
    setChatInput("");
    // simulate bot thinking
    setTimeout(() => postBotReply(text), 700);
  }

  useEffect(() => {
    // check whether resume file exists in public/assets
    let mounted = true;
    fetch(resumeUrl, { method: "HEAD" })
      .then((res) => {
        if (!mounted) return;
        setResumeExists(res.ok);
      })
      .catch(() => {
        if (!mounted) return;
        setResumeExists(false);
      });
    return () => (mounted = false);
  }, []); // run once on mount

  return (
    <div className="portfolio">
      {/* Dark hero like Image 2 */}
      <section className="hero-dark">
        <div className="hero-inner">
          <div className="hero-left">
            <h1 className="hero-name">{contact.name}</h1>
            <p className="hero-intro">{sections.objective}</p>
            <a href="#contact" className="cta-green">Let's get started</a>

            <div className="worked-with">
              <span>Worked with</span>
              <div className="logos">
                <div className="logo">ClickUp</div>
                <div className="logo">Dropbox</div>
                <div className="logo muted">Paychex</div>
                <div className="logo muted">Elastic</div>
                <div className="logo muted">Stripe</div>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="avatar">
              <img
                src="/assets/image.jpg"
                alt={contact.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/assets/image.svg";
                }}
              />
            </div>
          </div>
        </div>
      </section>
      <header className="portfolio-header">
        <div className="header-left">
          <h1 className="name">{contact.name}</h1>
          <p className="meta">{contact.location} • <a href={`tel:${contact.phone}`}>{contact.phone}</a> • <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
          <div className="links-row">
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="link">LinkedIn</a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="link">GitHub</a>
            {resumeExists ? (
              <a href={resumeUrl} download className="download">Download Resume</a>
            ) : (
              <span className="download-missing">Resume not found — put <code>public/assets/Franklin_Resume_Nov_2025.pdf</code></span>
            )}
          </div>
        </div>

        <div className="header-actions">
          <a href="#contact" className="btn btn-primary">Hire / Contact</a>
          <a href="#projects" className="btn btn-ghost">See Projects</a>
        </div>
      </header>

      <main className="portfolio-main">
        <aside className="sidebar">
          <section className="card">
            <h2>About</h2>
            <p>{sections.objective}</p>
          </section>

          <section className="card">
            <h2>Skills</h2>
            <div className="skills">
              {sections.skills.map((s) => (
                <span key={s} className="skill-badge">{s}</span>
              ))}
            </div>
          </section>

          <section className="card">
            <h2>Certifications</h2>
            <ul className="cert-list">
              {sections.certifications.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </section>
        </aside>

        <section className="content">
          <div className="card">
            <h2>Experience</h2>
            <div className="experience-list">
              {sections.experience.map((e) => (
                <article key={e.title} className="experience-item">
                  <div className="exp-heading">
                    <div>
                      <h3>{e.title}</h3>
                      <p className="muted">{e.date}</p>
                    </div>
                  </div>
                  <ul>
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div id="projects" className="card">
            <div className="card-head">
              <h2>Projects</h2>
              <p className="muted small">Highlighting AI, automation & web work</p>
            </div>

            <div className="case-studies">
              {sections.projects.map((p, i) => {
                const isOdd = i % 2 === 1;
                const badge = p.category || (i % 2 === 0 ? 'Fintech' : 'EdTech');
                const ctaClass = i % 2 === 0 ? 'case-cta case-cta-orange' : 'case-cta case-cta-blue';
                return (
                  <div key={p.title} className={`case-item ${isOdd ? 'reverse' : ''}`}>
                    <div className="case-content">
                      <div className="case-badge">{badge}</div>
                      <h3 className="case-title">{p.title}</h3>
                      <p className="case-desc">{p.desc}</p>
                      <div className="case-actions">
                        <a className={ctaClass} href={p.repo || '#'} target="_blank" rel="noreferrer">View case study</a>
                      </div>
                    </div>

                    <div className="case-image">
                      {/* placeholder image — replace with project-specific images in public/assets and set p.image if desired */}
                      <img src={p.image || '/assets/case-placeholder.jpg'} alt={p.title} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card">
            <h2>Education</h2>
            <div className="education-list">
              {sections.education.map((ed) => (
                <div key={ed.title} className="edu-item">
                  <h3>{ed.title}</h3>
                  <p className="muted">{ed.date}</p>
                  <p>{ed.details}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="contact" className="card">
            <h2>Contact / Hire</h2>
            <p className="muted">Prefer email? <a href={`mailto:${contact.email}`}>{contact.email}</a></p>

            <form className="contact-form" action="https://formspree.io/f/your-form-id" method="POST">
              <input name="name" placeholder="Your name" required />
              <input name="email" placeholder="Your email" type="email" required />
              <input name="subject" placeholder="Subject" />
              <textarea name="message" placeholder="Message" required />
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>

            <div className="muted small mt-2">
              <p>Or connect on <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> / <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a>.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <p>Built by {contact.name} • © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
