import type { Metadata } from "next";
import { SectionHeader } from "../components";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the Manokaran Kumar portfolio website.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Privacy" title="Privacy Policy" />
      <div className="panel space-y-4 p-6 text-sm leading-7 text-slate-600 dark:text-slate-300">
        <p>This website collects only the information you choose to submit through contact forms or direct communication links.</p>
        <p>Contact details are used to respond to project, freelance, collaboration, or recruiting inquiries. They are not sold or shared with third parties.</p>
        <p>Analytics, if enabled in the future, should be configured to respect privacy and measure aggregate website performance.</p>
      </div>
    </section>
  );
}
