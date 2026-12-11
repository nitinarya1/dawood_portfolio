import type { Metadata, Viewport } from "next";
import { Barlow, Big_Shoulders, IBM_Plex_Mono, VT323 } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const display = Big_Shoulders({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--font-display", display: "swap", adjustFontFallback: false });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono", display: "swap" });
const crt = VT323({ subsets: ["latin"], weight: ["400"], variable: "--font-crt", display: "swap" });

export const metadata: Metadata = {
  title: `${profile.name} · Variant File ${profile.timelineRef}`,
  description:
    "Portfolio of Shaik Dawood Ahmed: Team Lead for Onboarding & Operations at Pazcare on the prime timeline, and an event manager, video editor, graphic designer, photo editor, social media manager and PR hand on the branch.",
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
    title: `${profile.name} · Variant File ${profile.timelineRef}`,
    description: "Onboarding & operations lead on the prime timeline. Events, video, design, photo, social and PR on the branch.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0906",
};

/**
 * Runs before paint:
 * - applies the saved palette ("tva" amber by default, or "variant" green & gold);
 * - marks the page for the short terminal boot sequence once per browser session.
 */
const preload = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('sda-theme');if(t!=='tva'&&t!=='variant'){t='tva'}d.setAttribute('data-theme',t);var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r&&!sessionStorage.getItem('sda-boot')){d.setAttribute('data-boot','on')}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="tva"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable} ${crt.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preload }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
