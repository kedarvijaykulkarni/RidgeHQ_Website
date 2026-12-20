import { StatBoard } from "./Boards";

/** The three kinds of model the Copilot can run on. */
export function ModelBoard() {
  return (
    <StatBoard
      id="model"
      title="Model behind the Copilot"
      views={[
        { label: "Anthropic", list: [{ text: "Claude models, the default. Your own API key on Scale", badge: { tone: "info", text: "Cloud" } }] },
        { label: "OpenAI", list: [{ text: "GPT models, with your own API key. Scale plan", badge: { tone: "info", text: "Cloud" } }] },
        { label: "Ollama", list: [{ text: "A model you host yourself. Scale plan", badge: { tone: "success", text: "Self-hosted" } }] },
      ]}
    />
  );
}
