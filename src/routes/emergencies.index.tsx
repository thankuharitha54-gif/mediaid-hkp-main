import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { EMERGENCIES } from "@/data/content";
import { useI18n, pick } from "@/lib/i18n";
import { GuideIcon } from "@/components/GuideIcon";

export const Route = createFileRoute("/emergencies/")({
  head: () => ({
    meta: [
      { title: "Emergency First-Aid Guides — MediAid+" },
      {
        name: "description",
        content:
          "Verified step-by-step first-aid for snake bites, dog bites, burns, heart attack, stroke, choking, CPR and more.",
      },
      { property: "og:title", content: "Emergency First-Aid Guides — MediAid+" },
      {
        property: "og:description",
        content: "Clear, WHO-aligned first-aid steps for common medical emergencies.",
      },
    ],
  }),
  component: EmergenciesPage,
});

const LEVEL_STYLES: Record<string, string> = {
  critical: "bg-emergency/10 text-emergency ring-1 ring-emergency/30",
  high: "bg-amber-500/10 text-amber-600 ring-1 ring-amber-500/30 dark:text-amber-400",
  moderate: "bg-teal/10 text-teal ring-1 ring-teal/30",
};

function EmergenciesPage() {
  const { t, lang } = useI18n();
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
        {t("quick_access")}
      </p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
        {t("all_emergencies")}
      </h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{t("disclaimer")}</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EMERGENCIES.map((e) => (
          <Link
            key={e.slug}
            to="/emergencies/$slug"
            params={{ slug: e.slug }}
            className="group rounded-3xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${LEVEL_STYLES[e.level]}`}
              >
                {e.level}
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                <GuideIcon slug={e.slug} className="h-6 w-6" />
              </span>
            </div>
            <h3 className="mt-4 font-display text-xl font-bold">{pick(e.name, lang)}</h3>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
              {pick(e.summary, lang)}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary">
              {t("read_more")} <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
