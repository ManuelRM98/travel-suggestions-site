import { useTranslations } from "next-intl";

export function SignUpCta() {
  const t = useTranslations("cta");
  return (
    <section
      id="sign-up"
      aria-labelledby="cta-heading"
      className="bg-emerald-950 text-white"
    >
      <div className="mx-auto max-w-4xl px-6 py-16 text-center sm:py-20">
        <h2 id="cta-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-emerald-100">{t("subtitle")}</p>
        {/* Visual-only in this iteration (FR-1.1d): no auth behind it yet. */}
        <button
          type="button"
          aria-describedby="cta-note"
          className="mt-8 inline-block cursor-not-allowed rounded-full bg-amber-400 px-7 py-3 font-semibold text-stone-950 shadow-lg transition-colors hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
        >
          {t("button")}
        </button>
        <p id="cta-note" className="mt-4 text-sm text-emerald-200/80">
          {t("note")}
        </p>
      </div>
    </section>
  );
}
