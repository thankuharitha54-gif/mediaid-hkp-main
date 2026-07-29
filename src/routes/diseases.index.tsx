import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { DISEASES } from "@/data/content";
import { useI18n, pick } from "@/lib/i18n";
import { GuideIcon } from "@/components/GuideIcon";

export const Route = createFileRoute("/diseases/")({
  head: () => ({
    meta: [
      { title: "Disease Information Library — MediAid+" },
      {
        name: "description",
        content:
          "Clear guides on dengue, malaria, diabetes, hypertension, asthma, tuberculosis and more, in English, Malayalam and Hindi.",
      },
      { property: "og:title", content: "Disease Information Library — MediAid+" },
      {
        property: "og:description",
        content: "Symptoms, causes, treatment, prevention and diet for common diseases.",
      },
    ],
  }),
  component: DiseasesPage,
});

function DiseasesPage() {
  const { t, lang } = useI18n();
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-teal">
        {t("common_diseases")}
      </p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
        {t("all_diseases")}
      </h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{t("disclaimer")}</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DISEASES.map((d) => (
          <Link
            key={d.slug}
            to="/diseases/$slug"
            params={{ slug: d.slug }}
            className="group rounded-3xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal/10 text-teal">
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
    </div>
  );
}
