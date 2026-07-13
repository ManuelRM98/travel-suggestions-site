---
name: verify
description: Verify the app end-to-end - production build, both locales served correctly, acceptance checklist. Use after any nontrivial change to product code.
---

# Verify — Colombia Travel Companion

Exercise the real app, not just the compiler. The `web-verifier` agent runs
this same procedure as the pre-merge gate.

## Procedure

1. **Build**: `npm run build` — must succeed and show `/en`, `/es`,
   `/en/explore`, `/es/explore` as prerendered (● SSG) in the route summary.
2. **Serve**: `npm run start` in the background (port 3000). Wait until
   `curl -s http://localhost:3000/en` returns HTML. (Dev server also works
   for quick loops: `npm run dev`.)
3. **Both locales** (`/en` and `/es`), assert in the server HTML:
   - `html lang="en"` / `html lang="es"`
   - localized `<title>` + meta description + OG tags + hreflang alternates
   - hero h1, ≥6 destination card names, region + activity links,
     sign-up CTA
4. **Links & assets**: every internal href resolves 200 (`/`, `/explore`,
   `/explore?region=…`, `/explore?activity=…`, `/explore?destination=…`);
   every image referenced in `src/data/destinations.ts` and
   `src/components/CategoryBrowse.tsx` exists under `public/`.
5. **Locale switch**: `/` redirects to a locale prefix; the switcher links on
   `/en` point to `/es` (and vice versa) for the same page.
6. **Acceptance checklist**: walk `docs/main-webpage-requirements.md` §6 item
   by item; record pass/fail with one line of evidence each.
7. **Cleanup**: kill the server you started.

## Failure policy

Any checklist FAIL blocks merge. Fix, then re-run from step 1.
