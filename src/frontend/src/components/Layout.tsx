import { useLanguage } from "@/contexts/LanguageContext";
import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Brain, Home, Languages, Menu, X } from "lucide-react";
import { useState } from "react";

export function Layout({ children }: { children: React.ReactNode }) {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { t, lang, toggleLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: "/", labelKey: "navHome" as const, icon: Home },
    { to: "/study", labelKey: "navStudy" as const, icon: BookOpen },
    { to: "/quiz", labelKey: "navQuiz" as const, icon: Brain },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-card sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-xs transition-smooth group-hover:scale-105 shrink-0">
              <BookOpen className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-foreground text-base tracking-tight">
                ECO12(2083)
              </span>
              <span className="text-muted-foreground text-[10px] font-body">
                {t("siteTagline")}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map(({ to, labelKey, icon: Icon }) => {
              const isActive = currentPath === to;
              return (
                <Link
                  key={to}
                  to={to}
                  data-ocid={`nav-${labelKey}`}
                  className={[
                    "flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-smooth",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                  ].join(" ")}
                >
                  <Icon className="w-4 h-4" />
                  <span>{t(labelKey)}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t("langToggleLabel")}
              data-ocid="lang-toggle"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-semibold hover:bg-primary/10 transition-smooth shrink-0"
            >
              <Languages className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === "en" ? "नेपाली" : "English"}</span>
            </button>

            {/* Hamburger (mobile) */}
            <button
              type="button"
              className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-smooth"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              data-ocid="mobile-menu-toggle"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-card px-4 py-3 space-y-1">
            {navLinks.map(({ to, labelKey, icon: Icon }) => {
              const isActive = currentPath === to;
              return (
                <Link
                  key={to}
                  to={to}
                  data-ocid={`mobile-nav-${labelKey}`}
                  onClick={() => setMobileOpen(false)}
                  className={[
                    "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                  ].join(" ")}
                >
                  <Icon className="w-4 h-4" />
                  {t(labelKey)}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 bg-background">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-auto">
        <div className="container max-w-6xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
          <span className="font-body text-center sm:text-left">
            © {new Date().getFullYear()} {t("footerCopy")}
          </span>
          <span>
            {t("footerBuiltWith")}{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline transition-smooth"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
