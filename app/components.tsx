"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  ArrowUp,
  BriefcaseBusiness,
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import {
  blogs,
  certifications,
  experience,
  faqs,
  githubShowcase,
  navItems,
  process,
  profile,
  projectCategories,
  projects,
  services,
  skills,
  stats,
  strengths,
  techHighlights,
  testimonials,
} from "./data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition ${
        scrolled
          ? "border-slate-200/80 bg-white/90 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-950/88"
          : "border-transparent bg-white/75 backdrop-blur dark:bg-slate-950/70"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Go home">
          <span className="grid size-10 place-items-center rounded-lg bg-slate-950 text-sm font-black text-white dark:bg-white dark:text-slate-950">
            MK
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-bold text-slate-950 dark:text-white">{profile.name}</span>
            <span className="block text-xs text-slate-500 dark:text-slate-400">AI & Full-Stack Developer</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/contact" className="hidden items-center gap-2 rounded-md bg-teal-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-teal-400 sm:flex">
            <BriefcaseBusiness size={16} />
            Hire Me
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-md border border-slate-200 text-slate-800 lg:hidden dark:border-white/10 dark:text-white"
            aria-label="Toggle navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-white/10 dark:bg-slate-950">
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("theme-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("theme-change", callback);
  };
}

function getThemeSnapshot() {
  const saved = localStorage.getItem("theme");
  return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getThemeServerSnapshot() {
  return false;
}

function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    window.dispatchEvent(new Event("theme-change"));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="grid size-10 place-items-center rounded-md border border-slate-200 text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/10"
      aria-label="Toggle dark mode"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg bg-slate-950 text-sm font-black text-white dark:bg-white dark:text-slate-950">
              MK
            </span>
            <div>
              <p className="font-bold text-slate-950 dark:text-white">{profile.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{profile.role}</p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">{profile.summary}</p>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Explore</h2>
          <div className="grid gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Connect</h2>
          <div className="flex gap-2">
            <IconLink href={profile.github} label="GitHub" className="text-[#181717] dark:text-white"><Github size={18} /></IconLink>
            <IconLink href={profile.linkedin} label="LinkedIn" className="text-[#0A66C2]"><Linkedin size={18} /></IconLink>
            <IconLink href={`mailto:${profile.email}`} label="Email" className="text-[#EA4335]"><Mail size={18} /></IconLink>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 px-4 py-4 text-center text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
        (c) {new Date().getFullYear()} {profile.name}. Built with Next.js, TypeScript, and Tailwind CSS.
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-5 right-5 z-40 grid size-11 place-items-center rounded-md bg-teal-500 text-slate-950 shadow-lg transition hover:bg-teal-400"
      aria-label="Back to top"
    >
      <ArrowUp size={20} />
    </button>
  );
}

function IconLink({ href, label, children, className = "" }: { href: string; label: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} aria-label={label} className={`grid size-10 place-items-center rounded-md border border-slate-200 text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/10 ${className}`}>
      {children}
    </Link>
  );
}

export function SectionHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-300">{eyebrow}</p>
      <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{description}</p>}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-[radial-gradient(circle_at_20%_10%,rgba(20,184,166,0.22),transparent_32%),linear-gradient(135deg,#f8fafc_0%,#eef2ff_45%,#ecfeff_100%)] dark:border-white/10 dark:bg-[radial-gradient(circle_at_20%_10%,rgba(20,184,166,0.2),transparent_32%),linear-gradient(135deg,#020617_0%,#111827_48%,#042f2e_100%)]">
      <div className="mx-auto grid min-h-[calc(100vh-68px)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div>
          <p className="mb-4 inline-flex rounded-md border border-teal-200 bg-white/70 px-3 py-2 text-sm font-bold text-teal-700 dark:border-teal-300/20 dark:bg-white/10 dark:text-teal-200">
            {profile.availability}
          </p>
          <h1 className="max-w-4xl text-4xl font-black tracking-tight text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
            Building AI products, clean APIs, and modern web apps.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-200">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-md bg-teal-500 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-teal-400">
              <BriefcaseBusiness size={18} />
              Hire Me
            </Link>
            <Link href="/projects" className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white/80 px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15">
              <ExternalLink size={18} />
              View Projects
            </Link>
            <Link href={profile.resume} className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-white/70 dark:border-white/15 dark:text-white dark:hover:bg-white/10">
              <Download size={18} />
              Download Resume
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-white/70 bg-white/75 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/8">
                <p className="text-2xl font-black text-slate-950 dark:text-white">{stat.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-2xl border border-white/70 bg-slate-900 shadow-2xl dark:border-white/10">
            <Image src="/images/my_photo.png" alt={profile.name} fill priority className="object-cover" sizes="(min-width: 1024px) 420px, 90vw" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-6 text-white">
              <p className="text-sm font-semibold text-teal-200">{profile.location}</p>
              <p className="mt-2 text-2xl font-black">{profile.name}</p>
              <p className="mt-1 text-sm text-slate-200">{profile.role}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TechStack() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Tech stack" title="Tools I use to ship reliable products" description="A practical stack for AI applications, backend APIs, dashboards, mobile apps, and deployment-ready systems." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {techHighlights.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="panel flex items-center gap-4 p-5">
              <span className="grid size-11 place-items-center rounded-lg bg-teal-100 text-teal-700 dark:bg-teal-300/15 dark:text-teal-200">
                <Icon size={22} />
              </span>
              <span className="font-bold text-slate-950 dark:text-white">{item.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function SkillsSection() {
  const categories = Array.from(new Set(skills.map((skill) => skill.category)));

  return (
    <section className="section">
      <SectionHeader eyebrow="Skills" title="Technical depth across product layers" description="Skill levels are practical indicators based on current project confidence and delivery experience." />
      <div className="grid gap-6 lg:grid-cols-2">
        {categories.map((category) => (
          <div key={category} className="panel p-5">
            <h3 className="mb-4 text-lg font-black text-slate-950 dark:text-white">{category}</h3>
            <div className="grid gap-4">
              {skills.filter((skill) => skill.category === category).map((skill) => (
                <div key={skill.name}>
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-100">{skill.name}</span>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{skill.level}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <div className="h-full rounded-full bg-teal-500" style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="section">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader eyebrow="About" title="A developer focused on useful, maintainable software" />
          <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
            I am a Chennai-based Python and AI developer with a strong interest in products that turn data, automation, and thoughtful interfaces into measurable value. My work combines backend engineering, AI/LLM integrations, and modern frontend delivery.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
            My career journey is built through hands-on projects, freelance-style delivery, and continuous learning. I enjoy collaborating with founders, teams, and recruiters who value clear communication, disciplined execution, and a practical approach to new technology.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {strengths.map((strength) => (
            <div key={strength} className="panel flex gap-3 p-4">
              <CheckCircle2 className="mt-0.5 shrink-0 text-teal-500" size={20} />
              <p className="text-sm leading-6 text-slate-700 dark:text-slate-200">{strength}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedProjects() {
  return (
    <section className="section">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeader eyebrow="Portfolio" title="Featured project case studies" description="Selected work across AI applications, websites, backend APIs, mobile apps, and open source foundations." />
        <Link href="/projects" className="mb-8 inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-bold text-slate-900 hover:bg-slate-100 dark:border-white/15 dark:text-white dark:hover:bg-white/10">
          View all
          <ExternalLink size={16} />
        </Link>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.slice(0, 3).map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

export function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const projectLinks = project as { github?: string; demo?: string };

  return (
    <article className="panel flex h-full flex-col overflow-hidden">
      <div className="aspect-video bg-[linear-gradient(135deg,#0f172a,#0f766e_48%,#f59e0b)] p-5 text-white">
        <p className="rounded-md bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur w-fit">{project.category}</p>
        <h3 className="mt-8 text-2xl font-black">{project.title}</h3>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200">
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-5 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
          {project.features.slice(0, 3).map((feature) => (
            <span key={feature} className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-teal-500" />
              {feature}
            </span>
          ))}
        </div>
        {(projectLinks.github || projectLinks.demo) && (
          <div className="mt-auto flex gap-2 pt-5">
            {projectLinks.github && (
              <Link href={projectLinks.github} className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-bold text-slate-800 hover:bg-slate-100 dark:border-white/15 dark:text-white dark:hover:bg-white/10">
                <Github size={16} />
                GitHub
              </Link>
            )}
            {projectLinks.demo && (
              <Link href={projectLinks.demo} className="inline-flex items-center gap-2 rounded-md bg-slate-950 px-3 py-2 text-sm font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950">
                <ExternalLink size={16} />
                Demo
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function ProjectBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      const searchable = `${project.title} ${project.description} ${project.technologies.join(" ")} ${project.features.join(" ")}`.toLowerCase();
      return matchesCategory && searchable.includes(normalized);
    });
  }, [category, query]);

  return (
    <section className="section pt-8">
      <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_0.5fr]">
        <label className="relative block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects by title, stack, feature..." className="field pl-10" />
        </label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="field">
          {projectCategories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      <div className="mb-6 flex flex-wrap gap-2">
        {projectCategories.map((item) => (
          <button key={item} type="button" onClick={() => setCategory(item)} className={`rounded-md px-3 py-2 text-sm font-bold transition ${category === item ? "bg-teal-500 text-slate-950" : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/15"}`}>
            {item}
          </button>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
      {filtered.length === 0 && <p className="panel p-8 text-center text-slate-600 dark:text-slate-300">No projects match that search yet.</p>}
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Freelance services" title="Focused services for founders, teams, and operators" description="I can help you move from idea to launch with clear scope, practical architecture, and maintainable delivery." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div key={service.title} className="panel p-5">
              <span className="grid size-12 place-items-center rounded-lg bg-teal-100 text-teal-700 dark:bg-teal-300/15 dark:text-teal-200">
                <Icon size={24} />
              </span>
              <h3 className="mt-5 text-lg font-black text-slate-950 dark:text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{service.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Process" title="A transparent engagement flow" description="Every project is organized around clear decisions, visible milestones, and steady communication." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {process.map((step, index) => (
          <div key={step} className="panel p-5">
            <span className="text-sm font-black text-teal-600 dark:text-teal-300">0{index + 1}</span>
            <h3 className="mt-3 font-black text-slate-950 dark:text-white">{step}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Experience" title="Timeline of practical product work" description="A concise view of responsibilities, technologies, and outcomes." />
      <div className="grid gap-5">
        {experience.map((item) => (
          <article key={item.company} className="panel p-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row">
              <div>
                <h3 className="text-xl font-black text-slate-950 dark:text-white">{item.role}</h3>
                <p className="font-semibold text-slate-600 dark:text-slate-300">{item.company}</p>
              </div>
              <span className="h-fit rounded-md bg-slate-100 px-3 py-1 text-sm font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">{item.period}</span>
            </div>
            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              <ul className="grid gap-2">
                {item.responsibilities.map((entry) => (
                  <li key={entry} className="flex gap-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    <CheckCircle2 size={16} className="mt-1 shrink-0 text-teal-500" />
                    {entry}
                  </li>
                ))}
              </ul>
              <div>
                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span key={tech} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200">{tech}</span>
                  ))}
                </div>
                <div className="mt-4 grid gap-2">
                  {item.achievements.map((achievement) => (
                    <p key={achievement} className="text-sm font-semibold text-slate-700 dark:text-slate-200">{achievement}</p>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CertificationsSection() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Certifications" title="Proof points and continued learning" />
      <div className="grid gap-4 md:grid-cols-2">
        {certifications.map((cert) => (
          <Link key={cert.name} href={cert.link} className="panel flex items-center justify-between gap-4 p-5 hover:shadow-md">
            <div>
              <h3 className="font-black text-slate-950 dark:text-white">{cert.name}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{cert.organization} - {cert.date}</p>
            </div>
            <ExternalLink className="shrink-0 text-slate-400" size={18} />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Testimonials" title="Reusable feedback section" description="Ready for future client quotes, team recommendations, and LinkedIn highlights." />
      <div className="grid gap-5 md:grid-cols-2">
        {testimonials.map((testimonial) => (
          <figure key={testimonial.name} className="panel p-6">
            <blockquote className="text-base leading-7 text-slate-700 dark:text-slate-200">&quot;{testimonial.quote}&quot;</blockquote>
            <figcaption className="mt-5">
              <p className="font-black text-slate-950 dark:text-white">{testimonial.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function GitHubSection() {
  return (
    <section className="section">
      <SectionHeader eyebrow="GitHub showcase" title="Open source and repository activity" description="Static-friendly showcase today, ready to connect to the GitHub API later through a server route or build-time fetch." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {githubShowcase.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="panel p-5">
              <Icon className="text-teal-500" size={24} />
              <p className="mt-5 text-2xl font-black text-slate-950 dark:text-white">{item.value}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function BlogPreview() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Articles" title="Technical writing and development insights" description="A future-ready area for tutorials, AI notes, case studies, and engineering reflections." />
      <div className="grid gap-5 md:grid-cols-3">
        {blogs.map((post) => (
          <article key={post.title} className="panel p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-teal-600 dark:text-teal-300">{post.tag} - {post.date}</p>
            <h3 className="mt-4 text-lg font-black text-slate-950 dark:text-white">{post.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FAQSection() {
  return (
    <section className="section">
      <SectionHeader eyebrow="FAQ" title="Common client questions" />
      <div className="grid gap-4 md:grid-cols-2">
        {faqs.map((faq) => (
          <div key={faq.question} className="panel p-5">
            <h3 className="font-black text-slate-950 dark:text-white">{faq.question}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ContactSection() {
  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
    "Hi Manokaran, I would like to discuss our project and develop it with you."
  )}`;

  return (
    <section className="section">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeader eyebrow="Contact" title="Tell me what you want to build" description="Share a few details and I will respond with next steps, scope questions, or availability." />
          <div className="grid gap-3">
            <ContactLine icon={<Mail size={18} />} label={profile.email} />
            <ContactLine icon={<MapPin size={18} />} label={profile.location} />
            <ContactLine icon={<BriefcaseBusiness size={18} />} label={profile.availability} />
          </div>
          <div className="mt-5 flex gap-2">
            <IconLink href={profile.github} label="GitHub"><Github size={18} /></IconLink>
            <IconLink href={profile.linkedin} label="LinkedIn"><Linkedin size={18} /></IconLink>
          </div>
        </div>
        <div className="panel grid content-center gap-5 p-6">
          <div>
            <h3 className="text-2xl font-black text-slate-950 dark:text-white">Start a WhatsApp conversation</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Click the button below to open WhatsApp with a ready-to-send project discussion message.
            </p>
          </div>
          <Link href={whatsappUrl} className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-[#1ebe5d]">
            <MessageCircle size={18} />
            Connect on WhatsApp
          </Link>
        </div>
      </div>
    </section>
  );
}

function ContactLine({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="panel flex items-center gap-3 p-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
      <span className="text-teal-500">{icon}</span>
      {label}
    </div>
  );
}
