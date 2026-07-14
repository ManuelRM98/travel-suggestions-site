import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Hero() {
  const t = useTranslations("hero");
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
      <Image
        src="/images/destinations/hero.jpg"
        alt={t("imageAlt")}
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
      />
      {/* via-stone-950/80 + amber-100 keep the eyebrow ≥4.5:1 against the
          lightest sky pixels behind the text (WCAG 1.4.3). */}
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/80 to-stone-950/50" />
      <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-100">
          {t("eyebrow")}
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {t("title")}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-stone-100">
          {t("subtitle")}
        </p>
        <div className="mt-8">
          <Link
            href="/explore"
            className="inline-block rounded-full bg-amber-400 px-7 py-3 font-semibold text-stone-950 shadow-lg transition-colors hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            {t("exploreCta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
