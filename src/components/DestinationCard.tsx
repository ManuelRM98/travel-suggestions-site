import Image from "next/image";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RatingStars } from "@/components/ui/RatingStars";
import type { Destination, Locale } from "@/lib/types";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations();
  const format = useFormatter();
  const rating = format.number(destination.avgRating, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={destination.coverImage}
          alt={destination.coverImageAlt[locale]}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="text-lg font-semibold text-stone-900">
          <Link
            href={{ pathname: "/explore", query: { destination: destination.slug } }}
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-emerald-700"
          >
            {destination.name}
          </Link>
        </h3>
        <p className="text-sm text-stone-600">
          {t(`regions.${destination.region}`)} · {destination.department}
        </p>
        <p className="mt-auto flex items-center gap-2 pt-1 text-sm text-stone-700">
          <RatingStars
            rating={destination.avgRating}
            label={t("featured.ratingLabel", { rating })}
          />
          <span aria-hidden="true" className="font-medium">
            {rating}
          </span>
          <span className="text-stone-500">
            {t("featured.reviews", { count: destination.reviewCount })}
          </span>
        </p>
      </div>
    </article>
  );
}
