import type { Metadata } from "next";
import { SkillsSection, TechStack } from "../components";

export const metadata: Metadata = {
  title: "Tech Stack",
  description: "Technology stack covering Python, FastAPI, Django, React, Next.js, LangChain, databases, Docker, GCP, and security.",
};

export default function TechStackPage() {
  return (
    <>
      <TechStack />
      <SkillsSection />
    </>
  );
}
