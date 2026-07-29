import { createFileRoute } from "@tanstack/react-router";
import { Ambulance, Shield, Flame, FlaskConical, HeartHandshake, Baby, Phone, MessageSquare, PhoneCall } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useI18n, type TranslationKey } from "@/lib/i18n";

export const Route = createFileRoute("/contacts")({
  head: () => ({
    meta: [
      { title: "Emergency Contacts — MediAid+" },
      { name: "description", content: "One-tap dial for India's official emergency numbers: ambulance 108, police 100, fire 101, poison control, women and child helplines." },
      { property: "og:title", content: "Emergency Contacts — MediAid+" },
      { property: "og:description", content: "One-tap dial for India's official emergency helplines. 24/7 toll-free." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactsPage,
});

type Contact = {
  key: TranslationKey;
  descKey: TranslationKey;
  number: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: "emergency" | "primary" | "secondary" | "accent";
  sms?: boolean;
};

const CONTACTS: Contact[] = [
  { key: "ambulance", descKey: "contact_ambulance_desc", number: "108", icon: Ambulance, tone: "emergency" },
  { key: "unified_number", descKey: "contact_unified_desc", number: "112", icon: PhoneCall, tone: "emergency" },
  { key: "police", descKey: "contact_police_desc", number: "100", icon: Shield, tone: "primary" },
  { key: "fire", descKey: "contact_fire_desc", number: "101", icon: Flame, tone: "emergency" },
  { key: "poison", descKey: "contact_poison_desc", number: "1800116117", icon: FlaskConical, tone: "accent" },
  { key: "women", descKey: "contact_women_desc", number: "1091", icon: HeartHandshake, tone: "accent", sms: true },
  { key: "child", descKey: "contact_child_desc", number: "1098", icon: Baby, tone: "secondary", sms: true },
];

const toneMap: Record<Contact["tone"], string> = {
  emergency: "bg-emergency text-emergency-foreground",
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  accent: "gradient-medical text-primary-foreground",
};

function ContactsPage() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-10 pb-6">
          <p className="text-sm font-medium text-primary">{t("footer_help")}</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mt-2">
            {t("contacts_title")}
          </h1>
          <p className="mt-3 max-w-2xl text-foreground/70">{t("contacts_sub")}</p>
        </section>

        <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CONTACTS.map((c) => {
              const Icon = c.icon;
              return (
                <article
                  key={c.key + c.number}
                  className="rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col gap-4 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className={`grid h-12 w-12 place-items-center rounded-xl ${toneMap[c.tone]} shadow-sm`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-display text-3xl font-bold tracking-tight tabular-nums">
                      {c.number}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-semibold text-lg">{t(c.key)}</h2>
                    <p className="mt-1 text-sm text-foreground/70">{t(c.descKey)}</p>
                  </div>
                  <div className="mt-auto flex gap-2">
                    <a
                      href={`tel:${c.number}`}
                      className={`flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-xl font-semibold text-sm shadow-sm hover:brightness-110 transition ${toneMap[c.tone]}`}
                      aria-label={`${t(c.key)}: ${t("contacts_call")} ${c.number}`}
                    >
                      <Phone className="h-4 w-4" />
                      {t("contacts_call")}
                    </a>
                    {c.sms && (
                      <a
                        href={`sms:${c.number}`}
                        className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl border border-border bg-background text-sm font-semibold hover:bg-accent transition"
                        aria-label={`${t(c.key)}: ${t("contacts_text")}`}
                      >
                        <MessageSquare className="h-4 w-4" />
                        {t("contacts_text")}
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-8 text-xs text-foreground/60 text-center max-w-2xl mx-auto">
            {t("contacts_note")} {t("disclaimer")}
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}