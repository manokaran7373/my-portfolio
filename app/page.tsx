import {
  AboutSection,
  BlogPreview,
  CertificationsSection,
  ContactSection,
  ExperienceSection,
  FAQSection,
  FeaturedProjects,
  GitHubSection,
  Hero,
  ProcessSection,
  ServicesSection,
  SkillsSection,
  TechStack,
  TestimonialsSection,
} from "./components";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <TechStack />
      <SkillsSection />
      <FeaturedProjects />
      <ServicesSection />
      <ProcessSection />
      <ExperienceSection />
      <CertificationsSection />
      <GitHubSection />
      <TestimonialsSection />
      <BlogPreview />
      <FAQSection />
      <ContactSection />
    </>
  );
}
