import type { Metadata } from "next";
import {
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import AmbientBackground from "@/components/AmbientBackground";
import TransitionProvider from "@/components/TransitionProvider";
import { SITE_CONFIG } from "@/data/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: `${SITE_CONFIG.name} — Software Engineer | Python Backend & AI Systems`,
  description: SITE_CONFIG.summary,
  keywords: SITE_CONFIG.keywords,
  authors: [{ name: SITE_CONFIG.name }],
  icons: {
    icon: [{ url: "/shakibicon.png", type: "image/png" }],
    shortcut: "/shakibicon.png",
    apple: "/shakibicon.png",
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — Software Engineer | Python Backend & AI Systems`,
    description: SITE_CONFIG.heroSubheadline,
    type: "website",
    url: SITE_CONFIG.url,
    siteName: `${SITE_CONFIG.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Software Engineer | Python Backend & AI Systems`,
    description: SITE_CONFIG.heroSubheadline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <AmbientBackground />
        <div className="relative z-10">
          <TransitionProvider>{children}</TransitionProvider>
        </div>
      </body>
    </html>
  );
}
