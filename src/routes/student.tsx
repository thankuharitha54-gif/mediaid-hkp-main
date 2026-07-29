import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, BookOpen, HeartPulse, PawPrint, ShieldCheck, Stethoscope } from "lucide-react";
import { DISEASES, EMERGENCIES, MYTHS } from "@/data/content";
import { pick, useI18n } from "@/lib/i18n";
import { GuideIcon } from "@/components/GuideIcon";

export const Route = createFileRoute("/student")({
  head: () => ({
    meta: [
      { title: "Student Field — MediAid+" },
      {
        name: "description",
        content:
          "A student learning library for human diseases, first aid, animal bites and health awareness.",
      },
    ],
  }),
  component: StudentField,
});

function StudentField() {
  const { lang } = useI18n();
  const animalBites = EMERGENCIES.filter(
    (guide) => guide.slug === "snake-bite" || guide.slug === "dog-bite",
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <header className="rounded-3xl bg-gradient-to-br from-primary to-teal p-8 text-primary-foreground shadow-md sm:p-10">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary-foreground/80">
          <BookOpen className="h-4 w-4" /> Student Field
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Learn health and first aid with confidence
        </h1>
        <p className="mt-4 max-w-3xl text-primary-foreground/90">
          Explore human diseases, first-aid responses, animal-bite safety and everyday health
          awareness. Each topic includes the key facts students need and links to its full guide.
        </p>
      </header>

      <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StudyPath
          icon={<Activity />}
          title="Human Diseases"
          text={`${DISEASES.length} disease lessons with symptoms, causes, treatment, prevention and diet.`}
          href="#diseases"
        />
        <StudyPath
          icon={<HeartPulse />}
          title="First Aid"
          text={`${EMERGENCIES.length} incident guides with step-by-step actions, do's and don'ts.`}
          href="#first-aid"
        />
        <StudyPath
          icon={<PawPrint />}
          title="Animal Bites"
          text="Snake-bite and dog-bite first aid, urgent warning signs and hospital guidance."
          href="#animal-bites"
        />
        <StudyPath
          icon={<ShieldCheck />}
          title="Health Awareness"
          text="Review common myths, facts and practical prevention habits."
          href="#awareness"
        />
      </section>

      <section id="diseases" className="mt-16 scroll-mt-24">
        <SectionTitle
          icon={<Stethoscope className="h-6 w-6" />}
          title="Human Diseases"
          subtitle="Study the important details for each condition."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {DISEASES.map((disease) => (
            <details
              key={disease.slug}
              className="group rounded-3xl border border-border bg-card p-6 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal/10 text-teal">
                  <GuideIcon slug={disease.slug} className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-bold">
                    {pick(disease.name, lang)}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {pick(disease.summary, lang)}
                  </span>
                </span>
                <span className="text-sm font-semibold text-primary group-open:hidden">Study</span>
                <span className="hidden text-sm font-semibold text-primary group-open:inline">
                  Close
                </span>
              </summary>
              <div className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
                <LessonList title="Symptoms" items={disease.symptoms} />
                <LessonList title="Treatment" items={disease.treatment} />
                <LessonList title="Prevention" items={disease.prevention} />
                <LessonList title="Healthy diet" items={disease.diet} />
              </div>
              <Link
                to="/diseases/$slug"
                params={{ slug: disease.slug }}
                className="mt-5 inline-flex text-sm font-semibold text-primary hover:underline"
              >
                Open complete disease guide →
              </Link>
            </details>
          ))}
        </div>
      </section>

      <section id="first-aid" className="mt-16 scroll-mt-24">
        <SectionTitle
          icon={<HeartPulse className="h-6 w-6" />}
          title="First Aid"
          subtitle="Learn the safe first response for common emergencies."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {EMERGENCIES.map((guide) => (
            <details
              key={guide.slug}
              className="group rounded-3xl border border-border bg-card p-6 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emergency/10 text-emergency">
                  <GuideIcon slug={guide.slug} className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-bold">
                    {pick(guide.name, lang)}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {pick(guide.summary, lang)}
                  </span>
                </span>
                <span className="text-sm font-semibold text-primary group-open:hidden">Learn</span>
                <span className="hidden text-sm font-semibold text-primary group-open:inline">
                  Close
                </span>
              </summary>
              <div className="mt-5 border-t border-border pt-5">
                <h3 className="font-semibold">First-aid steps</h3>
                <ol className="mt-3 space-y-2">
                  {guide.steps.map((step, index) => (
                    <li key={step} className="flex gap-3 text-sm">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <LessonList title="Do" items={guide.do} />
                  <LessonList title="Do not" items={guide.dont} />
                </div>
              </div>
              <Link
                to="/emergencies/$slug"
                params={{ slug: guide.slug }}
                className="mt-5 inline-flex text-sm font-semibold text-primary hover:underline"
              >
                Open complete first-aid guide →
              </Link>
            </details>
          ))}
        </div>
      </section>

      <section id="animal-bites" className="mt-16 scroll-mt-24">
        <SectionTitle
          icon={<PawPrint className="h-6 w-6" />}
          title="Animal Bites"
          subtitle="These cases need urgent, professional assessment."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {animalBites.map((guide) => (
            <article
              key={guide.slug}
              className="rounded-3xl border border-emergency/30 bg-emergency/5 p-6"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emergency/10 text-emergency">
                  <GuideIcon slug={guide.slug} className="h-6 w-6" />
                </span>
                <h3 className="font-display text-xl font-bold">{pick(guide.name, lang)}</h3>
              </div>
              <p className="mt-3 text-sm">{pick(guide.summary, lang)}</p>
              <Link
                to="/emergencies/$slug"
                params={{ slug: guide.slug }}
                className="mt-4 inline-flex text-sm font-semibold text-emergency hover:underline"
              >
                Review urgent first aid →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="awareness" className="mt-16 scroll-mt-24">
        <SectionTitle
          icon={<ShieldCheck className="h-6 w-6" />}
          title="Health Awareness"
          subtitle="Replace harmful myths with safe, evidence-based habits."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {MYTHS.map((myth) => (
            <article
              key={pick(myth.topic, "en")}
              className="rounded-3xl border border-border bg-card p-6 shadow-sm"
            >
              <h3 className="font-display text-lg font-bold">{pick(myth.topic, lang)}</h3>
              <p className="mt-3 rounded-xl bg-emergency/5 p-3 text-sm">
                <strong className="text-emergency">Myth: </strong>
                {pick(myth.myth, lang)}
              </p>
              <p className="mt-3 rounded-xl bg-teal/5 p-3 text-sm">
                <strong className="text-teal">Fact: </strong>
                {pick(myth.fact, lang)}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function StudyPath({
  icon,
  title,
  text,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="rounded-3xl border border-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
        {icon}
      </span>
      <h2 className="mt-4 font-display text-lg font-bold">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{text}</p>
    </a>
  );
}

function SectionTitle({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-6">
      <h2 className="flex items-center gap-2 font-display text-3xl font-bold tracking-tight">
        {icon} {title}
      </h2>
      <p className="mt-2 text-muted-foreground">{subtitle}</p>
    </div>
  );
}

function LessonList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-primary">{title}</h3>
      <ul className="mt-2 space-y-1.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
