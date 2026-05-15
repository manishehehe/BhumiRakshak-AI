type PromptChipProps = {
  label: string;
  onClick?: (label: string) => void;
};

export const PromptChip = ({
  label,
  onClick,
}: PromptChipProps): JSX.Element => {
  return (
    <button
      className="rounded-full border border-border bg-surface px-3.5 py-2.5 text-sm text-text-primary"
      onClick={() => onClick?.(label)}
      type="button"
    >
      {label}
    </button>
  );
};
