import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { CertificationsSection, ExperienceSection, SectionHeader, SkillsSection } from "../components";
import { education, profile } from "../data";

export const metadata: Metadata = {
  title: "Resume",
  description: "Online resume for Manokaran Kumar with experience, skills, education, certifications, and printable resume access.",
};

export default function ResumePage() {
  return (
    <>
      <section className="section print:py-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeader eyebrow="Resume" title="Online resume" description="A printable, recruiter-friendly snapshot of experience, skills, education, and certifications." />
          <Link href={profile.resume} className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-500 px-5 py-3 text-sm font-black text-slate-950 hover:bg-teal-400 print:hidden">
            <Download size={18} />
            Download Resume
          </Link>
        </div>
        <div className="panel mt-4 p-6">
          <h2 className="text-2xl font-black text-slate-950 dark:text-white">{profile.name}</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{profile.role}</p>
          <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{profile.summary}</p>
        </div>
      </section>
      <ExperienceSection />
      <SkillsSection />
      <section className="section">
        <SectionHeader eyebrow="Education" title="Education and professional learning" />
        <div className="grid gap-4">
          {education.map((item) => (
            <div key={item.school} className="panel p-5">
              <h3 className="font-black text-slate-950 dark:text-white">{item.school}</h3>
              <p className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-300">{item.credential} - {item.period}</p>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{item.details}</p>
            </div>
          ))}
        </div>
      </section>
      <CertificationsSection />
    </>
  );
}
