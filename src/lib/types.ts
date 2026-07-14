import type { routing } from "@/i18n/routing";

export type Locale = (typeof routing.locales)[number];

/** Text content that varies per locale (destination copy, alt text). */
export type LocalizedText = Record<Locale, string>;

/** Colombia's six natural regions (spec §6). */
export const REGIONS = [
  "caribbean",
  "andean",
  "pacific",
  "orinoco",
  "amazon",
  "insular",
] as const;

export type Region = (typeof REGIONS)[number];

/** Activity themes — the seed of the controlled tag vocabulary (spec §6.4, §12). */
export const ACTIVITIES = [
  "beach",
  "hiking",
  "history",
  "food",
  "ecotourism",
  "diving",
] as const;

export type Activity = (typeof ACTIVITIES)[number];

/**
 * Shaped after the spec's Destination entity (§6.3), trimmed to the fields
 * the home page needs. Mirrors what `GET /destinations` will return later.
 */
export interface Destination {
  id: string;
  name: string;
  slug: string;
  region: Region;
  department: string;
  coverImage: string;
  coverImageAlt: LocalizedText;
  tags: Activity[];
  description: LocalizedText;
  avgRating: number;
  reviewCount: number;
}

/** Category entry point rendered as a tile (FR-1.1c). */
export type Category =
  | { type: "region"; slug: Region }
  | { type: "activity"; slug: Activity };

export type RegionCategory = Extract<Category, { type: "region" }>;
export type ActivityCategory = Extract<Category, { type: "activity" }>;
