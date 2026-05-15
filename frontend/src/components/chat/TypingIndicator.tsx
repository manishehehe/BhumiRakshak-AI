export const TypingIndicator = (): JSX.Element => {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-2 rounded-[18px] border border-border bg-surface px-4 py-3">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="h-2 w-2 rounded-full bg-text-secondary" />
        ))}
      </div>
    </div>
  );
};
