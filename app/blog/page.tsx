import type { Metadata } from "next";
import { BlogPreview, SectionHeader } from "../components";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical articles, AI tutorials, backend notes, and software development insights.",
};

export default function BlogPage() {
  return (
    <>
      <section className="section pb-0">
        <SectionHeader eyebrow="Blog" title="Technical writing hub" description="A publishing-ready section for tutorials, AI articles, case studies, and development insights." />
      </section>
      <BlogPreview />
    </>
  );
}
