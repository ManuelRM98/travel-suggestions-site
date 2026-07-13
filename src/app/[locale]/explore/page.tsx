import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "explore" });
  return {
    title: t("title"),
    description: t("metaDescription"),
    // Thin "coming soon" placeholder (FR-1.1c) — keep it out of the index
    // until the real explore view lands.
    robots: { index: false, follow: true },
    alternates: {
      canonical: `/${locale}/explore`,
      languages: {
        en: "/en/explore",
        es: "/es/explore",
        "x-default": "/explore",
      },
    },
    openGraph: {
      title: t("title"),
      description: t("metaDescription"),
      type: "website",
      locale: locale === "es" ? "es_CO" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_CO",
      images: [{ url: "/images/destinations/hero.jpg" }],
    },
  };
}

/**
 * Placeholder target for category entry points and destination cards
 * (FR-1.1c allows placeholder routes). The real explore view arrives in a
 * later phase (spec §4.1 FR-1.2).
 */
export default async function ExplorePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("explore");
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center sm:py-32">
      <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-4 text-lg text-stone-600">{t("comingSoon")}</p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-emerald-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        {t("backHome")}
      </Link>
    </section>
  );
}
