import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const display = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: `${profile.name} — Ops Lead by day, Creator by night`,
  description:
    "Portfolio of Shaik Dawood Ahmed — Team Lead, Onboarding & Operations at Pazcare, and event manager, video editor, graphic designer, photo editor, social media manager and PR across the multiverse.",
  keywords: [
    "Dawood Ahmed",
    "Operations Team Lead",
    "Client Onboarding",
    "Event Management",
    "Video Editing",
    "Graphic Design",
    "Photo Editing",
    "Social Media Marketing",
    "PR",
    "Bengaluru",
  ],
  openGraph: {
    title: `${profile.name} — Multiverse Portfolio`,
    description: "Ops Team Lead by day. Events, video, design, photo, social & PR by night.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#040806" },
    { media: "(prefers-color-scheme: light)", color: "#f2ecdd" },
  ],
};

// Runs before paint so the saved / system theme is applied without a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','dark')}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
