import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PhotoRotator from "../components/PhotoRotator";
import SiteBackup from "../components/SiteBackup";
import swedishCvPdf from "../assets/portfolio/Oscar Hugosson CV - Swedish.pdf.pdf";
import englishCvPdf from "../assets/portfolio/Oscar Hugosson CV - English.pdf.pdf";
import englishCoverLetterPdf from "../assets/portfolio/Cover letter.pdf";
import swedishCoverLetterPdf from "../assets/portfolio/oscar pb (3).pdf";
import "../components/styles/portfolio.css";

const skills = ["React", "TypeScript", "HTML5", "CSS3", "SQL", "C#", "Agile", "JavaScript", "git","Node.js","Unity","Blender"];

const projects = [
  { name: "Warhammer Army Builder", description: "Create and visualise your army lists.", path: "/warhammer-army-builder" },
  { name: "Warhammer Toolkit", description: "Mathhammer odds calculator, unit-vs-unit battle odds and a 40k game tracker for score, CP and turns.", path: "/warhammer-toolkit" },
  { name: "Pokemon TCG Tool", description: "Track Pokémon health and energy during battles.", path: "/pokemon-tcg-tool" },
  { name: "Mini Paint Tracker", description: "Save paint recipes and photos for your miniatures.", path: "/paint-tracker" },
  { name: "Pixel Art Editor", description: "Draw pixel art on an 8×8, 16×16, or 32×32 canvas.", path: "/pixel-art" },
  { name: "Tactics Game", description: "Turn-based strategy — pick a faction and fight the PC or a friend.", path: "/tactics-game" },
  { name: "Game Portfolio", description: "A showcase of my games, artwork, and future downloads.", path: "/game-portfolio" },
  { name: "Kanban Board", description: "Drag-and-drop task board with To Do, In Progress, and Done columns.", path: "/todo-app" },
  { name: "Password Strength Checker", description: "Analyse a password's strength, entropy, and get improvement suggestions.", path: "/password-strength" },
  { name: "Rate Limiter Demo", description: "Fire requests at a live API and watch the rate limiter block you at 5 per 10s.", path: "/rate-limiter" },
  { name: "The Log", description: "A personal blog — project updates, education notes, and hobby dispatches.", path: "/blog" },
  //  { name: "Dice Balance Tester", description: "Test the balance of a physical die by entering the counts of each face.", path: "/dice-balance-tester" },
  { name: "Project tree", description: "Visualise your project structure and dependencies.", path: "/project-tree" },
  { name: "Family tree", description: "Visualise your family structure and relationships.", path: "/family-tree" },
  { name: "Function Reference", description: "A developer index of every project's components and functions.", path: "/function-reference" },
  { name: "Roleplaying Sheets", description: "Manage party characters, stats, inventory, attacks, and notes for tabletop sessions.", path: "/roleplaying-sheets" },
  { name: "DM Screen", description: "Pick a campaign, then run encounters with initiative, HP and conditions, and map your story as connected cards.", path: "/campaigns" },
  { name: "World Builder", description: "Build the world a campaign is set in, and share it between campaigns.", path: "/world-builder" },
  { name: "Mekfarmers", description: "A homebrew D&D system: build a mek from parts, and upgrade the farm whose harvests pay for it.", path: "/mekfarmers" },
  { name: "Dev Tools", description: "Browser tools: a JSON converter, Base64/URL encoding, a JWT decoder, a regex tester, timestamps, colours, text case and UUID/hash generators.", path: "/tools" },
];

export default function Portfolio() {
  const navigate = useNavigate();
  const [openDownloadMenu, setOpenDownloadMenu] = useState<"cv" | "coverLetter" | null>(null);

  return (
    <main className="portfolio">

     

      <header className="portfolio-hero">
        <div className="portfolio-hero-left">
          <p className="portfolio-eyebrow">// about me</p>
          <h1 className="portfolio-name">Oscar<br />Hugosson</h1>
          <p className="portfolio-role">Junior Developer </p>
          <p className="portfolio-role">I wanna be a great developer and learn new skills and develop my career </p>
          <p className="portfolio-role">This site showcases my projects and skills and who I am and my interests </p>
        </div>

        <div className="portfolio-hero-right">
          <PhotoRotator />
          <div className="portfolio-links">
            <a
              href="https://github.com/RACtherac"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <span className="link-arrow">→</span>
            </a>
          </div>
          <div className="portfolio-links">
            <a
              href="https://www.linkedin.com/in/oscar-hugosson-736267341/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Linkedin <span className="link-arrow">→</span>
            </a>
          </div>
          <div className="portfolio-links cv-download">
            <button
              type="button"
              className="portfolio-download-link"
              aria-expanded={openDownloadMenu === "cv"}
              aria-controls="cv-options"
              onClick={() => setOpenDownloadMenu((current) => current === "cv" ? null : "cv")}
            >
              Download CV <span className="link-arrow">↓</span>
            </button>
            {openDownloadMenu === "cv" && (
              <div id="cv-options" className="cv-options">
                <a href={swedishCvPdf} download="Oscar Hugosson CV - Swedish.pdf">
                  Swedish CV <span className="link-arrow">↓</span>
                </a>
                <a href={englishCvPdf} download="Oscar Hugosson CV - English.pdf">
                  English CV <span className="link-arrow">↓</span>
                </a>
              </div>
            )}
          </div>
          <div className="portfolio-links cv-download">
            <button
              type="button"
              className="portfolio-download-link"
              aria-expanded={openDownloadMenu === "coverLetter"}
              aria-controls="cover-letter-options"
              onClick={() => setOpenDownloadMenu((current) => current === "coverLetter" ? null : "coverLetter")}
            >
              Download Cover letter <span className="link-arrow">↓</span>
            </button>
            {openDownloadMenu === "coverLetter" && (
              <div id="cover-letter-options" className="cv-options">
                <a href={swedishCoverLetterPdf} download="Oscar Hugosson Cover Letter - Swedish.pdf">
                  Swedish Cover letter <span className="link-arrow">↓</span>
                </a>
                <a href={englishCoverLetterPdf} download="Oscar Hugosson Cover Letter - English.pdf">
                  English Cover letter <span className="link-arrow">↓</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="portfolio-content">
        <section className="portfolio-section">
          <p className="section-label">// background</p>
          <div className="background-list">
            <div className="background-item">
              <span className="background-date">2021 – 2024</span>
              <p>LBS Creative University — Game Graphics</p>
            </div>
            <div className="background-item">
              <span className="background-date">2024 – 2026</span>
              <p>Jensen — System Development, focus on security</p>
            </div>
            <div className="background-item">
              <span className="background-date">2025 – 2026</span>
              <p>6-month internship at Visma Enterprise AB</p>
              <span className="extra-label">right after internship</span>
              <p>3-month project based employment at Visma Enterprise AB</p>
            </div>
              <div className="background-item">
              <span className="background-date">2026 – Ongoing</span>
              <p>FutureGames — Game developer</p>
            </div>
          </div>
        </section>

        <section className="portfolio-section">
          <p className="section-label">// skills</p>
          <div className="skills-grid">
            {skills.map((s) => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </section>

        <section className="portfolio-section">
          <p className="section-label">// languages & other information</p>
          <div className="extras-list">
            <div className="extra-item">
              <span className="extra-label">Swedish</span>
              <span className="extra-value">Native — spoken & written</span>
            </div>
            <div className="extra-item">
              <span className="extra-label">English</span>
              <span className="extra-value">Fluent — spoken & written</span>
            </div>
            <div className="extra-item">
              <span className="extra-label">Driving licence</span>
              <span className="extra-value">Class B</span>
            </div>
          </div>
        </section>
      </div>

      <div className="portfolio-experience">
        <section className="portfolio-section experience-section">
          <p className="section-label">// work experience</p>
          <div className="experience-card">
            <div className="experience-header">
              <div>
                <h3 className="experience-company">Park & Camping</h3>
                <p className="experience-role">Caretaker</p>
              </div>
              <span className="experience-date">Multiple summers</span>
            </div>
            <ul className="experience-bullets">
              <li>Maintained and cared for a park and camping site across multiple summer seasons</li>
              <li>Developed strong teamwork skills working closely with colleagues in a hands-on environment as well as independently doing work</li>
              <li>Took leadership and responsibility for assigned tasks for new initiatives</li>
            </ul>
          </div>

          <div className="experience-card">
            <div className="experience-header">
              <div>
                <h3 className="experience-company">Visma Enterprise AB</h3>
                <p className="experience-role">Developer Intern</p>
              </div>
              <span className="experience-date">6 months</span>
            </div>
            <ul className="experience-bullets">
              <li>Rewrote legacy MVC sites to React, modernising the frontend across multiple internal sites and connecting new backend services</li>
              <li>Contributed to backend development, building and maintaining server-side functionality for the sites</li>
              <li>Got to attend multiple courses on AI-tool usage, and gained experience in implementing AI solutions</li>
            </ul>
          </div>

          <div className="experience-card">
            <div className="experience-header">
              <div>
                <h3 className="experience-company">Visma Enterprise AB</h3>
                <p className="experience-role">Project-based Developer</p>
              </div>
              <span className="experience-date">Project-based employment for 3 months</span>
            </div>
            <ul className="experience-bullets">
              <li>After my internship they contacted me about a project-based opportunity, 3 months of project-based work </li>
              
              <li>Helped start the creation of a new system through AI integration and AI tools</li>
              <li>Got to help new interns learn the ropes and contribute to ongoing projects</li>
            </ul>
          </div>
        </section>
      </div>

      <div className="portfolio-references">
        <section className="portfolio-section experience-section">
          <p className="section-label">// references</p>
          <div className="references-grid">
            <div className="reference-card">
              <h3 className="reference-name">Andreas Wijk</h3>
              <p className="reference-role">Former Manager — Växjö Arena Service, Evedal Camping & Badplats</p>
              <p>Contact info can be found in my resume.</p>
            </div>
            <div className="reference-card">
              <h3 className="reference-name">Daniel Andersson</h3>
              <p className="reference-role">Mentor — Visma Enterprise AB</p>
              <p>Contact info can be found in my resume.</p>
            </div>
          </div>
        </section>
      </div>

      <div className="portfolio-projects-section">
        <div className="portfolio-projects-header">
          <p className="section-label">// projects: small fun games and tools. All saves locally on your device you can export to json.</p>
          <SiteBackup />
        </div>
        <div className="portfolio-projects-grid">
          {projects.map((project, i) => (
            <article
              key={project.path}
              className="portfolio-project-card"
              style={{ animationDelay: `${0.3 + i * 0.07}s` }}
              onClick={() => navigate(project.path)}
            >
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <button className="open-btn">Open →</button>
            </article>
          ))}
        </div>
      </div>

    </main>
  );
}
