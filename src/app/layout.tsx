import type { Metadata } from "next";
import "./globals.css";
import TransitionProvider from "@/components/TransitionProvider";

export const metadata: Metadata = {
  title: "Shamiul Shakib — Software Engineer | Python Developer & AI Systems",
  description: "Python Backend Engineer with 3 years of experience building production-grade backend systems, REST APIs, scalable web applications, and AI-powered solutions (FastAPI, Django, PostgreSQL, Redis, NestJS).",
  keywords: [
    "Shamiul Shakib",
    "Software Engineer",
    "Python Backend Engineer",
    "Python Developer",
    "AI Systems",
    "FastAPI",
    "Django",
    "Django REST Framework",
    "NestAPI",
    "NestJS",
    "React.js",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Prisma ORM",
    "Redis",
    "TimescaleDB",
    "Docker",
    "AWS",
    "GitRabbit",
    "AutoTaskX",
    "Rinors",
    "Idea2System",
    "ToyGalaxy"
  ],
  authors: [{ name: "Shamiul Shakib" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Shamiul Shakib — Software Engineer | Python Developer & AI Systems",
    description: "Python Backend Engineer with 3 years of experience building production-grade backend systems, REST APIs, scalable web applications, and AI-powered solutions.",
    type: "website",
    siteName: "Shamiul Shakib Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Shamiul Shakib — Software Engineer | Python Developer & AI Systems",
    description: "Python Backend Engineer with 3 years of experience building production-grade backend systems, REST APIs, scalable web applications, and AI-powered solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-hidden max-w-full">
      <body className="antialiased overflow-x-hidden max-w-full">
        <TransitionProvider>
          {children}
        </TransitionProvider>
      </body>
    </html>
  );
}
