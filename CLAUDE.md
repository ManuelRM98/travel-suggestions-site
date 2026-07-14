@AGENTS.md

# Colombia Travel Companion — frontend

Guest-facing destination-discovery site for Colombia. This iteration is the
**home page only**: no auth, no backend, no API routes (see
`docs/main-webpage-requirements.md`; full product spec in
`docs/Colombia_Travel_Companion_Spec.docx`).

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4
- next-intl v4 — bilingual EN/ES with `/en` + `/es` locale-prefixed routes
- Static mock data standing in for the future `GET /destinations` API

## Commands

- `npm run dev` — dev server (Turbopack) at http://localhost:3000
- `npm run build` — production build; both locales must prerender statically
- `npm run lint` — ESLint

## Conventions

- **Data seam**: components read catalog data ONLY through
  `src/lib/destinations.ts` — never import from `src/data/*` directly. That
  accessor is the future API swap point.
- **All UI copy lives in `messages/en.json` / `messages/es.json`** (keep keys in
  sync). Destination *content* (descriptions, alt text) lives in
  `src/data/destinations.ts` as `LocalizedText` (`{ en, es }`).
- Components stay presentational; server components by default (only
  `LanguageSwitcher` is a client component — keep client JS minimal).
- New destination photos: use `scripts/fetch-image.mjs` (Wikimedia Commons,
  free licenses only) and record attribution in `public/images/ATTRIBUTION.md`.
- Reference requirement IDs (FR-x.y) from the docs in commits and PRs.
- Next 16: `src/proxy.ts` (not middleware.ts); `params` is a Promise; read
  `node_modules/next/dist/docs/` before assuming API shapes.

## Review workflow (subagents in .claude/agents/)

After implementing a feature, run in this order:
1. `qa-reviewer` + `i18n-checker` (code-level, parallel)
2. Fix findings, then `a11y-auditor`, `design-reviewer`, `seo-auditor`,
   `perf-auditor` (need the running app, parallel)
3. `web-verifier` gates: walks the acceptance checklist
   (`docs/main-webpage-requirements.md` §6) item by item. Nothing merges with
   a failing item.

`content-curator` writes/fact-checks destination data and sources images.
Use the `add-destination` skill when seeding new destinations.
