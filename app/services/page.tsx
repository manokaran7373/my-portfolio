import type { Metadata } from "next";
import { FAQSection, ProcessSection, SectionHeader, ServicesSection } from "../components";
import { industries } from "../data";

export const metadata: Metadata = {
  title: "Freelance Services",
  description: "Freelance AI, FastAPI, Django, React, Next.js, backend API, chatbot, automation, cloud deployment, and support services.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="section pb-0">
        <SectionHeader
          eyebrow="Services"
          title="Freelance development for practical product outcomes"
          description="From AI app prototypes to production APIs and modern web platforms, the engagement is designed around clear scope, predictable delivery, and maintainable code."
        />
      </section>
      <ServicesSection />
      <ProcessSection />
      <section className="section">
        <SectionHeader eyebrow="Industries" title="Industries served" />
        <div className="flex flex-wrap gap-3">
          {industries.map((industry) => (
            <span key={industry} className="rounded-md bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200">
              {industry}
            </span>
          ))}
        </div>
      </section>
      <FAQSection />
    </>
  );
}
