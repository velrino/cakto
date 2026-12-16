import { endpoint, type Client } from "../configs/clients";
export function clientConfig(client: Client) {
  switch (client.id) {
    case "codex":
      return {
        label: "command",
        value: "codex mcp add cakto --url " + endpoint,
      } as const;
    case "cursor":
      return {
        label: "file",
        value: JSON.stringify(
          { mcpServers: { cakto: { url: endpoint } } },
          null,
          2,
        ),
      } as const;
    default:
      return { label: "remote", value: endpoint } as const;
  }
}
