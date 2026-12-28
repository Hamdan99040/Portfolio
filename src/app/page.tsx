import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Muhammad Hamdan Yaseen | Software QA & Full-Stack Developer',
  description: 'Software quality assurance and full-stack web development portfolio. Practical experience in web, API, database and automation testing; React and Node.js.',
};

const skills = [
  { title: 'Quality assurance', tags: ['Manual & regression testing','Playwright','Cypress','Postman','Grafana k6','Jira','Test design','REST & OpenAPI'] },
  { title: 'Software development', tags: ['React','Next.js','JavaScript','Node.js','Express','MongoDB','PostgreSQL','SQL','Git & GitHub'] },
  { title: 'Professional practice', tags: ['UI/UX validation','Defect reporting','API integration','Data validation','AI-assisted development','Technical documentation'] },
];

const projects = [
  { type: 'QA / DATA', title: 'Transparent California & Nevada', description: 'Supported quality assurance for public salary and pension data platforms, including bulk uploads, search and record request workflows.', tools: ['Postman','Cypress','Playwright','k6','SQL'], details: 'Validated high-volume data, API responses, UI behavior and access controls. Documented issues and retested fixes. Performed load and performance testing with k6.', mark: '01', icon: '▤' },
  { type: 'FULL-STACK / CAPSTONE', title: 'OCEAN Personality Test', description: 'Bachelor’s capstone: a web application that collects questionnaire responses and presents Big Five personality results.', tools: ['React','Node.js','Express','REST APIs','MongoDB'], details: 'Main programming contributions included question and results sections, backend REST integration and scoring logic for reverse-coded questions. Tested data entry, scoring and presentation. Awarded A+ as a team project.', mark: '02', icon: '◉' },
  { type: 'QA / WEB', title: 'HostelLink', description: 'Part-time software QA on authentication, bookings, data synchronization and connected API workflows.', tools: ['Postman','REST APIs','SQL','Regression testing'], details: 'Tested response schemas and web application flows, identified mismatches and validated fixes. Focused on consistent data and reliable user interactions.', mark: '03', icon: '⌘' },
];

const experience = [
  { role:'Software Quality Assurance Engineer', company:'DataZoro · Remote', date:'Nov 2024 – Present', desc:'Web, API, database and performance testing for public-data products; currently part-time.' },
  { role:'SQA Engineer', company:'HostelLink · Part-time', date:'May 2026 – Present', desc:'Manual and regression tests, authentication, booking workflows and API response validation.' },
  { role:'MERN Stack Developer', company:'Implies Solutions', date:'Sep 2024 – Sep 2025', desc:'Responsive web applications, REST APIs, JWT authentication and React/Node.js development.' },
];

export default function Home() {
  return (
    <main className="portfolio-v2" id="home">
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="pv-header">
        <a className="pv-brand" href="#home" aria-label="Hamdan Yaseen home"><span>HY<span className="pv-accent">.</span></span><small>HAMDAN YASEEN</small></a>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#projects">Work</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#education">Education</a><a href="#contact">Contact</a></nav>
        <a className="pv-header-cv" href="/hamdan-yaseen-cv.pdf" download>Download CV ↗</a>
      </header>
      <div id="content">
        <section className="pv-hero pv-wrap" aria-label="Introduction">
          <div>
            <p className="pv-eyebrow"><span className="pv-dot"/> AVAILABLE FOR GLOBAL OPPORTUNITIES</p>
            <h1>Software that works.<br/><span className="pv-gradient">Quality you can trust.</span></h1>
            <p className="pv-name">Muhammad Hamdan Yaseen</p>
            <p className="pv-lead">Software QA engineer and full-stack developer. I build reliable web applications and test them through real-world user journeys, API validation, and data checks.</p>
            <div className="pv-actions"><a href="#projects" className="pv-button">Explore my work <span aria-hidden="true">↗</span></a><a className="pv-button pv-secondary" href="mailto:hamdanyaseen99040@gmail.com">Get in touch</a></div>
            <p className="pv-note">Okara, Punjab, Pakistan · Open to relocation and remote opportunities</p>
          </div>
          <div className="pv-portrait">
            <div className="pv-portrait-frame"><Image src="/avatar.jpg" alt="Muhammad Hamdan Yaseen" fill sizes="(max-width: 720px) 240px, 320px" preload className="pv-photo"/></div>
            <div className="pv-portrait-caption"><span>QA × DEVELOPMENT</span><small>BS Computer Science · 2024</small></div>
          </div>
        </section>
        <section className="pv-strip pv-wrap" id="about" aria-label="Profile at a glance">
          <div><strong>2 years</strong><span>Practical QA experience</span></div>
          <div><strong>BSCS</strong><span>University of Okara</span></div>
          <div><strong>3.16 / 4.00</strong><span>Graduation CGPA</span></div>
          <div><strong>Open to relocate</strong><span>International opportunities</span></div>
        </section>
        <section id="projects" className="pv-section pv-wrap">
          <p className="pv-eyebrow">01 / SELECTED WORK</p><h2>Work that demonstrates how I think.</h2><p className="pv-section-lead">Practical projects across software engineering, QA automation, APIs and data validation.</p>
          <div className="pv-projects">{projects.map(p => <article className="pv-card" key={p.title}><div className="pv-project-visual" aria-hidden="true"><span>{p.mark}</span><b>{p.icon}</b><i>CASE STUDY</i></div><div className="pv-card-body"><p className="pv-eyebrow">{p.type}</p><h3>{p.title}</h3><p>{p.description}</p><div className="pv-tags">{p.tools.map(t=><span key={t}>{t}</span>)}</div><details><summary>View case study</summary><p>{p.details}</p></details></div></article>)}</div>
        </section>
        <section id="experience" className="pv-section pv-wrap">
          <p className="pv-eyebrow">02 / EXPERIENCE</p><h2>Professional journey.</h2><div className="pv-timeline">{experience.map(e=><article key={e.company}><p className="pv-date">{e.date}</p><div><h3>{e.role}</h3><p className="pv-company">{e.company}</p><p>{e.desc}</p></div></article>)}</div>
        </section>
        <section id="skills" className="pv-section pv-wrap">
          <p className="pv-eyebrow">03 / TOOLKIT</p><h2>Skills grounded in real work.</h2><div className="pv-skill-grid">{skills.map(s=><article key={s.title} className="pv-card pv-card-body"><h3>{s.title}</h3><div className="pv-tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div>
        </section>
        <section id="education" className="pv-section pv-wrap">
          <p className="pv-eyebrow">04 / EDUCATION</p><h2>Academic foundation.</h2><div className="pv-card pv-education"><div><h3>BS Computer Science</h3><p className="pv-company">University of Okara · 2020 – August 2024</p><p>CGPA 3.16 / 4.00 · Final year capstone: OCEAN Personality Test (A+).</p></div><p className="pv-note">Academic documents can be shared privately on request.</p></div>
        </section>
        <section id="contact" className="pv-section pv-wrap pv-contact">
          <p className="pv-eyebrow">05 / LET’S CONNECT</p><h2>Let’s build reliable software.</h2><p className="pv-section-lead">Open to QA, software testing and development roles. I am happy to discuss my work, share relevant evidence, and explore what your team needs.</p><div className="pv-actions"><a className="pv-button" href="mailto:hamdanyaseen99040@gmail.com">Email me ↗</a><a className="pv-button pv-secondary" href="https://www.linkedin.com/in/hamdan-yaseen-27b7b2258/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a className="pv-button pv-secondary" href="https://github.com/Hamdan99040" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
          <a className="pv-text-link" href="/hamdan-yaseen-cv.pdf" download>Download my current QA CV (PDF) ↗</a>
        </section>
      </div>
      <footer className="pv-footer pv-wrap"><p>© {new Date().getFullYear()} Muhammad Hamdan Yaseen</p><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
