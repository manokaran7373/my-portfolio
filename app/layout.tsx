import type { Metadata } from "next";
import { BackToTop, SiteFooter, SiteHeader } from "./components";
import { profile } from "./data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://manokaran.dev"),
  title: {
    default: `${profile.name} | Python, AI & Full-Stack Developer`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Modern portfolio for Manokaran Kumar, a Python, AI, FastAPI, Django, React, and Next.js developer available for freelance projects and technical roles.",
  keywords: [
    "Manokaran Kumar",
    "Python developer",
    "AI developer",
    "FastAPI developer",
    "Django developer",
    "React developer",
    "Next.js developer",
    "LangChain developer",
    "freelance full stack developer",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    title: `${profile.name} | Python, AI & Full-Stack Developer`,
    description: profile.summary,
    url: "https://manokaran.dev",
    siteName: `${profile.name} Portfolio`,
    images: [{ url: "/images/my_photo.png", width: 1200, height: 630, alt: profile.name }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | Python, AI & Full-Stack Developer`,
    description: profile.summary,
    images: ["/images/my_photo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: profile.email,
    telephone: profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressCountry: "IN",
    },
    url: "https://manokaran.dev",
    sameAs: [profile.github, profile.linkedin],
    knowsAbout: [
      "Python",
      "FastAPI",
      "Django",
      "React",
      "Next.js",
      "LangChain",
      "Machine Learning",
      "Computer Vision",
      "Google Cloud Platform",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
