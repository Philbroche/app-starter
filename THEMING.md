# Theming & rebranding

This is the step-by-step recipe for taking the template from its generic defaults to a fully branded client site. Every change is in a file you'd expect — no hidden config.

---

## 1. Brand colors (Tailwind palette)

**File:** [`tailwind.config.js`](tailwind.config.js)

The template uses five color tokens. Their **names** (`cyan`, `orange`, `navy`, `deepBg`, `yellow`) are used as Tailwind classes throughout the components (e.g. `bg-cyan`, `text-orange`, `border-navy`). The names are just identifiers — they don't have to match the actual color on screen.

```js
colors: {
  cyan:   '#00E5FF',  // Primary brand color — CTAs, accents, glows
  orange: '#FF6B35',  // Secondary accent — pulse CTAs, highlights
  yellow: '#FFD93D',  // Tertiary highlight — gradient endpoints
  navy:   '#1A2F3D',  // Dark UI surface — cards, footer, header
  deepBg: '#0D1B24',  // Page background — darkest tone
},
```

**To rebrand:** change the hex values. Every component updates automatically.

```js
// Example: a forest-green / warm-cream brand
colors: {
  cyan:   '#2E7D4F',  // primary (was cyan → now green)
  orange: '#E8A15F',  // accent (was orange → now warm amber)
  yellow: '#F5E6D3',  // highlight (was yellow → now cream)
  navy:   '#1F2A1E',  // surface (was navy → now dark forest)
  deepBg: '#0F160E',  // background (was very dark blue → now very dark green)
},
```

Also update:

- The `boxShadow` section of `tailwind.config.js` — the `cyan-glow` / `orange-glow` shadow tokens use explicit `rgba(0, 229, 255, ...)` / `rgba(255, 107, 53, ...)` values. Replace those RGBA triplets with ones derived from your new hex colors.
- The `keyframes.pulse-glow` rule in the same file — same story.
- [`src/App.tsx`](src/App.tsx) — the `<Toaster>` `toastOptions.style` needs raw CSS hex values (can't use Tailwind classes). Keep these in sync.
- [`index.html`](index.html) — if you add a `<meta name="theme-color">`, point it at your new primary.

---

## 2. Copy (EN + FR)

**File:** [`src/translations.ts`](src/translations.ts)

Every user-facing string flows through `translations[language].<section>.<key>`. The template ships with EN and FR — drop or add languages by editing the shape of this object and the `Language` union in [`src/context/LanguageContext.tsx`](src/context/LanguageContext.tsx).

Sections to edit, in priority order:

1. **`hero`** — headline, subheadline, badge, CTA. Most-seen copy on the site.
2. **`benefits.items`** — six benefit cards. Keep titles punchy (2–4 words).
3. **`services.items`** — four services with `features` bullet lists.
4. **`faq.items`** — six Q&A pairs.
5. **`footer`** — tagline, section headings, social aria labels.
6. **`modal`** — the contact form copy.

**Never** remove a key without updating the component that reads it, or the render will throw.

---

## 3. Site identity

**File:** [`src/config/site.ts`](src/config/site.ts)

One file, one source of truth for:

```ts
{
  name: 'Your Company',           // Footer copyright, benefits heading
  domain: 'example.com',          // Footer tagline
  supportEmail: '',               // mailto: links — leave empty to hide
  scheduler: { url: '' },         // Calendly / similar popup — empty = skip
  socials: {
    linkedin: '',                 // Empty string = icon hidden in footer
    twitter: '',
    youtube: '',
  },
  foundedYear: new Date().getFullYear(),
}
```

---

## 4. Logo & favicon

**Files:** [`public/logo.svg`](public/logo.svg), [`public/favicon.svg`](public/favicon.svg)

Drop in your own SVGs with the same filenames and the header + footer pick them up automatically. For a raster logo, swap the path in:

- [`src/components/layout/Header.tsx`](src/components/layout/Header.tsx) — `<img src="/logo.svg" ...>`
- [`src/components/layout/Footer.tsx`](src/components/layout/Footer.tsx) — same

---

## 5. SEO & social share

**File:** [`index.html`](index.html)

Update every meta tag in `<head>`:

- `<title>` — shown in the browser tab and search results.
- `<meta name="description">` — search result snippet.
- Open Graph (`og:title`, `og:description`, `og:url`, `og:image`) — Facebook / LinkedIn previews.
- Twitter (`twitter:title`, `twitter:description`) — X/Twitter previews.

Add a 1200×630 PNG to `public/` and reference it as `og:image` for social shares to look right.

---

## 6. Scheduler / Calendly

**Where:** [`src/config/site.ts`](src/config/site.ts) + [`index.html`](index.html)

1. Set `site.scheduler.url` to your Calendly (or other) URL.
2. If it's Calendly and you want the popup widget, uncomment the two Calendly `<script>` / `<link>` tags in `index.html`.
3. Non-Calendly URLs open in a new tab automatically — no extra config.

Leave `site.scheduler.url` empty to skip the post-submit popup entirely.

---

## 7. Legal pages

**Files:** [`src/pages/PrivacyPolicyPage.tsx`](src/pages/PrivacyPolicyPage.tsx), [`src/pages/TermsOfServicePage.tsx`](src/pages/TermsOfServicePage.tsx)

These ship as **placeholder skeletons**. They are not legal advice. Before launch:

1. Replace the `{{DATE}}` placeholder with a real "Last updated" date.
2. Replace each section with copy drafted or reviewed by a lawyer familiar with the jurisdictions you serve (GDPR, CCPA, PIPEDA, Law 25, etc.).
3. Remove the orange placeholder warning box (`<Placeholder ... />`) once replaced.

---

## 8. Database schema

**Files:** [`supabase/migrations/`](supabase/migrations/)

The template assumes a single `submissions` table. To rename or extend:

1. Update [`20260101000000_create_submissions_table.sql`](supabase/migrations/20260101000000_create_submissions_table.sql).
2. Update the `.from('submissions')` call in [`src/components/PreBookingModal.tsx`](src/components/PreBookingModal.tsx).
3. If you rename the table, also update any Postgres triggers and external integrations (n8n, Zapier, etc.) that reference the old name.

Drop [`20260101000001_create_analytics_events_table.sql`](supabase/migrations/20260101000001_create_analytics_events_table.sql) + [`src/lib/analytics.ts`](src/lib/analytics.ts) if you use a third-party analytics provider instead.

---

## Quick sanity check before launch

- [ ] `src/config/site.ts` filled in (name, domain, emails, socials).
- [ ] `src/translations.ts` replaced with real copy (EN + FR if applicable).
- [ ] Tailwind palette reflects the client brand.
- [ ] Logo + favicon replaced.
- [ ] `index.html` title + meta + OG tags updated.
- [ ] Calendly (or equivalent) URL wired in, scripts uncommented if used.
- [ ] Privacy Policy + Terms of Service replaced with real legal copy.
- [ ] Supabase project created, migrations run, env vars set in Netlify.
- [ ] Submit the contact form end-to-end on the deployed site; verify the row lands in `submissions`.
