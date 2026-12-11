# Dawood Ahmed — Multiverse Portfolio

Portfolio of **Shaik Dawood Ahmed**: Team Lead, Onboarding & Operations at Pazcare by day (the *prime timeline*, 9–5), and event manager, video editor, graphic designer, photo editor, social media manager and PR by night (the *branch timeline*).

Built with **Next.js 16 (App Router) · React 19 · TypeScript** and plain CSS. No animation library and no backend: it builds to a fully static page.

## Features

- **Two palettes**: *Archive* (amber CRT terminals, the default) and *Variant* (green & gold). The choice is remembered.
- **Terminal boot sequence**: a short boot that runs once per browser session. Any key or click skips it. It's skipped entirely for `prefers-reduced-motion`.
- **Variant dossier hero**: a mugshot with a height chart, a "Not pruned" stamp, live Bengaluru time, a typed role cycler, recorded deviations, and an *Operator / Creator* switch. A glowing multiverse of branching timelines runs behind it.
- **Temporal readings**: metric counters from the resume that count up once.
- **Temporal monitor**: a CRT screen showing the day as a Sacred Timeline that branches at 17:00. Drag the scrubber to see which timeline is active at any hour.
- **Sacred Timeline**: the career as nexus events along a glowing strand, from the present back to the origin point.
- **Infinity Stones**: each creative service is paired with a stone (Space = Events, Reality = Video, Soul = Design, Time = Photo, Power = Social, Mind = PR) in an evidence drawer. Selecting a stone shows its details and can filter the case files.
- **Case files**: manila folders, filterable by stone, that open into a dossier.
- **Commendations** (awards and education), and a **Time Door** contact section with a controller-style form that opens the visitor's email app.
- Responsive down to small phones, and respects `prefers-reduced-motion`.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Edit content

All text, links, metrics, the career timeline, services, skills and case files live in **`data/profile.ts`**.

- **Case files** are sample slots that describe each kind of work. Replace them with real projects: add a `link`, and optionally an `image` such as `/work/my-event.jpg` (put the file in `public/work/`).
- **Stones**: the stone paired with each service (name, colours, one-line power, gem shape) is in `stones`.
- **Tools** listed under each creative service are a starting point. Edit them to match the software actually used.
- **Phone / WhatsApp**: set `profile.phone` to show it in the contact terminal.
- **Profile photo**: replace `public/dawood.jpg` (keep the name, or change `profile.photo`).

## Deploy

The easiest option is **Vercel**: import this GitHub repo at vercel.com/new and keep the defaults.
