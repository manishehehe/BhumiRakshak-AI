import type { Translations } from "../../i18n/translations";

type Props = {
  t: Translations;
  onGoToHelp: () => void;
};

export const HelpCard = ({ t, onGoToHelp }: Props): JSX.Element => {
  return (
    <div className="rounded-3xl bg-light-green p-4">
      <h3 className="text-sm font-semibold">{t.needHumanSupport}</h3>
      <p className="mt-2 text-xs leading-5 text-text-primary">{t.helpCardBody}</p>
      <button
        className="mt-4 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white"
        onClick={onGoToHelp}
        type="button"
      >
        {t.viewAllHelplines}
      </button>
    </div>
  );
};
