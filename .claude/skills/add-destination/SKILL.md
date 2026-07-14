---
name: add-destination
description: Add a new destination to the catalog with correctly-shaped data, EN/ES copy, and a free-license photo with attribution. Use whenever seeding or adding destinations.
---

# Add a destination

Adds one destination to `src/data/destinations.ts` plus its cover image.
Content quality rules live with the `content-curator` agent — delegate to it
for batches; follow this checklist for a single addition.

## 1. Data entry (`src/data/destinations.ts`)

Append a `Destination` object (typed in `src/lib/types.ts`, mirrors spec §6.3):

- `id`: UUID; follow the existing `d3b07384-00NN-...` pattern (increment NN).
- `name`: display name (locale-neutral proper noun).
- `slug`: kebab-case, unique, ASCII (no accents: `cano-cristales`).
- `region`: one of `caribbean | andean | pacific | orinoco | amazon | insular`
  — must be factually correct for the place.
- `department`: correct Colombian department (verify; e.g. Tayrona →
  "Magdalena").
- `coverImage`: `/images/destinations/<slug>.jpg`.
- `coverImageAlt`: `{ en, es }` — describes the actual photo.
- `tags`: subset of the activity vocabulary in `src/lib/types.ts`
  (`ACTIVITIES`). Extend the vocabulary only deliberately: adding an activity
  means updating `ACTIVITIES`, both message files (`activities.<slug>`), and
  reviewing filters.
- `description`: `{ en, es }`, 1–2 sentences each, natural in both languages.
- `avgRating` (one decimal) and `reviewCount`: plausible mock values.

## 2. Image

```bash
node scripts/fetch-image.mjs "<search query>" public/images/destinations/<slug>.jpg
```

- Wikimedia Commons, free licenses only (the script filters CC0/CC BY/
  CC BY-SA/PD, landscape JPEGs ≥1000px).
- **Read the downloaded file and look at it.** Reject: wrong subject, blurry,
  satellite/aerial map views, event photos, watermarks, extreme panoramas
  (bad crop in 4:3 cards). Retry with a different query or result index
  (third arg).
- Append the attribution row (file, source link, author, license) to
  `public/images/ATTRIBUTION.md`. CC BY-SA requires this.

## 3. Verify

- `npm run build` passes.
- The new card renders on `/en` and `/es` if it lands in the featured six
  (top by rating, then review count — see `src/lib/destinations.ts`).
- Run the `i18n-checker` agent if you touched message files.
