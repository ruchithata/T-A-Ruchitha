import { useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2,
  Database, Braces, GitBranch, Layers3, GraduationCap, MapPin,
  Terminal, Sparkles, ExternalLink, Cpu, Globe2, Users, Heart,
  ChevronRight
} from "lucide-react";
import "./App.css";

const projects = [
  {
    title: "FundScope",
    type: "FULL-STACK · PUBLIC FINANCE ANALYTICS",
    description: "A public-finance analytics platform built around RBI State Finances data. It turns large budget datasets into useful views through spending analysis, state comparisons, filters, anomaly insights, exports and data-quality checks.",
    tags: ["Python", "FastAPI", "React", "Vite", "Pandas", "REST APIs"],
    href: "https://github.com/ruchithata/FundScope",
    ownership: "Individual project",
    featured: true
  },
  {
    title: "Limit Order Booking",
    type: "PYTHON · SYSTEMS & DATA STRUCTURES",
    description: "A deterministic in-memory limit order book and matching core implementing a continuous double auction, strict price-time priority, FIFO queues, fixed-point arithmetic and efficient order cancellation.",
    tags: ["Python", "Heaps", "Deque", "Algorithms", "Pytest", "Ruff"],
    href: "https://github.com/ruchithata/limit-order-booking",
    ownership: "Individual project",
    featured: true
  },
  {
    title: "GitAudit",
    type: "DEVELOPER TOOLING",
    description: "A web application that makes public GitHub repositories instantly understandable, auditable and interactive through multi-perspective summaries, architecture diagrams and a contextual AI assistant.",
    tags: ["Git", "GitHub", "Software Tooling"],
    href: "https://github.com/ruchithata/gitaduit",
    ownership: "Project",
    featured: false
  },
  {
    title: "Social Media Platform",
    type: "WEB DEVELOPMENT · MERN",
    description: "A social-media application developed to practise the fundamentals of the MERN stack and full-stack web application development.",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "JavaScript"],
    href: "https://github.com/ruchithata/social-feed-platform",
    ownership: "Individual / coursework project",
    featured: false
  },
  {
    title: "NGO Project",
    type: "TEAM PROJECT",
    description: "A collaborative project developed with a team in an NGO context. The project description and exact technologies can be added once the public-facing scope is confirmed.",
    tags: ["Team Collaboration", "Project Development"],
    href: "https://github.com/ruchithata/NGO",
    ownership: "Team project",
    featured: false
  },
  {
    title: "LearnLens AI",
    type: "AI · TEAM PROJECT",
    description: "A team-built AI project maintained in an organisation's account. The portfolio describes it as collaborative work and does not imply that the repository is personally owned.",
    tags: ["Artificial Intelligence", "Team Collaboration"],
    href: "https://github.com/kalviumcommunity/SW2627-Data-Product-Development-Learning-Behaviour-Analysis",
    ownership: "Team project · Organisation repository",
    featured: false
  },
  {
    title: "Strapi – Internationalization",
    type: "OPEN-SOURCE CONTRIBUTION",
    description: "Exploring a Strapi issue involving synchronization of non-localized attributes across locales, including document-service behaviour and regression coverage for draft and published content.",
    tags: ["TypeScript", "Node.js", "Yarn", "Jest", "Git", "Testing"],
    href: "https://github.com/strapi/strapi/issues/28225",
    ownership: "Open-source contribution work",
    featured: false
  }
];

const skillGroups = [
  { title: "Programming", icon: Braces, items: ["Python", "JavaScript", "TypeScript"] },
  { title: "Frontend", icon: Globe2, items: ["React", "HTML5", "CSS3", "Vite", "Responsive UI"] },
  { title: "Backend & APIs", icon: Terminal, items: ["FastAPI", "Node.js fundamentals", "Express.js fundamentals", "REST APIs"] },
  { title: "Databases & Data", icon: Database, items: ["MongoDB fundamentals", "Pandas", "Excel", "Data Cleaning", "Data Analysis"] },
  { title: "Engineering", icon: Cpu, items: ["Data Structures", "Algorithms", "Heaps", "Queues / Deques", "Price-Time Priority"] },
  { title: "Tools & Quality", icon: GitBranch, items: ["Git", "GitHub", "Pytest", "Ruff", "Yarn", "Debugging", "Regression Testing"] },
  { title: "AI & Product", icon: Sparkles, items: ["Google Gemini", "AI-assisted solutions", "Product thinking", "Digital Governance"] },
  { title: "Ways of Working", icon: Users, items: ["Team Collaboration", "Open-source Workflow", "Pull Requests", "Code Reviews"] }
];

const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Journey", "#journey"]];

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header">
    <a className="brand" href="#home"><span>&lt;</span>ruchitha<span className="brand-dot">.</span><span>/&gt;</span></a>
    <nav className={open ? "nav nav-open" : "nav"}>
      {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's connect <ArrowUpRight size={15}/></a>
    </nav>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
  </header>;
}

function SectionTitle({ eyebrow, title, accent, note }) {
  return <div className="section-title">
    <div className="eyebrow">{eyebrow}</div>
    <h2>{title} <span className="gradient">{accent}</span></h2>
    {note && <p>{note}</p>}
  </div>;
}

function Hero() {
  return <section className="hero section-wrap" id="home">
    <div className="hero-copy">
      <div className="availability"><i/> BCA HONS · SOFTWARE PRODUCT ENGINEERING</div>
      <p className="eyebrow">HELLO, I'M</p>
      <h1>Ruchitha<span className="gradient">.</span></h1>
      <h2>Building software with<br/><span className="gradient">curiosity and purpose.</span></h2>
      <p className="hero-intro">I'm a BCA Honours student specialising in Software Product Engineering. I enjoy turning ideas into practical applications, understanding how systems work, and learning through hands-on projects.</p>
      <div className="hero-actions">
        <a className="button primary" href="#projects">Explore projects <ArrowUpRight size={17}/></a>
        <a className="button secondary" href="#contact">Get in touch</a>
      </div>
      <div className="socials">
        <a href="https://github.com/ruchithata" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
        <a href="https://www.linkedin.com/in/ruchitha-t-a-043258322/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
        <a href="mailto:ruchitha.ta83@gmail.com" aria-label="Email"><Mail/></a>
      </div>
    </div>
    <div className="hero-art" aria-label="Decorative code illustration">
      <div className="orb orb-one"/><div className="orb orb-two"/>
      <div className="code-card">
        <div className="code-top"><div className="window-dots"><i/><i/><i/></div><span>about_me.py</span></div>
        <div className="code-lines">
          <p><b>class</b> Developer:</p>
          <p className="indent">degree = <em>"BCA Honours"</em></p>
          <p className="indent">specialisation = <em>"Software Product Engineering"</em></p>
          <p className="indent">interests = [</p>
          <p className="indent2"><strong>"Software Development",</strong></p>
          <p className="indent2"><strong>"Data & Analytics",</strong></p>
          <p className="indent2"><strong>"AI & Open Source"</strong></p>
          <p className="indent">]</p><br/>
          <p><b>def</b> keep_building():</p>
          <p className="indent"><b>return</b> <em>"Learn. Build. Improve."</em></p>
          <br/><p className="comment"># Always a work in progress ✦</p>
        </div>
      </div>
      <div className="float-note note-a"><Code2 size={16}/> Learn by building</div>
      <div className="float-note note-b"><Layers3 size={16}/> Product mindset</div>
    </div>
    <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <ArrowDown size={14}/></a>
  </section>;
}

function About() {
  return <section className="section-wrap section" id="about">
    <SectionTitle eyebrow="01 / ABOUT" title="A little about" accent="me."/>
    <div className="about-layout">
      <div className="about-text">
        <h3>Curious learner.<br/><span className="gradient">Hands-on developer.</span></h3>
        <p>I'm pursuing a <b>BCA Honours in Software Product Engineering</b> at RV University, Bengaluru (expected graduation 2028). I'm interested in the complete process of building software — from understanding a problem and designing a solution to implementing, testing and improving it.</p>
        <p>My project experience includes Python-based systems development, a public-finance analytics platform, MERN-stack fundamentals, AI-focused team projects and collaborative work. I also enjoy exploring open-source codebases and learning how established software projects are maintained.</p>
        <p>Outside technology, I enjoy cricket, athletics and staying active through sports and exercise.</p>
      </div>
      <div className="info-stack">
        <div className="info-card"><GraduationCap/><div><small>DEGREE</small><b>BCA Honours</b><span>Software Product Engineering · Class of 2028</span></div></div>
        <div className="info-card"><MapPin/><div><small>UNIVERSITY / LOCATION</small><b>RV University</b><span>Bengaluru, India</span></div></div>
        <div className="info-card"><Code2/><div><small>AREAS OF INTEREST</small><b>Software & Product Development</b><span>Backend · Full Stack · Data · AI</span></div></div>
        <div className="info-card"><Heart/><div><small>OUTSIDE THE SCREEN</small><b>Cricket & Athletics</b><span>Sports and exercise</span></div></div>
      </div>
    </div>
  </section>;
}

function Skills() {
  return <section className="section skills-section" id="skills">
    <div className="section-wrap">
      <SectionTitle eyebrow="02 / TECHNICAL SKILLS" title="My tools &" accent="toolkit." note="A practical overview of technologies and concepts I've used or studied across my projects. Skill depth varies by technology."/>
      <div className="skills-grid">
        {skillGroups.map(group => { const Icon = group.icon; return <article className="skill-card" key={group.title}>
          <div className="skill-icon"><Icon size={21}/></div><h3>{group.title}</h3>
          <div className="tag-list">{group.items.map(item => <span key={item}>{item}</span>)}</div>
        </article>; })}
      </div>
      <p className="skills-footnote">Note: MERN technologies and some framework/tool entries represent foundational or project-level experience, not a claim of professional mastery.</p>
    </div>
  </section>;
}

function Projects() {
  return <section className="section-wrap section" id="projects">
    <SectionTitle eyebrow="03 / SELECTED WORK" title="Projects &" accent="collaborations." note="A mix of individual builds, coursework, team projects and open-source exploration. Team and organisation-owned work is labelled clearly."/>
    <div className="projects-grid">
      {projects.map((p, i) => <article className={p.featured ? "project-card featured" : "project-card"} key={p.title}>
        <div className="project-meta"><span>{String(i+1).padStart(2,"0")}</span><span>{p.type}</span></div>
        <h3>{p.title}</h3><p className="project-desc">{p.description}</p>
        <div className="tag-list project-tags">{p.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <div className="project-bottom"><span className="ownership">{p.ownership}</span>
          {p.href ? <a href={p.href} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}><Github size={17}/><ArrowUpRight size={15}/></a> : <span className="link-pending">Link to be added</span>}
        </div>
      </article>)}
    </div>
  </section>;
}

function Journey() {
  const entries = [
    ["CURRENT", "BCA Honours – Software Product Engineering", "Pursuing undergraduate study at RV University, Bengaluru (graduating 2028), building foundations in programming, software engineering and product development."],
    ["INDIVIDUAL PROJECTS", "Building practical software", "Developing FundScope and a Python limit-order matching engine, with a focus on data processing, backend logic, data structures and testing."],
    ["TEAM PROJECTS", "Collaborative product development", "Working on team projects including an NGO project and LearnLens AI, with LearnLens AI maintained in an organisation's account."],
    ["OPEN SOURCE", "Exploring the Strapi codebase", "Working through an internationalization-related issue, understanding existing code, and investigating regression tests and document-service behaviour."]
  ];
  return <section className="section-wrap section journey" id="journey">
    <SectionTitle eyebrow="04 / MY JOURNEY" title="Learning through" accent="building."/>
    <div className="timeline">{entries.map(([label,title,desc]) => <div className="timeline-item" key={title}>
      <i/><div><small>{label}</small><h3>{title}</h3><p>{desc}</p></div>
    </div>)}</div>
  </section>;
}

function Contact() {
  return <section className="section-wrap section contact" id="contact">
    <div className="contact-panel">
      <div className="eyebrow">05 / CONTACT</div>
      <h2>Let's connect &<br/><span className="gradient">create something useful.</span></h2>
      <p>I'm interested in learning opportunities, meaningful projects, collaboration and connecting with fellow builders.</p>
      <a className="button primary" href="mailto:ruchitha.ta83@gmail.com">Contact me <Mail size={17}/></a>
      <div className="contact-links">
        <a href="https://github.com/ruchithata" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={13}/></a>
        <a href="https://www.linkedin.com/in/ruchitha-t-a-043258322/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={13}/></a>
        <a href="mailto:ruchitha.ta83@gmail.com"><Mail size={17}/> Email <ExternalLink size={13}/></a>
      </div>
    </div>
  </section>;
}

function Footer() {
  return <footer className="footer section-wrap"><a className="brand" href="#home"><span>&lt;</span>ruchitha<span className="brand-dot">.</span><span>/&gt;</span></a><span>Designed & built by Ruchitha</span><a href="#home">Back to top ↑</a></footer>;
}

export default function App() {
  return <><Header/><main><Hero/><About/><Skills/><Projects/><Journey/><Contact/></main><Footer/></>;
}