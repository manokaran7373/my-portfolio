import type { Metadata } from "next";
import { ContactSection } from "../components";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Manokaran Kumar for freelance AI, backend, full-stack, mobile, or recruiter conversations.",
};

export default function ContactPage() {
  return <ContactSection />;
}
