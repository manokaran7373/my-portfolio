import type { Metadata } from "next";
import { ProjectCard, SectionHeader } from "../components";
import { projects } from "../data";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Detailed case study style project summaries with architecture, challenges, and achievements.",
};

export default function CaseStudiesPage() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Case studies" title="Project decisions, architecture, and outcomes" />
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
