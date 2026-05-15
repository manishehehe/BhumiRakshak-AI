import type { Language } from "./App";
import { t } from "./i18n/translations";
import { knowYourRights } from "./data/content";
import type { KnowYourRight } from "./types/ui";

type Props = {
  language: Language;
  onAskAI: (message: string) => void;
};

const RightCard = ({
  right,
  language,
  onAskAI,
  askLabel,
}: {
  right: KnowYourRight;
  language: Language;
  onAskAI: (message: string) => void;
  askLabel: string;
}): JSX.Element => {
  const title = language === "hi" ? right.titleHi : right.title;
  const description = language === "hi" ? right.descriptionHi : right.description;
  const prompt = language === "hi" ? right.askPromptHi : right.askPrompt;

  return (
    <div className="rounded-[20px] border border-border bg-surface p-5">
      <div className="mb-3 flex items-center gap-2">
        <span
          className={[
            "rounded-lg px-2.5 py-1 text-[11px] font-semibold",
            right.act === "CNT"
              ? "bg-primary text-white"
              : "bg-light-green text-primary-dark",
          ].join(" ")}
        >
          {right.act} Act
        </span>
      </div>
      <h3 className="text-sm font-semibold leading-snug text-text-primary">{title}</h3>
      <p className="mt-2 text-xs leading-5 text-text-secondary">{description}</p>
      <button
        className="mt-4 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-medium text-primary hover:bg-light-green"
        onClick={() => onAskAI(prompt)}
        type="button"
      >
        {askLabel}
      </button>
    </div>
  );
};

export const KnowYourRightsSection = ({ language, onAskAI }: Props): JSX.Element => {
  const tr = t(language);
  const cntRights = knowYourRights.filter((r) => r.act === "CNT");
  const sptRights = knowYourRights.filter((r) => r.act === "SPT");

  return (
    <section className="flex h-full w-[764px] flex-col gap-4 overflow-y-auto rounded-[28px] border border-border bg-surface p-6">
      <header>
        <h2 className="text-2xl font-semibold">{tr.yourLandRights}</h2>
        <p className="mt-2 text-sm text-text-secondary">{tr.yourLandRightsSubtitle}</p>
      </header>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-text-secondary">
          {tr.cntActSection}
        </h3>
        {cntRights.map((right) => (
          <RightCard key={right.id} right={right} language={language} onAskAI={onAskAI} askLabel={tr.askAI} />
        ))}
      </section>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-text-secondary">
          {tr.sptActSection}
        </h3>
        {sptRights.map((right) => (
          <RightCard key={right.id} right={right} language={language} onAskAI={onAskAI} askLabel={tr.askAI} />
        ))}
      </section>

      <p className="text-[11px] text-text-secondary">{tr.rightsDisclaimer}</p>
    </section>
  );
};
