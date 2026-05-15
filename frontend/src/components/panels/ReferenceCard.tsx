import type { Language } from "../../App";

type ReferenceCardProps = {
  tag: string;
  title: string;
  titleHi: string;
  action: string;
  explainPrompt: string;
  explainPromptHi: string;
  language: Language;
  onExplain: (prompt: string) => void;
};

export const ReferenceCard = ({
  tag,
  title,
  titleHi,
  action,
  explainPrompt,
  explainPromptHi,
  language,
  onExplain,
}: ReferenceCardProps): JSX.Element => {
  const displayTitle = language === "hi" ? titleHi : title;
  const prompt = language === "hi" ? explainPromptHi : explainPrompt;
  const actionLabel = language === "hi" ? "समझाएं" : action;

  return (
    <div className="rounded-3xl border border-border bg-surface p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-green text-[11px] font-medium text-primary-dark">
          PDF
        </div>
        <div>
          <p className="text-sm font-medium">{tag}</p>
          <p className="mt-1 text-xs leading-4 text-text-secondary">{displayTitle}</p>
        </div>
      </div>
      <button
        className="mt-4 rounded-xl border border-border bg-surface px-4 py-2 text-sm text-text-primary hover:bg-light-green"
        onClick={() => onExplain(prompt)}
        type="button"
      >
        {actionLabel}
      </button>
    </div>
  );
};
