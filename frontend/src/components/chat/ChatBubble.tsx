import type { ChatMessage } from "../../types/ui";
import type { Language } from "../../App";

type ChatBubbleProps = Pick<ChatMessage, "from" | "text"> & { language: Language };

export const ChatBubble = ({ from, text, language }: ChatBubbleProps): JSX.Element => {
  const isUser = from === "user";
  const aiName = "BhumiRakshak AI";

  return (
    <div className={isUser ? "flex justify-end" : "flex justify-start"}>
      <div
        className={[
          "max-w-[452px] rounded-[18px] px-4 py-3 text-sm leading-5",
          isUser
            ? "bg-primary text-white"
            : "border border-border bg-surface text-text-primary",
        ].join(" ")}
      >
        {!isUser && (
          <p className="mb-1 text-[11px] font-medium text-primary-dark">{aiName}</p>
        )}
        <p>{text}</p>
      </div>
    </div>
  );
};
