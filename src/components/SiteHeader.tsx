import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function SiteHeader() {
  const t = useTranslations("header");
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-white/90 backdrop-blur">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-emerald-900 focus:px-4 focus:py-2 focus:text-white"
      >
        {t("skipToContent")}
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
        <Link
          href="/"
          className="whitespace-nowrap font-bold tracking-tight text-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          <span className="sm:hidden">{t("brandShort")}</span>
          <span className="hidden sm:inline">{t("brand")}</span>
        </Link>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-4">
          <nav aria-label={t("nav.label")} className="hidden items-center gap-1 sm:flex">
            <Link
              href="/"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-100 hover:text-stone-900"
            >
              {t("nav.home")}
            </Link>
            <Link
              href="/explore"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-100 hover:text-stone-900"
            >
              {t("nav.explore")}
            </Link>
          </nav>
          <LanguageSwitcher />
          <Link
            href="/#sign-up"
            className="whitespace-nowrap rounded-full bg-emerald-900 px-2.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:px-4"
          >
            {t("signUp")}
          </Link>
        </div>
      </div>
    </header>
  );
}
