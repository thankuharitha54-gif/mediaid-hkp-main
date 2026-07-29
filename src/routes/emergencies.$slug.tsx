import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, AlertTriangle, CheckCircle2, XCircle, HeartPulse } from "lucide-react";
import { findEmergency } from "@/data/content";
import { useI18n, pick } from "@/lib/i18n";
import { AmbulanceDriverSelect } from "@/components/AmbulanceDriverSelect";
import { HospitalFinder } from "@/components/HospitalFinder";
import { GuideIcon } from "@/components/GuideIcon";

export const Route = createFileRoute("/emergencies/$slug")({
  loader: ({ params }) => {
    const guide = findEmergency(params.slug);
    if (!guide) throw notFound();
    return { guide };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Emergency not found — MediAid+" }, { name: "robots", content: "noindex" }],
      };
    }
    const name = loaderData.guide.name.en;
    const desc = loaderData.guide.summary.en;
    return {
      meta: [
        { title: `${name} — First-Aid Guide — MediAid+` },
        { name: "description", content: desc },
        { property: "og:title", content: `${name} — MediAid+` },
        { property: "og:description", content: desc },
      ],
    };
  },
  component: EmergencyDetail,
});

const LEVEL_STYLES: Record<string, string> = {
  critical: "bg-emergency/10 text-emergency ring-1 ring-emergency/30",
  high: "bg-amber-500/10 text-amber-600 ring-1 ring-amber-500/30 dark:text-amber-400",
  moderate: "bg-teal/10 text-teal ring-1 ring-teal/30",
};

function EmergencyDetail() {
  const { guide } = Route.useLoaderData();
  const { t, lang } = useI18n();

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        to="/emergencies"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> {t("back")}
      </Link>

      <header className="mt-6 flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary/15 to-teal/15 text-primary">
          <GuideIcon slug={guide.slug} className="h-8 w-8" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${LEVEL_STYLES[guide.level]}`}
            >
              {t("level")}: {guide.level}
            </span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {pick(guide.name, lang)}
          </h1>
          <p className="mt-2 text-muted-foreground">{pick(guide.summary, lang)}</p>
        </div>
        <AmbulanceDriverSelect compact />
      </header>

      <Section
        title={t("symptoms")}
        icon={<HeartPulse className="h-5 w-5 text-primary" />}
        items={guide.symptoms as string[]}
      />

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Panel
          tone="ok"
          title={t("do")}
          icon={<CheckCircle2 className="h-5 w-5" />}
          items={guide.do as string[]}
        />
        <Panel
          tone="warn"
          title={t("dont")}
          icon={<XCircle className="h-5 w-5" />}
          items={guide.dont as string[]}
        />
      </div>

      <section className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-sm">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
            1
          </span>
          {t("steps")}
        </h2>
        <ol className="mt-4 space-y-3">
          {(guide.steps as string[]).map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-6 rounded-3xl border border-emergency/30 bg-emergency/5 p-6">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-emergency">
          <AlertTriangle className="h-5 w-5" /> {t("danger")}
        </h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {(guide.danger as string[]).map((d, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emergency" />
              {d}
            </li>
          ))}
        </ul>
      </section>

      <Section
        title={t("recovery")}
        icon={<CheckCircle2 className="h-5 w-5 text-teal" />}
        items={guide.recovery as string[]}
      />

      <HospitalFinder
        condition={guide.slug}
        conditionLabel={pick(guide.name, lang)}
        animalBite={guide.slug === "snake-bite" || guide.slug === "dog-bite"}
      />

      <p className="mt-8 rounded-2xl border border-border bg-secondary/40 p-4 text-xs text-muted-foreground">
        {t("disclaimer")}
      </p>
    </article>
  );
}

function Section({
  title,
  icon,
  items,
}: {
  title: string;
  icon: React.ReactNode;
  items: string[];
}) {
  return (
    <section className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-sm">
      <h2 className="flex items-center gap-2 font-display text-xl font-bold">
        {icon} {title}
      </h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {items.map((s, i) => (
          <li key={i} className="flex items-start gap-2 text-sm">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Panel({
  tone,
  title,
  icon,
  items,
}: {
  tone: "ok" | "warn";
  title: string;
  icon: React.ReactNode;
  items: string[];
}) {
  const cls =
    tone === "ok"
      ? "border-teal/30 bg-teal/5 text-teal"
      : "border-emergency/30 bg-emergency/5 text-emergency";
  return (
    <section className={`rounded-3xl border p-6 ${cls}`}>
      <h2 className="flex items-center gap-2 font-display text-lg font-bold">
        {icon} {title}
      </h2>
      <ul className="mt-3 space-y-2">
        {items.map((s, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-foreground">
            <span
              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${tone === "ok" ? "bg-teal" : "bg-emergency"}`}
            />
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}
