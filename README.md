# BiteMenu

The culinary operating system for modern restaurants — a **frontend-only** React + TypeScript single-page app implementing the BiteMenu product design.

No backend is required: all state (auth, cart, favorites, notifications, chef profile) is persisted in `localStorage`.

## Tech stack

- **React 19** + **TypeScript**
- **Vite** build tooling
- **Tailwind CSS** design system (custom brand palette)
- **React Router** for SPA routing
- **lucide-react** icons, **Recharts** for analytics charts

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # typecheck + production build
npm run lint     # eslint
```

## Roles & features

Sign up (or log in) and pick a role — each role has a tailored experience:

| Role | Highlights |
| --- | --- |
| **Customer** | Digital menu, table booking, cart & checkout, add/remove favorites |
| **Chef** | Build a profile (job, studies, experience), browse the marketplace, apply to jobs, "you're hired" notifications |
| **Staff** (waiter / waitress / hygiene) | Team chat, attendance clock-in/out |
| **Restaurant Owner** | 3-step onboarding, orders dashboard, staff attendance, menu manager, tables, settings, owner profile, chef hiring |
| **Platform Admin** | KPIs overview, revenue trends, recent clients |

Authentication (login / signup / logout) and a shared notifications system are available for **every** role.

## Project structure

```
src/
  components/   # shared UI: layouts, nav, notification bell, primitives
  context/      # AppContext — auth, cart, favorites, notifications (localStorage)
  data/         # seed/mock data
  lib/          # role config, helpers
  pages/        # route pages grouped by role (owner, admin, customer, chef, staff)
  types.ts      # domain models
```
