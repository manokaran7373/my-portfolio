import type { Metadata } from "next";
import { GitHubSection, SectionHeader } from "../components";

export const metadata: Metadata = {
  title: "Open Source",
  description: "Open source contributions, featured repositories, and GitHub showcase.",
};

export default function OpenSourcePage() {
  return (
    <>
      <section className="section pb-0">
        <SectionHeader eyebrow="Open source" title="Repository work and reusable foundations" />
      </section>
      <GitHubSection />
    </>
  );
}
