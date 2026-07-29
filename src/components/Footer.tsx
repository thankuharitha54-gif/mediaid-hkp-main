import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

const NUMBERS = [
  { key: "ambulance", num: "108" },
  { key: "police", num: "100" },
  { key: "fire", num: "101" },
  { key: "women", num: "1091" },
  { key: "child", num: "1098" },
  { key: "poison", num: "1066" },
] as const;

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 border-t border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h4 className="font-display text-lg font-semibold">{t("brand")}</h4>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">{t("tagline")}</p>
            <p className="mt-4 rounded-lg border border-border bg-card p-3 text-xs text-muted-foreground">
              {t("disclaimer")}
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {t("footer_help")}
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {NUMBERS.map((n) => (
                <li key={n.key}>
                  <a
                    href={`tel:${n.num}`}
                    className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 hover:border-primary transition"
                  >
                    <span>{t(n.key as never)}</span>
                    <span className="font-mono font-semibold text-primary">{n.num}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Explore
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/emergencies" className="hover:text-primary">{t("nav_emergencies")}</Link></li>
              <li><Link to="/diseases" className="hover:text-primary">{t("nav_diseases")}</Link></li>
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} MediAid+ · Built for education. Not a substitute for medical care.
        </p>
      </div>
    </footer>
  );
}