import type { Metadata } from "next";
import { ProjectBrowser, SectionHeader } from "../components";

export const metadata: Metadata = {
  title: "Projects",
  description: "Filterable portfolio of AI applications, web apps, websites, mobile apps, backend APIs, and open source projects.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="section pb-0">
        <SectionHeader
          eyebrow="Portfolio"
          title="Project library with case-study depth"
          description="Search by technology, feature, or category. Each project includes architecture notes, challenges, achievements, repository links, and demo placeholders."
        />
      </section>
      <ProjectBrowser />
    </>
  );
}
