import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, ArrowRight, ShieldCheck, Sparkles, Stethoscope, HeartPulse } from "lucide-react";
import { useMemo, useState } from "react";
import heroImg from "@/assets/hero.jpg";
import { useI18n, pick } from "@/lib/i18n";
import { EMERGENCIES, DISEASES, MYTHS, DAILY_TIP } from "@/data/content";
import { AmbulanceDriverSelect } from "@/components/AmbulanceDriverSelect";
import { GuideIcon } from "@/components/GuideIcon";

export const Route = createFileRoute("/")({
  component: Index,
});

const LEVEL_STYLES: Record<string, string> = {
  critical: "bg-emergency/10 text-emergency ring-1 ring-emergency/30",
  high: "bg-amber-500/10 text-amber-600 ring-1 ring-amber-500/30 dark:text-amber-400",
  moderate: "bg-teal/10 text-teal ring-1 ring-teal/30",
};

function Index() {
  const { t, lang } = useI18n();
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return null;
    const em = EMERGENCIES.filter(
      (e) => pick(e.name, lang).toLowerCase().includes(query) || e.slug.includes(query),
    );
    const di = DISEASES.filter(
      (d) => pick(d.name, lang).toLowerCase().includes(query) || d.slug.includes(query),
    );
    return { em, di };
  }, [q, lang]);

  const quick = EMERGENCIES.slice(0, 6);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-background to-teal/10" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-10 pt-14 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pt-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-teal" /> {t("hero_eyebrow")}
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="block">{t("hero_title_1")}</span>
              <span className="block bg-gradient-to-r from-primary to-teal bg-clip-text text-transparent">
                {t("hero_title_2")}
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              {t("hero_sub")}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-ring">
                <Search className="h-5 w-5 text-muted-foreground" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t("search_placeholder")}
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
              <AmbulanceDriverSelect />
            </div>

            {results && (
              <div className="mt-4 rounded-2xl border border-border bg-card p-4 shadow-sm">
                {results.em.length + results.di.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No matches.</p>
                ) : (
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {results.em.map((e) => (
                      <li key={e.slug}>
                        <Link
                          to="/emergencies/$slug"
                          params={{ slug: e.slug }}
                          className="flex items-center gap-2 rounded-lg p-2 hover:bg-accent"
                        >
                          <GuideIcon slug={e.slug} className="h-5 w-5 text-primary" />
                          <span className="text-sm font-medium">{pick(e.name, lang)}</span>
                          <span className="ml-auto text-xs text-muted-foreground">
                            {t("nav_emergencies")}
                          </span>
                        </Link>
                      </li>
                    ))}
                    {results.di.map((d) => (
                      <li key={d.slug}>
                        <Link
                          to="/diseases/$slug"
                          params={{ slug: d.slug }}
                          className="flex items-center gap-2 rounded-lg p-2 hover:bg-accent"
                        >
                          <GuideIcon slug={d.slug} className="h-5 w-5 text-teal" />
                          <span className="text-sm font-medium">{pick(d.name, lang)}</span>
                          <span className="ml-auto text-xs text-muted-foreground">
                            {t("nav_diseases")}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { k: "stat_guides", v: `${EMERGENCIES.length}+` },
                { k: "stat_diseases", v: `${DISEASES.length}+` },
                { k: "stat_langs", v: "3" },
                { k: "stat_verified", v: "100%" },
              ].map((s) => (
                <div key={s.k} className="rounded-2xl border border-border bg-card px-4 py-3">
                  <dt className="text-xs text-muted-foreground">{t(s.k as never)}</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-foreground">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-[2rem] gradient-medical blur-3xl opacity-20" />
            <img
              src={heroImg}
              alt="MediAid+ healthcare illustration"
              width={1600}
              height={1200}
              className="rounded-[2rem] border border-border bg-card object-contain shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* QUICK EMERGENCY BENTO */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {t("quick_access")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {t("all_emergencies")}
            </h2>
          </div>
          <Link
            to="/emergencies"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            {t("read_more")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid auto-rows-[minmax(140px,auto)] grid-cols-2 gap-4 md:grid-cols-4">
          {quick.map((e, i) => {
            const large = i === 0 || i === 3;
            return (
              <Link
                key={e.slug}
                to="/emergencies/$slug"
                params={{ slug: e.slug }}
                className={`group relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                  large ? "col-span-2 row-span-2 md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-primary/5 to-teal/5" />
                <div className="flex items-start justify-between">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${LEVEL_STYLES[e.level]}`}
                  >
                    {e.level}
                  </span>
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                    <GuideIcon
                      slug={e.slug}
                      className={large ? "h-7 w-7 sm:h-9 sm:w-9" : "h-6 w-6"}
                    />
                  </span>
                </div>
                <h3
                  className={`mt-4 font-display font-bold tracking-tight ${large ? "text-2xl sm:text-3xl" : "text-lg"}`}
                >
                  {pick(e.name, lang)}
                </h3>
                {large && (
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
                    {pick(e.summary, lang)}
                  </p>
                )}
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary">
                  {t("read_more")} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* DISEASES */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal">
              {t("common_diseases")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {t("all_diseases")}
            </h2>
          </div>
          <Link
            to="/diseases"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            {t("read_more")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DISEASES.slice(0, 6).map((d) => (
            <Link
              key={d.slug}
              to="/diseases/$slug"
              params={{ slug: d.slug }}
              className="group rounded-3xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal/10 text-teal">
                  <GuideIcon slug={d.slug} className="h-6 w-6" />
                </span>
                <h3 className="font-display text-lg font-bold">{pick(d.name, lang)}</h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground line-clamp-3">
                {pick(d.summary, lang)}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary">
                {t("read_more")} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* MYTHS + TIP BENTO */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-3xl border border-border gradient-medical p-6 text-primary-foreground shadow-md lg:col-span-1">
            <Sparkles className="h-6 w-6" />
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider opacity-80">
              {t("daily_tip")}
            </p>
            <p className="mt-3 text-lg font-medium leading-snug">{pick(DAILY_TIP, lang)}</p>
          </div>

          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <Stethoscope className="h-5 w-5 text-primary" />
              <h2 className="font-display text-2xl font-bold">{t("myths_facts")}</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {MYTHS.map((m) => (
                <div
                  key={pick(m.topic, "en")}
                  className="rounded-3xl border border-border bg-card p-5 shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {pick(m.topic, lang)}
                  </p>
                  <div className="mt-3 space-y-3">
                    <div className="rounded-xl bg-emergency/5 p-3 ring-1 ring-emergency/20">
                      <p className="text-[11px] font-bold uppercase text-emergency">
                        ❌ {t("myth")}
                      </p>
                      <p className="mt-1 text-sm">{pick(m.myth, lang)}</p>
                    </div>
                    <div className="rounded-xl bg-teal/5 p-3 ring-1 ring-teal/20">
                      <p className="text-[11px] font-bold uppercase text-teal">✅ {t("fact")}</p>
                      <p className="mt-1 text-sm">{pick(m.fact, lang)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-border bg-card p-8 shadow-sm sm:flex-row">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
              <HeartPulse className="h-6 w-6" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold">{t("cta_emergency")}</h3>
              <p className="text-sm text-muted-foreground">{t("disclaimer")}</p>
            </div>
          </div>
          <AmbulanceDriverSelect />
        </div>
      </section>
    </div>
  );
}
