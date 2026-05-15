const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";

type ChatRequest = {
  message: string;
  language: string;
};

type ChatResponse = {
  reply: string;
};

export async function sendChatMessage({
  message,
  language,
}: ChatRequest): Promise<ChatResponse> {
  const response = await fetch(`${API_BASE_URL}/api/chat/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message, language }),
  });

  const payload = await response.json();

  if (!response.ok) {
    const errorMessage =
      typeof payload?.error === "string"
        ? payload.error
        : "Unable to get a reply right now.";
    throw new Error(errorMessage);
  }

  return payload as ChatResponse;
}
