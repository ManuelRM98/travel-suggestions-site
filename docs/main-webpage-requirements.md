# Main Webpage (Home / Landing) — Requirements

**Product:** Colombia Travel Companion (working title)
**Source:** `Colombia_Travel_Companion_Spec.docx` v0.1 (July 10, 2026)
**Scope of this document:** the public home/landing page only — **no login, no accounts, and no backend logic** in this iteration.

## 1. Overview & scope

Colombia Travel Companion is a destination-discovery web app: any visitor can browse a curated catalog of Colombian destinations with photos and ratings (spec §1.2). This document covers the first buildable slice — the **home page** a guest sees when landing on the site.

**In scope now**

- A single, guest-facing home/landing page.
- All destination and category content is **hardcoded static data** (local JSON/TS files in the repo), shaped after the spec's `Destination` entity (§6.3: name, slug, region, department, cover image, tags, average rating, review count) so it can be swapped for the real `GET /destinations` API later without reworking components.

**Deferred (do not build yet)**

- Authentication / sign-up / login flows, taste profiles, personalization ("For You"), reviews, favorites, search, explore/browse view, destination detail pages, admin tooling, and any API, database, or server-side business logic (§2.1 items beyond the home page, plus §4.4–4.9).

## 2. Functional requirements

IDs trace to the spec (§4.1, §10.2).

| ID | Requirement |
|----|-------------|
| FR-1.1a | **Hero area**: high-quality imagery with the product's value proposition ("discover great places to visit in Colombia"). |
| FR-1.1b | **Featured / most-loved destinations** section, rendered as cards. Each card shows: cover image, name, region, average rating, and review count (card fields per FR-1.2). |
| FR-1.1c | **Category entry points** for browsing by natural region (Caribbean, Andean, Pacific, Orinoco, Amazon, Insular — §6) and by activity theme (beach, hiking, history, food, ecotourism, …). Links may point to placeholder routes for now. |
| FR-1.1d | **Sign-up call-to-action** (§10.2 Home screen). Visual only in this iteration — no auth behind it. |
| FR-1.4 | The page is **fully usable by guests**: no account, cookie wall, or gated content. |

## 3. UI/UX requirements (§10.1)

- **Mobile-first and fully responsive** — travelers browse primarily on phones; layout must adapt cleanly to phone, tablet, and desktop.
- **Imagery-led** — destinations are sold on photography; use generous, high-quality visuals.
- **Low-friction discovery** — minimal clicks from landing to a compelling destination; the page's primary job is to funnel visitors toward destinations/categories.
- **Consistent components** — build reusable components (card, section header, category tile) as the seed of a shared design system.

## 4. Non-functional requirements (applicable subset of §11)

- **Performance (§11.1):** fast first contentful paint; images optimized and lazy-loaded (use the framework's image component).
- **Accessibility (§11.4):** target WCAG 2.1 AA — sufficient color contrast, full keyboard navigation, alt text on all images, semantic HTML landmarks.
- **SEO (§11.5):** the page is server-rendered (SSR/SSG), with per-page metadata and Open Graph tags. Clean URLs from day one.
- **Security (§11.2):** no secrets or API keys in client code (trivially satisfiable now — keep it that way).

## 5. Technology

Per the spec's recommended stack (§8), trimmed to what this frontend-only iteration needs:

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | **Next.js (App Router) + React + TypeScript** | SSR/SSG gives the strong SEO a discovery site depends on, plus fast first loads and built-in image optimization. |
| Styling | **Tailwind CSS** | Fast iteration toward a polished, consistent, responsive UI. A component library (e.g., shadcn/ui) is optional at this stage. |
| Data | **Static mock data** (`data/destinations.ts` or JSON), typed after the spec's `Destination` entity (§6.3) | Stands in for the future `GET /destinations` endpoint; components consume it through one accessor so the swap is one-file. |
| Hosting (when ready) | Vercel | Low-ops deployment matching the framework. |

**Deferred stack (for context, not this iteration):** Python/FastAPI backend, PostgreSQL with pgvector (or Supabase as BaaS covering DB + auth + storage), managed auth provider, object storage/CDN for images, and Mapbox/Google Maps — all per §8, introduced in later phases.

## 6. Acceptance checklist

- [ ] Home page renders hero, featured destinations, category entry points, and sign-up CTA from static data.
- [ ] Usable end-to-end as a guest; no auth prompts anywhere.
- [ ] Responsive from 360 px phone width through desktop.
- [ ] Images have alt text; page is keyboard-navigable; contrast passes AA.
- [ ] Page is server-rendered with title, description, and Open Graph metadata.
- [ ] No backend code, API routes, or database dependencies in the repo.
