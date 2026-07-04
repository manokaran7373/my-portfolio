import type { Metadata } from "next";
import { SectionHeader } from "../components";

export const metadata: Metadata = {
  title: "Awards",
  description: "Future-ready awards and recognition page.",
};

export default function AwardsPage() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Awards" title="Awards and recognition" description="This page is ready for future awards, recognitions, hackathon wins, publication mentions, and community honors." />
      <div className="panel p-6 text-slate-600 dark:text-slate-300">Recognition entries can be added as they arrive.</div>
    </section>
  );
}
