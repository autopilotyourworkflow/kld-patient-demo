# Total Pain Solution — patient experience concept

A small, polished **Next.js + TypeScript + Tailwind** concept for a spine & orthopedic
clinic's patient product: book a consultation, then track recovery. Designed & built by
**Chanon (Beam) Poovaviranon** as an independent concept — **not** an official KLD site and
not affiliated with KLD; all doctor/patient details are fictional samples.

## What's inside
- **Landing** (`/`) — "Total Pain Solution" hero, what-we-treat, 3-step flow, services,
  doctors, patient stories, FAQ.
- **Booking** (`/book`) — a 5-step wizard: symptom → doctor → date/time → details → confirm,
  with validation, smooth step transitions, and a confirmation screen. Deep-links supported
  (`/book?area=lower-back`, `/book?doctor=thanin`).
- **Patient dashboard** (`/dashboard`) — recovery snapshot, a hand-built SVG pain-trend chart,
  an interactive recovery checklist, the next appointment, and visit history.
- **Bilingual TH/EN** — a live language toggle on every screen (Thai default), Noto Sans Thai
  typography, persisted to `localStorage`.

## Stack
- **Next.js 16** (App Router) · **React 19** · **TypeScript** (strict)
- **Tailwind CSS v4** (CSS-first `@theme` tokens) · **Motion** (animations) · **lucide-react** (icons)
- Ships as a **static export** (`output: "export"`) → deploys anywhere static, incl. **Cloudflare Pages**.

## Run locally
```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export to ./out
```

## Deploy
See **[DEPLOY.md](./DEPLOY.md)** — deploys to Cloudflare Pages (on a custom subdomain) in a few minutes.

## Project structure
```
app/                 routes: / , /book , /dashboard  (+ layout, globals.css)
components/
  ui/                design-system primitives (Button, Card, Badge, Avatar, Reveal, ...)
  site/              header, footer, logo, language toggle, concept banner
  landing/           hero + landing sections
  booking/           the booking wizard + step indicator
  dashboard/         dashboard, pain chart, recovery plan
lib/                 i18n (TH/EN), mock data, utils
```

— Concept demo · autopilotyourworkflow.com
