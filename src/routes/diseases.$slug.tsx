import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, HeartPulse, Activity, Pill, ShieldCheck, Apple } from "lucide-react";
import { findDisease } from "@/data/content";
import { useI18n, pick } from "@/lib/i18n";
import { HospitalFinder } from "@/components/HospitalFinder";
import { GuideIcon } from "@/components/GuideIcon";

export const Route = createFileRoute("/diseases/$slug")({
  loader: ({ params }) => {
    const disease = findDisease(params.slug);
    if (!disease) throw notFound();
    return { disease };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Disease not found — MediAid+" }, { name: "robots", content: "noindex" }],
      };
    }
    const name = loaderData.disease.name.en;
    const desc = loaderData.disease.summary.en;
    return {
      meta: [
        { title: `${name} — Disease Guide — MediAid+` },
        { name: "description", content: desc },
        { property: "og:title", content: `${name} — MediAid+` },
        { property: "og:description", content: desc },
      ],
    };
  },
  component: DiseaseDetail,
});

function DiseaseDetail() {
  const { disease } = Route.useLoaderData();
  const { t, lang } = useI18n();

  const sections: { title: string; icon: React.ReactNode; items: string[] }[] = [
    {
      title: t("symptoms"),
      icon: <HeartPulse className="h-5 w-5 text-primary" />,
      items: disease.symptoms,
    },
    {
      title: t("causes"),
      icon: <Activity className="h-5 w-5 text-amber-500" />,
      items: disease.causes,
    },
    {
      title: t("treatment"),
      icon: <Pill className="h-5 w-5 text-emergency" />,
      items: disease.treatment,
    },
    {
      title: t("prevention"),
      icon: <ShieldCheck className="h-5 w-5 text-teal" />,
      items: disease.prevention,
    },
    { title: t("diet"), icon: <Apple className="h-5 w-5 text-teal" />, items: disease.diet },
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        to="/diseases"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> {t("back")}
      </Link>

      <header className="mt-6 flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-teal/15 to-primary/15 text-teal">
          <GuideIcon slug={disease.slug} className="h-8 w-8" />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {pick(disease.name, lang)}
          </h1>
          <p className="mt-2 text-muted-foreground">{pick(disease.summary, lang)}</p>
        </div>
      </header>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {sections.map((s) => (
          <section key={s.title} className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              {s.icon} {s.title}
            </h2>
            <ul className="mt-3 space-y-2">
              {s.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <HospitalFinder condition={disease.slug} conditionLabel={pick(disease.name, lang)} />

      <p className="mt-8 rounded-2xl border border-border bg-secondary/40 p-4 text-xs text-muted-foreground">
        {t("disclaimer")}
      </p>
    </article>
  );
}
