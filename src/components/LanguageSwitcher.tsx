"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function LanguageSwitcher() {
  const locale = useLocale();
  // Preserves the pathname only; query strings are dropped on switch. Fine
  // while /explore ignores its params — revisit when real filters land
  // (useSearchParams would force a Suspense fallback into the static HTML).
  const pathname = usePathname();
  const t = useTranslations("header.languageSwitcher");
  return (
    <nav aria-label={t("label")} className="flex items-center gap-1 text-sm">
      {routing.locales.map((candidate) => (
        <Link
          key={candidate}
          href={pathname}
          locale={candidate}
          aria-current={candidate === locale ? "true" : undefined}
          className={
            candidate === locale
              ? "rounded-full bg-emerald-900 px-2.5 py-1.5 font-semibold text-white sm:px-3"
              : "rounded-full px-2.5 py-1.5 font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:px-3"
          }
        >
          {/* Compact codes on phones so the ES header fits at 360px. */}
          <span className="uppercase sm:hidden" aria-hidden="true">
            {candidate}
          </span>
          <span className="sr-only sm:not-sr-only">{t(candidate)}</span>
        </Link>
      ))}
    </nav>
  );
}
