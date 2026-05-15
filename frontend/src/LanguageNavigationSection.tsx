import type { ActiveView, Language } from "./App";
import { t } from "./i18n/translations";
import { navItems } from "./data/content";
import { LogoMark } from "./components/Logo";
import { NavIcon } from "./components/sidebar/NavIcon";

type Props = {
  language: Language;
  onLanguageChange: (language: Language) => void;
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
};

export const LanguageNavigationSection = ({
  language,
  onLanguageChange,
  activeView,
  onViewChange,
}: Props): JSX.Element => {
  const tr = t(language);

  return (
    <aside className="flex h-full w-[240px] flex-col gap-6 rounded-3xl border border-border bg-panel p-4">
      <section className="space-y-2">
        <p className="text-xs text-text-secondary">{tr.languageLabel}</p>
        <div className="flex gap-2">
          <button
            className={[
              "rounded-full px-4 py-2 text-sm font-medium",
              language === "en"
                ? "bg-primary text-white"
                : "border border-border bg-surface text-text-primary",
            ].join(" ")}
            onClick={() => onLanguageChange("en")}
            type="button"
          >
            English
          </button>
          <button
            className={[
              "rounded-full px-4 py-2 text-sm font-medium",
              language === "hi"
                ? "bg-primary text-white"
                : "border border-border bg-surface text-text-primary",
            ].join(" ")}
            onClick={() => onLanguageChange("hi")}
            type="button"
          >
            हिंदी
          </button>
        </div>
      </section>

      <section className="rounded-3xl border border-border bg-surface p-4">
        <div className="mb-3">
          <LogoMark size={40} />
        </div>
        <h1 className="text-lg font-semibold">BhumiRakshak AI</h1>
        <p className="mt-1 text-xs leading-5 text-text-secondary">{tr.appTagline}</p>
      </section>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const label = tr.nav[item.view];
          return (
            <button
              key={item.view}
              onClick={() => onViewChange(item.view)}
              className={[
                "flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm",
                activeView === item.view
                  ? "bg-light-green font-medium text-primary-dark"
                  : "text-text-primary",
              ].join(" ")}
            >
              <NavIcon active={activeView === item.view} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      <section className="mt-auto rounded-2xl border border-border bg-surface p-3">
        <h2 className="text-sm font-medium">{tr.builtForClarity}</h2>
        <p className="mt-1 text-[11px] leading-4 text-text-secondary">{tr.builtForClarityDesc}</p>
      </section>
    </aside>
  );
};
