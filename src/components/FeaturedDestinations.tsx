import { useTranslations } from "next-intl";
import { getFeaturedDestinations } from "@/lib/destinations";
import { DestinationCard } from "@/components/DestinationCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function FeaturedDestinations() {
  const t = useTranslations("featured");
  const featured = getFeaturedDestinations();
  return (
    <section aria-labelledby="featured-heading" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <SectionHeader id="featured-heading" title={t("title")} subtitle={t("subtitle")} />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((destination) => (
          <li key={destination.id}>
            <DestinationCard destination={destination} />
          </li>
        ))}
      </ul>
    </section>
  );
}
