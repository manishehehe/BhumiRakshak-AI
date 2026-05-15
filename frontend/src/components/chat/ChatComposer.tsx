import type { Translations } from "../../i18n/translations";

type ChatComposerProps = {
  value: string;
  isSending: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
  t: Translations;
};

export const ChatComposer = ({
  value,
  isSending,
  onChange,
  onSubmit,
  t,
}: ChatComposerProps): JSX.Element => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex h-16 items-center gap-3 rounded-[20px] border border-border bg-surface px-4 py-3">
        <input
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-text-secondary"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t.chatPlaceholder}
        />
        <button
          className="rounded-xl bg-light-green px-3 py-2 text-xs font-medium text-primary-dark"
          type="button"
        >
          Mic
        </button>
        <button
          className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSending}
          onClick={onSubmit}
          type="button"
        >
          {isSending ? t.sending : t.send}
        </button>
      </div>
      <p className="text-xs text-text-secondary">{t.chatDisclaimer}</p>
    </div>
  );
};
