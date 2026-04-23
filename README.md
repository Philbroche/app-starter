# app-starter

Reusable scaffold for building client marketing sites with a React SPA, Tailwind CSS, and a Supabase back end. Clone, rebrand, deploy.

Ships with:

- **React 18 + Vite 5 + TypeScript** — fast HMR, strict types, standard tooling.
- **Tailwind CSS 3** — utility-first styling with a brand palette you edit in one file.
- **React Router v7** — SPA routing with `/`, `/privacy-policy`, `/terms` wired up.
- **Supabase** — anon-key client + two migrations (`submissions`, `analytics_events`).
- **Framer Motion + GSAP** — page transitions and scroll animations.
- **react-hot-toast** — themed toast notifications.
- **EN/FR language toggle** — every user-facing string lives in `src/translations.ts`.
- **Contact form modal** — name/email/phone/project description → Supabase, with optional Calendly popup on success.

---

## Quick start

```bash
# Clone the template into a new client folder
git clone <repo-url> my-client-site
cd my-client-site

# Install + run
npm install
npm run dev
# → http://localhost:5173
```

Create a `.env` in the project root:

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

---

## Rebranding checklist

These are the only files you need to touch to take the template from "generic" to "your client." Work top-to-bottom.

1. **`src/config/site.ts`** — company name, domain, support email, social URLs, scheduler (Calendly) link.
2. **`src/translations.ts`** — every string shown on the site, EN + FR. Start with the `hero`, `benefits`, `services`, and `faq` sections.
3. **`tailwind.config.js`** — brand palette (`cyan`, `orange`, `navy`, `deepBg`, `yellow`). See `THEMING.md` for the full rebrand guide.
4. **`src/App.tsx`** — Toaster colors. Keep these in sync with `tailwind.config.js`.
5. **`public/logo.svg`** and **`public/favicon.svg`** — drop in your own.
6. **`index.html`** — `<title>`, `<meta name="description">`, Open Graph + Twitter meta.
7. **`src/pages/PrivacyPolicyPage.tsx`** and **`TermsOfServicePage.tsx`** — placeholder skeletons. Replace with copy reviewed by legal counsel before launch.

---

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Run both migrations in `supabase/migrations/` (in the SQL editor, or via the Supabase CLI `supabase db push`).
3. Copy the project URL and anon key into `.env`.
4. The two tables:
   - **`submissions`** — every contact form entry. RLS allows anonymous INSERTs only.
   - **`analytics_events`** — page views, clicks, conversion events. Drop the migration and delete `src/lib/analytics.ts` if you prefer a third-party analytics provider (GA4, PostHog, Plausible).

### Optional — new-submission notifications

To get an email / Slack / SMS when a new `submissions` row is created, wire a Postgres trigger to an n8n webhook (or similar). See the trigger recipe in `THEMING.md` → *"Notifications on new submission"* (coming soon) or adapt the pattern from your existing setup.

---

## Project structure

```
src/
├── App.tsx                       # Router, providers, Toaster
├── main.tsx                      # Entry point
├── translations.ts               # EN/FR copy — EDIT ME
├── config/
│   └── site.ts                   # Company name, emails, socials — EDIT ME
├── components/
│   ├── PreBookingModal.tsx       # Contact form → submissions table
│   ├── home/                     # Hero, Benefits, Services, FAQ
│   ├── layout/                   # Header, Footer
│   └── ui/                       # Button (reusable primitive)
├── context/
│   ├── BookingContext.tsx        # Controls PreBookingModal open/close state
│   └── LanguageContext.tsx       # EN/FR toggle, persisted to localStorage
├── lib/
│   ├── supabase.ts               # Supabase client (reads .env)
│   └── analytics.ts              # Writes to analytics_events table
└── pages/
    ├── HomePage.tsx              # Single-page marketing site
    ├── NotFoundPage.tsx
    ├── PrivacyPolicyPage.tsx     # PLACEHOLDER — replace with legal copy
    └── TermsOfServicePage.tsx    # PLACEHOLDER — replace with legal copy

supabase/migrations/
├── 20260101000000_create_submissions_table.sql
└── 20260101000001_create_analytics_events_table.sql

public/
├── favicon.svg                   # Placeholder — replace
├── logo.svg                      # Placeholder — replace
└── _redirects                    # Netlify SPA redirect
```

---

## Deployment

The template is set up for **Netlify** out of the box (`netlify.toml` + `public/_redirects`):

1. Push the repo to GitHub.
2. Connect the repo in Netlify, accept the detected build settings.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in **Site settings → Environment variables**.
4. Deploy.

Works on Vercel, Cloudflare Pages, or any other static host — they just need `npm run build` and to serve `dist/` with SPA fallback.

---

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server at http://localhost:5173 |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` over the app config |

---

## License

Private starter — adapt for your own client work.
