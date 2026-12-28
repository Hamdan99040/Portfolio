import Image from 'next/image';
import type { Metadata } from 'next';
import { profileName, profileTitle, profileDescription, profileLinks, socialImage, siteUrl } from './site-info';

export const metadata: Metadata = {
  title: profileTitle,
  description: profileDescription,
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: {
    title: profileTitle,
    description: profileDescription,
    url: siteUrl,
    siteName: 'Hamdan Yaseen — Software QA Portfolio',
    type: 'website',
    locale: 'en_US',
    images: [{ url: socialImage, width: 1024, height: 1024, alt: profileName }],
  },
  twitter: { card: 'summary', title: profileTitle, description: profileDescription, images: [socialImage] },
};

const profileGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': siteUrl + '#profile',
      url: siteUrl,
      name: profileTitle,
      description: profileDescription,
      mainEntity: { '@id': siteUrl + '#person' },
      isPartOf: { '@id': siteUrl + '#website' },
    },
    {
      '@type': 'WebSite',
      '@id': siteUrl + '#website',
      url: siteUrl,
      name: 'Hamdan Yaseen — Software QA Portfolio',
      publisher: { '@id': siteUrl + '#person' },
      inLanguage: 'en',
    },
    {
      '@type': 'Person',
      '@id': siteUrl + '#person',
      name: profileName,
      alternateName: 'Hamdan Yaseen',
      url: siteUrl,
      image: socialImage,
      jobTitle: 'Software Quality Assurance Engineer',
      description: profileDescription,
      sameAs: profileLinks,
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Okara' },
      knowsAbout: ['Software quality assurance', 'Web application testing', 'REST API testing', 'Test automation', 'Performance testing', 'Data validation', 'Playwright', 'Cypress', 'Postman', 'Grafana k6', 'SQL', 'React', 'Node.js'],
    },
  ],
};

const skills = [
  { title: 'Quality assurance', tags: ['Manual & regression testing','Playwright','Cypress','Postman','Grafana k6','Jira','Test design','REST & OpenAPI'] },
  { title: 'Software development', tags: ['React','Next.js','JavaScript','Node.js','Express','MongoDB','PostgreSQL','SQL','Git & GitHub'] },
  { title: 'Professional practice', tags: ['UI/UX validation','Defect reporting','API integration','Data validation','AI-assisted development','Technical documentation'] },
];

const projects = [
  { type: 'PROFESSIONAL SQA / DATA', title: 'Transparent California & Nevada', description: 'Professional Software Quality Assurance on public-sector salary and pension data platforms, including bulk uploads, search and record request workflows.', tools: ['Postman','Cypress','Playwright','k6','SQL'], details: 'Validated high-volume data, API responses, UI behavior and access controls. Documented issues and retested fixes. Performed load and performance testing with k6.', website: 'https://transparentcalifornia.com/', websiteLabel: 'Visit Transparent California', mark: '01', icon: '▤' },
  { type: 'PROFESSIONAL SQA / SAAS', title: 'PostChart', description: 'Professional Software Quality Assurance work on a social media scheduling and management SaaS platform.', tools: ['Software quality assurance','Web application testing'], details: 'PostChart supports bulk Facebook post scheduling, content management, overlap detection, analytics and team collaboration. My contribution to the project was software quality assurance.', website: 'https://www.postchart.com/', websiteLabel: 'Visit PostChart', mark: '02', icon: '▦' },
  { type: 'PROFESSIONAL SQA / WEB', title: 'HostelLink', description: 'Part-time software QA on a student accommodation platform, including authentication, bookings, data synchronization and connected API workflows.', tools: ['Postman','REST APIs','SQL','Regression testing'], details: 'Tested response schemas and web application flows, identified mismatches and validated fixes. Focused on consistent data and reliable user interactions.', website: 'https://www.hostellink.live/', websiteLabel: 'Visit HostelLink', mark: '03', icon: '⌘' },
  { type: 'FULL-STACK / CAPSTONE', title: 'OCEAN Personality Test', description: 'Bachelor’s capstone: a web application that collects questionnaire responses and presents Big Five personality results.', tools: ['React','Node.js','Express','REST APIs','MongoDB'], details: 'Main programming contributions included question and results sections, backend REST integration and scoring logic for reverse-coded questions. Tested data entry, scoring and presentation. Awarded A+ as a team project.', mark: '04', icon: '◉' },
];

const experience = [
  { role:'Software Quality Assurance Engineer', company:'DataZoro · Remote', date:'Nov 2024 – Present', desc:'Web, API, database and performance testing for public-data products; currently part-time.' },
  { role:'SQA Engineer', company:'HostelLink · Part-time', date:'May 2026 – Present', desc:'Manual and regression tests, authentication, booking workflows and API response validation.' },
  { role:'MERN Stack Developer', company:'Implies Solutions', date:'Sep 2024 – Sep 2025', desc:'Responsive web applications, REST APIs, JWT authentication and React/Node.js development.' },
];

export default function Home() {
  return (
    <main className="portfolio-v2" id="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileGraph).replace(/</g, '\\u003c') }} />
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="pv-header">
        <a className="pv-brand" href="#home" aria-label="Hamdan Yaseen home"><span>HY<span className="pv-accent">.</span></span><small>HAMDAN YASEEN</small></a>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#projects">Work</a><a href="#lab">QA Lab</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#education">Education</a><a href="#contact">Contact</a></nav>
        <a className="pv-header-cv" href="/hamdan-yaseen-cv.pdf" download>Download CV ↗</a>
      </header>
      <div id="content">
        <section className="pv-hero pv-wrap" aria-label="Introduction">
          <div>
            <p className="pv-eyebrow"><span className="pv-dot"/> AVAILABLE FOR GLOBAL OPPORTUNITIES</p>
            <h1>Hamdan Yaseen<br/><span className="pv-gradient">Software QA Engineer.</span></h1>
            <p className="pv-name">Muhammad Hamdan Yaseen · Full-stack developer</p>
            <p className="pv-lead">Software QA engineer and full-stack developer. I build reliable web applications and test them through real-world user journeys, API validation, and data checks.</p>
            <div className="pv-actions"><a href="#projects" className="pv-button">Explore my work <span aria-hidden="true">↗</span></a><a className="pv-button pv-secondary" href="mailto:hamdanyaseen99040@gmail.com?subject=Portfolio%20inquiry">Get in touch</a></div>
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
          <div className="pv-work-list" aria-label="Selected portfolio projects">
            {projects.map(p => (
              <details className="pv-work-item" key={p.title}>
                <summary className="pv-work-summary">
                  <span className="pv-work-index">{p.mark}</span>
                  <span className="pv-work-title">{p.title}</span>
                  <span className="pv-work-kind">{p.type}</span>
                  <span className="pv-work-arrow" aria-hidden="true">↗</span>
                  <span className="pv-work-preview" aria-hidden="true">
                    <span className="pv-preview-top"><span>HY / FIELD NOTES</span><span>{p.mark}</span></span>
                    <span className="pv-preview-art"><span>{p.icon}</span><span className="pv-preview-grid"/></span>
                    <span className="pv-preview-bottom"><strong>{p.type}</strong><span>PROJECT CONCEPT</span></span>
                  </span>
                </summary>
                <div className="pv-work-body">
                  <p>{p.description}</p><p>{p.details}</p>
                  <div className="pv-tags">{p.tools.map(t=><span key={t}>{t}</span>)}</div>
                  {p.website && <a className="pv-text-link" href={p.website} target="_blank" rel="noopener noreferrer">{p.websiteLabel} <span aria-hidden="true">↗</span></a>}
                </div>
              </details>
            ))}
          </div>
          <div className="pv-work-footer"><p className="pv-note">Select any project to read its case study and visit its live website where available. On desktop, hover for a preview.</p><a className="pv-button pv-secondary" href="https://github.com/Hamdan99040" target="_blank" rel="noopener noreferrer">More work on GitHub ↗</a></div>
        </section>
        <section id="lab" className="pv-section pv-wrap pv-lab">
          <p className="pv-eyebrow">02 / QA ENGINEERING LAB</p><h2>Quality, demonstrated.</h2>
          <p className="pv-section-lead">Practical testing examples that explain how I approach reliable software. These are illustrative scenarios, not client records or measured production results.</p>
          <div className="pv-lab-grid">
            <details className="pv-lab-item"><summary><span className="pv-lab-index">01 / UI</span><strong>UI automation</strong><span>Playwright · Cypress</span><span className="pv-lab-action">Explore test scenario ↗</span></summary><div className="pv-lab-content"><p><strong>Scenario:</strong> Valid sign-in opens the dashboard.</p><dl><dt>Given</dt><dd>A registered demo user</dd><dt>When</dt><dd>Valid credentials are submitted</dd><dt>Then</dt><dd>The dashboard is visible and the session is active</dd></dl><p>Also test invalid credentials, expired sessions and keyboard navigation.</p></div></details>
            <details className="pv-lab-item"><summary><span className="pv-lab-index">02 / API</span><strong>API validation</strong><span>Postman · REST · SQL</span><span className="pv-lab-action">Review response checks ↗</span></summary><div className="pv-lab-content"><p><strong>Scenario:</strong> A filtered records endpoint returns matching records.</p><dl><dt>Given</dt><dd>A dataset with known test records</dd><dt>When</dt><dd>A valid filter and pagination are requested</dd><dt>Then</dt><dd>Status, schema, values and returned record count match expectations</dd></dl><p>Include empty results, invalid parameters and unauthorized requests.</p></div></details>
            <details className="pv-lab-item"><summary><span className="pv-lab-index">03 / LOAD</span><strong>Performance testing</strong><span>Grafana k6</span><span className="pv-lab-action">See load-test approach ↗</span></summary><div className="pv-lab-content"><p><strong>Scenario:</strong> A public data endpoint handles rising traffic.</p><dl><dt>Given</dt><dd>An authorized test environment and baseline</dd><dt>When</dt><dd>Concurrent virtual users query a representative set of records</dd><dt>Then</dt><dd>Compare response duration percentiles, error rate and throughput to agreed targets</dd></dl><p>Use measured results before making performance claims.</p></div></details>
          </div>
        </section>
        <section id="experience" className="pv-section pv-wrap">
          <p className="pv-eyebrow">03 / EXPERIENCE</p><h2>Professional journey.</h2><div className="pv-timeline">{experience.map(e=><article key={e.company}><p className="pv-date">{e.date}</p><div><h3>{e.role}</h3><p className="pv-company">{e.company}</p><p>{e.desc}</p></div></article>)}</div>
        </section>
        <section id="skills" className="pv-section pv-wrap">
          <p className="pv-eyebrow">04 / TOOLKIT</p><h2>Skills grounded in real work.</h2><div className="pv-skill-grid">{skills.map(s=><article key={s.title} className="pv-card pv-card-body"><h3>{s.title}</h3><div className="pv-tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div>
        </section>
        <section id="education" className="pv-section pv-wrap">
          <p className="pv-eyebrow">05 / EDUCATION</p><h2>Academic foundation.</h2><div className="pv-card pv-education"><div><h3>BS Computer Science</h3><p className="pv-company">University of Okara · 2020 – August 2024</p><p>CGPA 3.16 / 4.00 · Final year capstone: OCEAN Personality Test (A+).</p></div><p className="pv-note">Academic documents can be shared privately on request.</p></div>
        </section>
        <section id="contact" className="pv-section pv-wrap pv-contact">
          <p className="pv-eyebrow">06 / LET’S CONNECT</p><h2>Let’s build reliable software.</h2><p className="pv-section-lead">Open to QA, software testing and development roles, project collaborations and technical inquiries. Contact me directly by email to discuss your requirements.</p><div className="pv-actions"><a className="pv-button" href="mailto:hamdanyaseen99040@gmail.com?subject=Project%20or%20professional%20inquiry">Email for projects &amp; inquiries ↗</a><a className="pv-button pv-secondary" href="https://www.linkedin.com/in/hamdan-yaseen-27b7b2258/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a className="pv-button pv-secondary" href="https://github.com/Hamdan99040" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
          <p className="pv-note">Direct email: <a className="pv-text-link" href="mailto:hamdanyaseen99040@gmail.com">hamdanyaseen99040@gmail.com</a></p>
          <a className="pv-text-link" href="/hamdan-yaseen-cv.pdf" download>Download my current QA CV (PDF) ↗</a>
        </section>
      </div>
      <footer className="pv-footer pv-wrap"><p>© {new Date().getFullYear()} Muhammad Hamdan Yaseen</p><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
