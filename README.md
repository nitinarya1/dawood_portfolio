# Dawood Ahmed — Multiverse Portfolio

Portfolio of **Shaik Dawood Ahmed**: Team Lead, Onboarding & Operations at Pazcare by day (the *prime timeline*, 9–5), and event manager, video editor, graphic designer, photo editor, social media manager and PR by night (the *branch timeline*).

Built with **Next.js 16 (App Router) · React 19 · TypeScript · Framer Motion**. No backend needed: it builds to a fully static page.

## Features

- **Dark and light themes.** The theme toggle opens a circular "portal" reveal using the View Transitions API. The site follows the system theme first and then remembers your choice.
- **Multiverse background.** A live canvas of branching green and amber timelines over a drifting starfield, with mouse parallax.
- **Boot sequence loader.** Shown once per browser session.
- **Hero**
  - Staggered name reveal with a glitch effect and a typed role cycler.
  - A **variant switch** between *The Operator* (09–17) and *The Creator* (17–∞).
  - A rotating **24-hour timeline dial** that shows live Bengaluru time.
- **Skew marquees** listing roles.
- **Animated metric counters** taken from the resume.
- **"One day · two timelines"**: a 24-hour bar that splits the 9–5 from the side hustle, with a live "now" marker.
- **Career timeline**: the spine draws itself as you scroll, cards fly in from alternating sides, and the current role has a pulsing node.
- **Six creative universes**: 3D tilt cards with a rotating conic border and a glow that follows the cursor.
- **Skill orbit**: counter-rotating rings of ops and creative skills.
- **Case files**: filterable grid with layout animations, generated cover art and a detail modal.
- **Commendations**: award cards with a shine sweep animation.
- **Contact terminal**: a typing terminal plus a form that opens the visitor's email app with the message filled in.
- **Interaction details**: custom cursor, magnetic buttons, a scroll "timeline" rail, grain and scanline overlays.
- Respects `prefers-reduced-motion`.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Edit content

All text, links, metrics, the career timeline, services, skills and case files live in **`data/profile.ts`**.

- **Case files** are sample slots that describe each kind of work. Replace them with real projects: add a `link`, and optionally an `image` such as `/work/my-event.jpg` (put the file in `public/work/`).
- **Tools** listed under each creative service are a starting point. Edit them to match the software actually used.
- **Phone / WhatsApp**: set `profile.phone` to show it in the contact terminal.

## Deploy

The easiest option is **Vercel**: import this GitHub repo at vercel.com/new and keep the defaults.
