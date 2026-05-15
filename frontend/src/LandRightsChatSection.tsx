import { useEffect, useRef, useState } from "react";

import type { Language } from "./App";
import { t } from "./i18n/translations";
import { chatMessages, promptChips } from "./data/content";
import { ChatBubble } from "./components/chat/ChatBubble";
import { ChatComposer } from "./components/chat/ChatComposer";
import { PromptChip } from "./components/chat/PromptChip";
import { TypingIndicator } from "./components/chat/TypingIndicator";
import { sendChatMessage } from "./services/chatApi";
import type { ChatMessage } from "./types/ui";

type ExplainRequest = { message: string; id: number };

type Props = {
  language: Language;
  explainRequest: ExplainRequest | null;
};

export const LandRightsChatSection = ({ language, explainRequest }: Props): JSX.Element => {
  const tr = t(language);
  const [messages, setMessages] = useState<ChatMessage[]>(chatMessages);
  const [inputValue, setInputValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const submittedRequestId = useRef<number | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  useEffect(() => {
    if (explainRequest && explainRequest.id !== submittedRequestId.current) {
      submittedRequestId.current = explainRequest.id;
      void submitMessage(explainRequest.message);
    }
  }, [explainRequest?.id]);

  const submitMessage = async (rawMessage?: string) => {
    const message = (rawMessage ?? inputValue).trim();
    if (!message || isSending) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      from: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsSending(true);

    try {
      const response = await sendChatMessage({ message, language });
      const aiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        from: "ai",
        text: response.reply,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const fallbackMessage: ChatMessage = {
        id: `ai-error-${Date.now()}`,
        from: "ai",
        text: error instanceof Error ? error.message : tr.unableToReply,
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="flex h-full w-[764px] flex-col gap-6 rounded-[28px] border border-border bg-surface p-6">
      <header className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold">👋 {tr.chatHeader}</h2>
          <p className="mt-2 text-sm text-text-secondary">{tr.chatSubtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {promptChips[language].map((chip) => (
            <PromptChip
              key={chip}
              label={chip}
              onClick={(selectedPrompt) => {
                setInputValue(selectedPrompt);
                void submitMessage(selectedPrompt);
              }}
            />
          ))}
        </div>
      </header>

      <div className="flex h-[636px] flex-col gap-4 overflow-y-auto pr-1">
        {messages.map((message) => (
          <ChatBubble key={message.id} {...message} language={language} />
        ))}
        {isSending && <TypingIndicator />}
        <div ref={scrollEndRef} />
      </div>

      <ChatComposer
        isSending={isSending}
        onChange={setInputValue}
        onSubmit={() => void submitMessage()}
        value={inputValue}
        t={tr}
      />
    </section>
  );
};
