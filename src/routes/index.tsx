import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Briefcase,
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
    live: "https://smart-study-planner-frontend-1.onrender.com",
    liveAlt: "https://smart-study-planner-frontend-pad1.onrender.com/#dashboard",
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

const CARD = "rounded-2xl border border-border bg-card/70";
const BTN_PRIMARY =
  "inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-primary to-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5";
const BTN_GHOST =
  "inline-flex items-center gap-2 rounded-xl border border-border bg-card/70 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-brand hover:text-brand";
const BTN_ICON =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-card/70 text-foreground transition-colors hover:border-brand hover:text-brand";

function SectionHeading({ index, title, lead }: { index: string; title: string; lead?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="inline-flex rounded-full bg-brand-soft px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-brand">
        {index}
      </p>
      <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
        {title}
      </h2>
      {lead ? <p className="mt-4 text-base leading-relaxed text-muted-foreground">{lead}</p> : null}
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/75 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#top" className="font-display text-xl font-bold tracking-tight text-foreground">
            <span className="text-gradient">&lt;</span>Harika
            <span className="text-gradient"> /&gt;</span>
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a href={resume.url} target="_blank" rel="noreferrer" className={`${BTN_GHOST} shrink-0 px-4 py-2`}>
            <Download className="size-4" aria-hidden="true" />
            Resume
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative">
          <div className="absolute inset-0 bg-grid" aria-hidden="true" />
          <div
            className="absolute -left-40 -top-40 size-[32rem] rounded-full bg-primary/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute -right-40 top-40 size-[28rem] rounded-full bg-brand/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:pb-28 lg:pt-24">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 font-mono text-xs text-muted-foreground">
                <span className="size-2 rounded-full bg-brand shadow-glow" aria-hidden="true" />
                Open to entry-level Software Developer roles
              </p>
              <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-foreground sm:text-7xl">
                Hi, I'm <span className="text-gradient">Utukuru Harika</span>
              </h1>
              <p className="mt-5 font-mono text-sm uppercase tracking-[0.18em] text-brand">
                Aspiring Software Developer
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                B.Tech Artificial Intelligence and Data Science student with a foundation in Python,
                Java, MySQL, machine learning and web development. I build reliable, practical
                software — and I'm looking for a team to learn from and contribute to.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#projects" className={`${BTN_PRIMARY} px-6 py-3`}>
                  View my projects
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
                <a href={`mailto:${EMAIL}`} className={`${BTN_GHOST} px-6 py-3`}>
                  <Mail className="size-4" aria-hidden="true" />
                  Get in touch
                </a>
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className={BTN_ICON}
                >
                  <Github className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className={BTN_ICON}
                >
                  <Linkedin className="size-4" aria-hidden="true" />
                </a>
              </div>
              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-3">
                {STATS.map((stat) => (
                  <div key={stat.label} className={`${CARD} p-4`}>
                    <dd className="text-gradient font-display text-3xl font-bold sm:text-4xl">
                      {stat.value}
                    </dd>
                    <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</dt>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-xs lg:max-w-none">
              <div
                className="absolute inset-4 rounded-[2rem] bg-linear-to-br from-primary to-brand opacity-50 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative rounded-[2rem] bg-linear-to-br from-primary to-brand p-[2px]">
                <img
                  src={portrait.url}
                  alt="Portrait of Utukuru Harika in a navy blazer"
                  width={1059}
                  height={1486}
                  fetchPriority="high"
                  className="aspect-[4/5] w-full rounded-[calc(2rem-2px)] bg-card object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground shadow-elegant">
                <MapPin className="size-4 shrink-0 text-brand" aria-hidden="true" />
                Nellore, Andhra Pradesh
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <SectionHeading
              index="01 / Projects"
              title="Things I've built and shipped"
              lead="Four projects that are live right now. Open the demo to try each one, or read the code on GitHub. Demos may take a moment to wake up on first visit."
            />
            <div className="grid gap-5 md:grid-cols-2">
              {FEATURED.map((project, i) => (
                <article
                  key={project.name}
                  className={`${CARD} group relative flex flex-col overflow-hidden p-7 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-glow sm:p-8`}
                >
                  <div
                    className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent"
                    aria-hidden="true"
                  />
                  <p
                    className="absolute right-6 top-4 font-display text-6xl font-bold text-foreground/5"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="relative font-display text-2xl font-semibold leading-tight tracking-tight text-foreground">
                    {project.name}
                  </h3>
                  <p className="relative mt-3 flex-1 leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-brand-soft px-2.5 py-1 font-mono text-xs text-brand"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Live demo of ${project.name}`}
                      className={BTN_PRIMARY}
                    >
                      Live demo
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                    {project.liveAlt ? (
                      <a
                        href={project.liveAlt}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Dashboard demo of ${project.name}`}
                        className={BTN_PRIMARY}
                      >
                        Dashboard demo
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Source code of ${project.name}`}
                      className={BTN_GHOST}
                    >
                      <Github className="size-4" aria-hidden="true" />
                      Source code
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <h3 className="mt-16 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              More academic &amp; personal work
            </h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MORE_PROJECTS.map((project) => (
                <li key={project.name} className={`${CARD} flex flex-col p-5`}>
                  <p className="font-mono text-xs text-brand">{project.stack}</p>
                  <p className="mt-3 font-display text-lg font-semibold leading-snug text-foreground">
                    {project.name}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-border bg-card/40">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <SectionHeading index="02 / Skills" title="What I work with" />
            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {SKILLS.map((skill, i) => (
                <div
                  key={skill.group}
                  className={`${CARD} p-6 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
                >
                  <dt className="font-display text-lg font-semibold text-foreground">
                    {skill.group}
                  </dt>
                  <dd className="mt-4 flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-border bg-secondary px-3 py-1.5 text-sm text-foreground"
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
        <section id="experience" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <SectionHeading
              index="03 / Experience"
              title="Internship experience"
              lead="Seven internships across web development, Python, data and machine learning."
            />
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {INTERNSHIPS.map((job) => (
                <li key={job.company} className={`${CARD} flex items-start gap-4 p-5`}>
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Briefcase className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-semibold text-foreground">
                      {job.company}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{job.role} Intern</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Education & certifications */}
        <section id="education" className="border-t border-border bg-card/40">
          <div className="mx-auto grid max-w-6xl gap-16 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
            <div>
              <SectionHeading index="04 / Education" title="Education" />
              <div className="rounded-2xl bg-linear-to-br from-primary to-brand p-px">
                <div className="rounded-[calc(1rem-1px)] bg-card p-8 sm:p-10">
                  <GraduationCap className="size-8 text-brand" aria-hidden="true" />
                  <p className="mt-6 font-display text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
                    B.Tech, Artificial Intelligence and Data Science
                  </p>
                  <p className="mt-3 text-muted-foreground">Prathyusha Engineering College</p>
                  <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6">
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        Graduating
                      </dt>
                      <dd className="text-gradient mt-1 font-display text-3xl font-bold">2028</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        CGPA
                      </dt>
                      <dd className="text-gradient mt-1 font-display text-3xl font-bold">8.20</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
            <div>
              <SectionHeading index="05 / Certifications" title="Certifications" />
              <ul className="grid gap-3">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.name} className={`${CARD} p-5`}>
                    <p className="font-mono text-xs uppercase tracking-widest text-brand">
                      {cert.issuer}
                    </p>
                    <p className="mt-1.5 text-foreground">{cert.name}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <div className="rounded-3xl bg-linear-to-br from-primary to-brand p-px shadow-glow">
              <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-card px-6 py-14 text-center sm:px-12 sm:py-20">
                <div className="absolute inset-0 bg-grid" aria-hidden="true" />
                <div className="relative">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
                    06 / Contact
                  </p>
                  <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
                    Let's build something <span className="text-gradient">reliable</span> together.
                  </h2>
                  <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                    I'm looking for an entry-level Software Developer opportunity. If you think I'd
                    be a good fit for your team, I'd love to hear from you.
                  </p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className={`${BTN_PRIMARY} mt-10 max-w-full break-all px-6 py-3.5 text-base`}
                  >
                    <Mail className="size-5 shrink-0" aria-hidden="true" />
                    {EMAIL}
                  </a>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a href={LINKEDIN} target="_blank" rel="noreferrer" className={BTN_GHOST}>
                      <Linkedin className="size-4" aria-hidden="true" />
                      LinkedIn
                    </a>
                    <a href={GITHUB} target="_blank" rel="noreferrer" className={BTN_GHOST}>
                      <Github className="size-4" aria-hidden="true" />
                      GitHub
                    </a>
                    <a href={resume.url} target="_blank" rel="noreferrer" className={BTN_GHOST}>
                      <Download className="size-4" aria-hidden="true" />
                      Download resume
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <footer className="border-t border-border">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-6 text-sm text-muted-foreground sm:px-8">
              <p>© 2026 Utukuru Harika</p>
              <p>Nellore, Andhra Pradesh, India</p>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
