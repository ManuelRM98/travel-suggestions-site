import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function SiteFooter() {
  const t = useTranslations("footer");
  const tHeader = useTranslations("header");
  return (
    <footer className="bg-stone-950 text-stone-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-bold text-white">{tHeader("brand")}</p>
          <p className="mt-1 text-sm">{t("tagline")}</p>
        </div>
        <nav aria-label={t("explore")}>
          <Link
            href="/explore"
            className="inline-block py-2 text-sm font-medium text-stone-200 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            {t("explore")}
          </Link>
        </nav>
      </div>
      <div className="border-t border-stone-800">
        <p className="mx-auto max-w-6xl px-6 py-4 text-xs text-stone-400">
          {/* Baked in at build time (pages are SSG) — refreshes on deploy. */}
          {t("copyright", { year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  );
}
