import type { Metadata } from "next";
import { SectionHeader } from "../components";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the Manokaran Kumar portfolio website.",
};

export default function TermsPage() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Terms" title="Terms & Conditions" />
      <div className="panel space-y-4 p-6 text-sm leading-7 text-slate-600 dark:text-slate-300">
        <p>Website content is provided for professional portfolio, recruitment, and freelance project discovery purposes.</p>
        <p>Project descriptions and service information are indicative and do not create a binding engagement until a written agreement is accepted.</p>
        <p>External links may lead to third-party platforms such as GitHub, LinkedIn, or live demos, each governed by their own terms.</p>
      </div>
    </section>
  );
}
