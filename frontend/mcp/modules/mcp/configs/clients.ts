export const endpoint = "https://mcp.cakto.com.br";
export const docs = "https://docs.cakto.com.br/mcp/visao-geral";
export const clients = [
  { id: "chatgpt", name: "ChatGPT", icon: "openai" },
  { id: "claude", name: "Claude", icon: "claude" },
  { id: "cursor", name: "Cursor", icon: "cursor" },
  { id: "codex", name: "Codex", icon: "codex" },
  { id: "vscode", name: "VS Code", icon: "vscode" },
] as const;
export type Client = (typeof clients)[number];
export type Connect = (client?: Client) => void;
