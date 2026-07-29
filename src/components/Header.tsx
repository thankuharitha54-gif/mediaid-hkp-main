import { Link } from "@tanstack/react-router";
import { Moon, Sun, Heart } from "lucide-react";
import { useI18n, type Lang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

export function Header() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggle } = useTheme();

  const linkProps = {
    activeProps: { className: "text-primary" },
    inactiveProps: { className: "text-foreground/70 hover:text-foreground transition-colors" },
    className: "text-sm font-medium",
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="grid h-9 w-9 place-items-center rounded-xl gradient-medical text-primary-foreground shadow-sm">
            <Heart className="h-5 w-5" fill="currentColor" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">{t("brand")}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/" {...linkProps} activeOptions={{ exact: true }}>
            {t("nav_home")}
          </Link>
          <Link to="/emergencies" {...linkProps}>
            {t("nav_emergencies")}
          </Link>
          <Link to="/diseases" {...linkProps}>
            {t("nav_diseases")}
          </Link>
          <Link to="/student" {...linkProps}>
            Student Field
          </Link>
          <Link to="/contacts" {...linkProps}>
            {t("nav_contacts")}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <select
            aria-label="Language"
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            className="h-9 rounded-lg border border-border bg-card px-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="en">EN</option>
            <option value="ml">ML</option>
            <option value="hi">HI</option>
          </select>
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-card hover:bg-accent transition-colors"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a
            href="tel:108"
            className="hidden sm:inline-flex h-9 items-center gap-2 rounded-lg bg-emergency px-3 text-sm font-semibold text-emergency-foreground shadow-sm hover:brightness-110 transition"
          >
            108
          </a>
        </div>
      </div>
    </header>
  );
}
