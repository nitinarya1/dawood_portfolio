import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed, Cinzel, Courier_Prime } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const regal = Cinzel({ subsets: ["latin"], weight: ["700", "900"], variable: "--font-regal", display: "swap" });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });
const caps = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-caps", display: "swap" });
const mono = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: `${profile.name} — Ops Lead by day, Creator by night`,
  description:
    "Portfolio of Shaik Dawood Ahmed: Team Lead for Onboarding & Operations at Pazcare, and an event manager, video editor, graphic designer, photo editor, social media manager and PR hand after hours.",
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
    title: `${profile.name} — Ops Lead by day, Creator by night`,
    description: "Onboarding & operations lead by day. Events, video, design, photo, social and PR by night.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07120c" },
    { media: "(prefers-color-scheme: light)", color: "#07120c" },
  ],
};

// Runs before paint so the saved theme (night by default) is applied without a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('sda-theme');if(t!=='day'&&t!=='night'){t='night'}document.documentElement.setAttribute('data-theme',t)}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="night"
      suppressHydrationWarning
      className={`${regal.variable} ${body.variable} ${caps.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
