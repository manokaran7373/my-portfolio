import type { Metadata } from "next";
import { SectionHeader } from "../components";
import { achievements } from "../data";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Professional achievements, development strengths, and delivery highlights.",
};

export default function AchievementsPage() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Achievements" title="Delivery highlights" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {achievements.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="panel p-5">
              <Icon className="text-teal-500" size={26} />
              <h2 className="mt-5 font-black text-slate-950 dark:text-white">{item.title}</h2>
            </div>
          );
        })}
      </div>
    </section>
  );
}
