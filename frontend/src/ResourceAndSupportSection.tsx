import type { Language } from "./App";
import { t } from "./i18n/translations";
import { legalAidCenters, referenceDocuments } from "./data/content";
import { HelpCard } from "./components/panels/HelpCard";
import { LegalAidCard } from "./components/panels/LegalAidCard";
import { ReferenceCard } from "./components/panels/ReferenceCard";

type Props = {
  language: Language;
  onExplain: (message: string) => void;
  onGoToHelp: () => void;
};

export const ResourceAndSupportSection = ({ language, onExplain, onGoToHelp }: Props): JSX.Element => {
  const tr = t(language);

  return (
    <aside className="flex h-full w-[340px] flex-col gap-5 overflow-y-auto rounded-[28px] border border-border bg-panel p-5">
      <section className="space-y-3">
        <h2 className="text-base font-semibold">{tr.referenceDocuments}</h2>
        {referenceDocuments.map((doc) => (
          <ReferenceCard
            key={doc.id}
            {...doc}
            language={language}
            onExplain={onExplain}
          />
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">{tr.legalAidNearYou}</h2>
        <LegalAidCard centers={legalAidCenters} t={tr} language={language} />
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">{tr.helpSection}</h2>
        <HelpCard t={tr} onGoToHelp={onGoToHelp} />
      </section>
    </aside>
  );
};
