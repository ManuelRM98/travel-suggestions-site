import { destinations } from "@/data/destinations";
import { categories } from "@/data/categories";
import type {
  ActivityCategory,
  Destination,
  Region,
  RegionCategory,
} from "@/lib/types";

/**
 * Single data-access seam for the catalog (requirements §5).
 * Today these read static mock data; later they call `GET /destinations`.
 * Components must import from this module, never from `src/data/*` directly.
 */

/** Reserved for the explore view (FR-1.2); unused until that phase. */
export function getAllDestinations(): Destination[] {
  return destinations;
}

const byRating = (a: Destination, b: Destination) =>
  b.avgRating - a.avgRating || b.reviewCount - a.reviewCount;

/** Most-loved destinations for the home page (FR-1.1b): top-rated first. */
export function getFeaturedDestinations(limit = 6): Destination[] {
  return [...destinations].sort(byRating).slice(0, limit);
}

/** Representative photo for a region tile: its top-rated destination's cover. */
export function getRegionImage(region: Region): string {
  const top = destinations.filter((d) => d.region === region).sort(byRating)[0];
  return top?.coverImage ?? "/images/destinations/hero.jpg";
}

export function getRegionCategories(): RegionCategory[] {
  return categories.filter((c): c is RegionCategory => c.type === "region");
}

export function getActivityCategories(): ActivityCategory[] {
  return categories.filter(
    (c): c is ActivityCategory => c.type === "activity",
  );
}
