import type { Metadata } from "next";
import { SectionHeader } from "../components";

export const metadata: Metadata = {
  title: "Speaking & Community",
  description: "Future-ready page for speaking, mentoring, workshops, and community involvement.",
};

export default function SpeakingCommunityPage() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Community" title="Speaking, mentoring, and community" description="A future-ready page for talks, workshops, mentoring notes, and developer community contributions." />
      <div className="panel p-6 text-slate-600 dark:text-slate-300">Community activities can be published here as the portfolio grows.</div>
    </section>
  );
}
