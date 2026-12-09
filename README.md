# Dawood Ahmed — Multiverse Portfolio

Portfolio of **Shaik Dawood Ahmed**: Team Lead, Onboarding & Operations at Pazcare by day (the *prime timeline*, 9–5), and event manager, video editor, graphic designer, photo editor, social media manager and PR by night (the *branch timeline*).

Built with **Next.js 16 (App Router) · React 19 · TypeScript** and plain CSS. No animation library and no backend: it builds to a fully static page.

## Features

- **Dark and light themes.** Follows the system theme first, then remembers your choice.
- **Hero** with profile photo, a typed role cycler, and a **variant switch** between *The Operator* (09–17) and *The Creator* (after hours). A badge on the photo shows live Bengaluru time.
- **Metric counters** from the resume that count up once.
- **"One day · two timelines"**: a 24-hour bar splitting the 9–5 from the side hustle, with a live "now" marker.
- **Career timeline** with expandable highlights.
- **Six creative services**, **skills by timeline**, **filterable case files** with a detail modal, and **awards & education**.
- **Contact**: a terminal that types out contact details once, plus a form that opens the visitor's email app with the message filled in.
- **Calm motion**: sections fade in once as you scroll, cards lift on hover. Respects `prefers-reduced-motion`.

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
- **Profile photo**: replace `public/dawood.jpg` (keep the name, or change `profile.photo`).

## Deploy

The easiest option is **Vercel**: import this GitHub repo at vercel.com/new and keep the defaults.
