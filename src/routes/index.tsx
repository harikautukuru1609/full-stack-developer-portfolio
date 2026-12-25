import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";

import portrait from "@/assets/harika-portrait.png.asset.json";
import resume from "@/assets/resume.pdf.asset.json";

const TITLE = "Utukuru Harika — Software Developer Portfolio";
const DESCRIPTION =
  "Portfolio of Utukuru Harika, B.Tech AI & Data Science student building web apps with React, Node.js, Python and Flask. See live projects, skills and experience.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "harikautukuru@gmail.com";
const GITHUB = "https://github.com/harikautukuru1609";
const LINKEDIN = "https://www.linkedin.com/in/utukuru-harika-908084355";

const NAV = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

const FEATURED = [
  {
    name: "Smart Study Planner",
    summary:
      "A full-stack planner where students create an account, sign in and log their study sessions from a personal dashboard.",
    stack: ["React", "Node.js", "Express", "Authentication"],
    live: "https://smart-study-planner-16.onrender.com/login",
    code: "https://github.com/harikautukuru1609/Smart-Study-Planner",
  },
  {
    name: "E-Commerce Storefront",
    summary:
      "An online shop with a product catalogue, product detail pages and a shopping cart that keeps its state across pages.",
    stack: ["React", "React Router", "Context API", "Vite"],
    live: "https://e-commerce-storefront-2qn2.onrender.com",
    code: "https://github.com/harikautukuru1609/E-Commerce-Storefront",
  },
  {
    name: "Task Management System",
    summary:
      "A task service for creating, updating and tracking work items, with tasks stored in a database behind a REST API.",
    stack: ["Node.js", "Express", "MongoDB", "Mongoose"],
    live: "https://task-management-system-9oda.onrender.com",
    code: "https://github.com/harikautukuru1609/Task-Management-System",
  },
  {
    name: "Income & Expense Tracker",
    summary:
      "A lightweight money tracker to record income and expenses and see the running balance at a glance.",
    stack: ["JavaScript", "HTML", "CSS"],
    live: "https://income-expense-tracker-9iuf.onrender.com",
    code: "https://github.com/harikautukuru1609/Income-Expense-Tracker",
  },
];

const MORE_PROJECTS = [
  {
    name: "Encrypted Cloud Storage",
    summary:
      "Web application concept for secure file storage with encryption, user authentication and file management.",
    stack: "Python · Flask",
  },
  {
    name: "Cloud NLP Application",
    summary:
      "Flask-based text sentiment analysis application using Natural Language Processing and VADER.",
    stack: "Flask · NLP · VADER",
  },
  {
    name: "Employee Management System",
    summary:
      "React interface for managing employee records and basic management actions.",
    stack: "React",
  },
  {
    name: "Smart Home Heater Safety System",
    summary:
      "Temperature-monitoring concept that triggers a buzzer alert when water reaches 45°C.",
    stack: "IoT",
  },
];

const SKILLS = [
  { group: "Programming", items: ["Python", "Java"] },
  { group: "Web Development", items: ["HTML", "CSS", "JavaScript", "React", "Flask"] },
  { group: "Database", items: ["MySQL"] },
  {
    group: "Technical Areas",
    items: ["Machine Learning", "Data Science", "Natural Language Processing", "Cloud Computing"],
  },
  { group: "Tools", items: ["Visual Studio Code", "Google Colab", "Git", "GitHub"] },
];

const INTERNSHIPS = [
  { company: "Thirnax", role: "Web Development" },
  { company: "InternPe", role: "Python Programming" },
  { company: "Virtualwork Labs", role: "Data Analytics" },
  { company: "InternSpark", role: "Machine Learning" },
  { company: "CodeAlpha", role: "Internet of Things (IoT)" },
  { company: "CodeSoft", role: "Python Programming" },
  { company: "TechnoHacks", role: "Data Science" },
];

const CERTIFICATIONS = [
  { issuer: "NPTEL", name: "Internet of Things (IoT) — 75%, Silver" },
  { issuer: "Coursera", name: "Finding, Sorting, and Filtering Data in Microsoft Excel" },
  { issuer: "Coursera", name: "Build a Free Website with WordPress" },
  { issuer: "Microsoft", name: "Business Analytics with Excel" },
];

const STATS = [
  { value: "4", label: "Live projects" },
  { value: "7", label: "Internships" },
  { value: "8.20", label: "CGPA" },
];

function SectionHeading({ index, title, lead }: { index: string; title: string; lead?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">{index}</p>
      <h2 className="mt-3 font-display text-4xl leading-tight text-foreground sm:text-5xl">
        {title}
      </h2>
      {lead ? <p className="mt-4 text-base leading-relaxed text-muted-foreground">{lead}</p> : null}
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#top" className="font-display text-2xl leading-none text-foreground">
            Harika<span className="text-brand">.</span>
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-8 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={resume.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Download className="size-4" aria-hidden="true" />
            Resume
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:pb-28 lg:pt-20">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
              <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
              Open to entry-level Software Developer roles
            </p>
            <h1 className="mt-6 font-display text-6xl leading-[0.95] text-foreground sm:text-7xl lg:text-8xl">
              Utukuru <span className="italic text-brand">Harika</span>
            </h1>
            <p className="mt-5 font-mono text-sm uppercase tracking-[0.18em] text-muted-foreground">
              Aspiring Software Developer
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              B.Tech Artificial Intelligence and Data Science student with a foundation in Python,
              Java, MySQL, machine learning and web development. I build reliable, practical
              software — and I'm looking for a team to learn from and contribute to.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                View my projects
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <Mail className="size-4" aria-hidden="true" />
                Get in touch
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <Github className="size-4" aria-hidden="true" />
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <Linkedin className="size-4" aria-hidden="true" />
              </a>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-8">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dd className="font-display text-4xl text-foreground">{stat.value}</dd>
                  <dt className="mt-1 text-sm text-muted-foreground">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div
              className="absolute -right-3 -top-3 h-full w-full rounded-[2rem] border border-brand/40 sm:-right-5 sm:-top-5"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2rem] bg-secondary shadow-elegant">
              <img
                src={portrait.url}
                alt="Portrait of Utukuru Harika in a navy blazer"
                width={1059}
                height={1486}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-5 left-5 flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground shadow-elegant">
              <MapPin className="size-4 shrink-0 text-brand" aria-hidden="true" />
              Nellore, Andhra Pradesh
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-border bg-card">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <SectionHeading
              index="01 — Projects"
              title="Things I've built and shipped"
              lead="Four projects that are live right now. Open the demo to try each one, or read the code on GitHub. Demos may take a moment to wake up on first visit."
            />
            <div className="grid gap-6 md:grid-cols-2">
              {FEATURED.map((project, i) => (
                <article
                  key={project.name}
                  className="group flex flex-col rounded-3xl border border-border bg-background p-7 transition-all hover:-translate-y-1 hover:border-brand/50 hover:shadow-elegant sm:p-9"
                >
                  <p className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-display text-3xl leading-tight text-foreground">
                    {project.name}
                  </h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-brand-soft px-3 py-1 font-mono text-xs text-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Live demo of ${project.name}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Live demo
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Source code of ${project.name}`}
                      className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-brand hover:text-brand"
                    >
                      <Github className="size-4" aria-hidden="true" />
                      Source code
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <h3 className="mt-20 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              More academic &amp; personal work
            </h3>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {MORE_PROJECTS.map((project) => (
                <li
                  key={project.name}
                  className="grid gap-2 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_auto] md:items-baseline md:gap-8"
                >
                  <p className="font-display text-2xl text-foreground">{project.name}</p>
                  <p className="leading-relaxed text-muted-foreground">{project.summary}</p>
                  <p className="font-mono text-xs text-brand">{project.stack}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <SectionHeading index="02 — Skills" title="What I work with" />
            <dl className="divide-y divide-border border-y border-border">
              {SKILLS.map((skill) => (
                <div
                  key={skill.group}
                  className="grid gap-4 py-6 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8"
                >
                  <dt className="font-display text-2xl text-foreground">{skill.group}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-card px-4 py-1.5 text-sm text-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="border-t border-border bg-card">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <SectionHeading
              index="03 — Experience"
              title="Internship experience"
              lead="Seven internships across web development, Python, data and machine learning."
            />
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {INTERNSHIPS.map((job, i) => (
                <li
                  key={job.company}
                  className="rounded-2xl border border-border bg-background p-6"
                >
                  <p className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-3 font-display text-2xl text-foreground">{job.company}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{job.role} Intern</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Education & certifications */}
        <section id="education" className="border-t border-border">
          <div className="mx-auto grid max-w-6xl gap-16 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
            <div>
              <SectionHeading index="04 — Education" title="Education" />
              <div className="rounded-3xl bg-primary p-8 text-primary-foreground shadow-elegant sm:p-10">
                <GraduationCap className="size-8" aria-hidden="true" />
                <p className="mt-6 font-display text-3xl leading-tight">
                  B.Tech, Artificial Intelligence and Data Science
                </p>
                <p className="mt-3 text-primary-foreground/75">Prathyusha Engineering College</p>
                <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-primary-foreground/20 pt-6">
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-widest text-primary-foreground/60">
                      Graduating
                    </dt>
                    <dd className="mt-1 font-display text-3xl">2028</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-widest text-primary-foreground/60">
                      CGPA
                    </dt>
                    <dd className="mt-1 font-display text-3xl">8.20</dd>
                  </div>
                </dl>
              </div>
            </div>
            <div>
              <SectionHeading index="05 — Certifications" title="Certifications" />
              <ul className="divide-y divide-border border-y border-border">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.name} className="grid gap-1 py-5 sm:grid-cols-[7rem_minmax(0,1fr)]">
                    <p className="font-mono text-xs uppercase tracking-widest text-brand sm:pt-1">
                      {cert.issuer}
                    </p>
                    <p className="text-foreground">{cert.name}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-primary text-primary-foreground">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground/60">
              06 — Contact
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
              Let's build something <span className="italic">reliable</span> together.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/75">
              I'm looking for an entry-level Software Developer opportunity. If you think I'd be a
              good fit for your team, I'd love to hear from you.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-10 inline-flex max-w-full items-center gap-3 break-all border-b border-primary-foreground/40 pb-2 font-display text-2xl transition-colors hover:border-primary-foreground sm:text-4xl"
            >
              {EMAIL}
              <ArrowUpRight className="size-6 shrink-0" aria-hidden="true" />
            </a>
            <div className="mt-12 flex flex-wrap gap-3">
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-5 py-2.5 text-sm transition-colors hover:bg-primary-foreground hover:text-primary"
              >
                <Linkedin className="size-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-5 py-2.5 text-sm transition-colors hover:bg-primary-foreground hover:text-primary"
              >
                <Github className="size-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={resume.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-5 py-2.5 text-sm transition-colors hover:bg-primary-foreground hover:text-primary"
              >
                <Download className="size-4" aria-hidden="true" />
                Download resume
              </a>
            </div>
          </div>
          <footer className="border-t border-primary-foreground/15">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-6 text-sm text-primary-foreground/60 sm:px-8">
              <p>© 2026 Utukuru Harika</p>
              <p>Nellore, Andhra Pradesh, India</p>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
