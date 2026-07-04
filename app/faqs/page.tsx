import type { Metadata } from "next";
import { FAQSection } from "../components";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Frequently asked questions about freelance process, project fit, MVP builds, and maintenance.",
};

export default function FAQsPage() {
  return <FAQSection />;
}
