import { ACTIVITIES, REGIONS, type Category } from "@/lib/types";

/**
 * The controlled category vocabulary (spec §6.4, §12).
 * Display labels live in `messages/{locale}.json` under `regions.*` and
 * `activities.*` so all user-facing copy stays in the message catalogs.
 */
export const categories: Category[] = [
  ...REGIONS.map((slug): Category => ({ slug, type: "region" })),
  ...ACTIVITIES.map((slug): Category => ({ slug, type: "activity" })),
];
