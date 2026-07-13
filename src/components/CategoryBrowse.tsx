import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  getActivityCategories,
  getRegionCategories,
  getRegionImage,
} from "@/lib/destinations";
import { CategoryTile } from "@/components/CategoryTile";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function CategoryBrowse() {
  const t = useTranslations();
  const regions = getRegionCategories();
  const activities = getActivityCategories();
  return (
    <div className="bg-emerald-950/[.03]">
      <section
        aria-labelledby="regions-heading"
        className="mx-auto max-w-6xl px-6 pt-16 sm:pt-20"
      >
        <SectionHeader
          id="regions-heading"
          title={t("regions.title")}
          subtitle={t("regions.subtitle")}
        />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {regions.map((region) => (
            <li key={region.slug}>
              <CategoryTile
                label={t(`regions.${region.slug}`)}
                href={{ pathname: "/explore", query: { region: region.slug } }}
                image={getRegionImage(region.slug)}
              />
            </li>
          ))}
        </ul>
      </section>
      <section
        aria-labelledby="activities-heading"
        className="mx-auto max-w-6xl px-6 py-16 sm:py-20"
      >
        <SectionHeader
          id="activities-heading"
          title={t("activities.title")}
          subtitle={t("activities.subtitle")}
        />
        <ul className="flex flex-wrap gap-3">
          {activities.map((activity) => (
            <li key={activity.slug}>
              <Link
                href={{ pathname: "/explore", query: { activity: activity.slug } }}
                className="inline-block rounded-full border border-emerald-800/30 bg-white px-5 py-2.5 font-medium text-emerald-900 transition-colors hover:border-emerald-800 hover:bg-emerald-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                {t(`activities.${activity.slug}`)}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
