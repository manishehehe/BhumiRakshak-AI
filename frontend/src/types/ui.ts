export type ActiveView = "chat" | "rights" | "help";

export type ChatMessage = {
  id: string;
  from: "ai" | "user";
  text: string;
};

export type NavItem = {
  label: string;
  view: ActiveView;
};

export type ReferenceDocument = {
  id: number;
  tag: string;
  title: string;
  titleHi: string;
  action: string;
  explainPrompt: string;
  explainPromptHi: string;
};

export type LegalAidCenter = {
  id: number;
  name: string;
  address: string;
  phone: string;
  mapsUrl: string;
};

export type KnowYourRight = {
  id: number;
  act: "CNT" | "SPT";
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  askPrompt: string;
  askPromptHi: string;
};
