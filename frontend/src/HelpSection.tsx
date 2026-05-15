import type { Language } from "./App";
import { t } from "./i18n/translations";

type Props = {
  language: Language;
};

export const HelpSection = ({ language }: Props): JSX.Element => {
  const tr = t(language);

  return (
    <section className="flex h-full w-[764px] flex-col gap-5 overflow-y-auto rounded-[28px] border border-border bg-surface p-6">
      <header>
        <h2 className="text-2xl font-semibold">{tr.helpAndSupport}</h2>
        <p className="mt-2 text-sm text-text-secondary">{tr.helpAndSupportSubtitle}</p>
      </header>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-text-secondary">
          {tr.freeLegalHelplines}
        </h3>
        {tr.helplines.map((h) => (
          <div
            key={h.name}
            className="flex items-center justify-between rounded-[18px] border border-border bg-surface p-4"
          >
            <div>
              <p className="text-sm font-semibold">{h.name}</p>
              <p className="mt-0.5 text-[11px] text-text-secondary">{h.detail}</p>
            </div>
            <a
              href={`tel:${h.number.replace(/[^0-9]/g, "")}`}
              className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white"
            >
              📞 {h.number}
            </a>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-text-secondary">
          {tr.howToUseTitle}
        </h3>
        <div className="rounded-[18px] border border-border bg-surface p-4 space-y-2">
          {tr.howToUseTips.map((tip, i) => (
            <div key={i} className="flex gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-light-green text-[11px] font-semibold text-primary-dark">
                {i + 1}
              </span>
              <p className="text-sm text-text-primary">{tip}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-text-secondary">
          {tr.faqTitle}
        </h3>
        {tr.faqs.map((faq) => (
          <div key={faq.q} className="rounded-[18px] border border-border bg-surface p-4">
            <p className="text-sm font-semibold">{faq.q}</p>
            <p className="mt-2 text-xs leading-5 text-text-secondary">{faq.a}</p>
          </div>
        ))}
      </section>
    </section>
  );
};
