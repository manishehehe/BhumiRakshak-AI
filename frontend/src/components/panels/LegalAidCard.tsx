import type { Language } from "../../App";
import type { LegalAidCenter } from "../../types/ui";
import type { Translations } from "../../i18n/translations";

type LegalAidCardProps = {
  centers: LegalAidCenter[];
  t: Translations;
  language: Language;
};

export const LegalAidCard = ({ centers, t }: LegalAidCardProps): JSX.Element => {
  return (
    <div className="space-y-3">
      {centers.map((center) => (
        <div key={center.id} className="rounded-3xl border border-border bg-surface p-4">
          <p className="text-sm font-semibold">{center.name}</p>
          <p className="mt-1 text-xs text-text-secondary">{center.address}</p>
          <div className="mt-4 flex gap-2">
            <a
              href={`tel:${center.phone}`}
              className="rounded-xl border border-border bg-surface px-4 py-2 text-sm text-text-primary hover:bg-light-green"
            >
              {t.call}
            </a>
            <a
              href={center.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white"
            >
              {t.directions}
            </a>
          </div>
        </div>
      ))}

      <div className="rounded-2xl border border-border bg-light-green p-3">
        <p className="text-xs font-semibold text-primary-dark">{t.nalsaTitle}</p>
        <p className="mt-0.5 text-[11px] text-text-secondary">{t.nalsaDetail}</p>
        <a
          href="tel:15100"
          className="mt-2 inline-block rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white"
        >
          {t.callNalsa}
        </a>
      </div>
    </div>
  );
};
