import { useState } from "react";

import { HelpSection } from "./HelpSection";
import { KnowYourRightsSection } from "./KnowYourRightsSection";
import { LandRightsChatSection } from "./LandRightsChatSection";
import { LanguageNavigationSection } from "./LanguageNavigationSection";
import { ResourceAndSupportSection } from "./ResourceAndSupportSection";
import type { ActiveView } from "./types/ui";

export type { ActiveView };
export type Language = "en" | "hi";

type ExplainRequest = { message: string; id: number };

export const App = (): JSX.Element => {
  const [language, setLanguage] = useState<Language>("en");
  const [activeView, setActiveView] = useState<ActiveView>("chat");
  const [explainRequest, setExplainRequest] = useState<ExplainRequest | null>(null);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setExplainRequest(null);
  };

  const handleExplainOrAsk = (message: string) => {
    setActiveView("chat");
    setExplainRequest((prev) => ({ message, id: (prev?.id ?? 0) + 1 }));
  };

  return (
    <main className="min-h-screen bg-canvas p-6 text-text-primary">
      <div className="mx-auto flex h-[1024px] max-w-[1440px] gap-6 overflow-hidden rounded-[32px] bg-canvas p-6 shadow-panel">
        <LanguageNavigationSection
          language={language}
          onLanguageChange={handleLanguageChange}
          activeView={activeView}
          onViewChange={setActiveView}
        />

        {activeView === "chat" && (
          <LandRightsChatSection
            key={language}
            language={language}
            explainRequest={explainRequest}
          />
        )}
        {activeView === "rights" && (
          <KnowYourRightsSection language={language} onAskAI={handleExplainOrAsk} />
        )}
        {activeView === "help" && <HelpSection language={language} />}

        <ResourceAndSupportSection
          language={language}
          onExplain={handleExplainOrAsk}
          onGoToHelp={() => setActiveView("help")}
        />
      </div>
    </main>
  );
};

export default App;
