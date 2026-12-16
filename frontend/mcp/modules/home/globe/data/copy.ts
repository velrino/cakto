import { copy as common } from "@/modules/mcp/data/copy";
export const copy = {
  pt: {
    ...common.pt,
    how: "Como funciona",
    title: "Cakto para IAs",
    phrases: ["Consulte vendas", "Crie produtos", "Veja assinaturas"],
    line: "com sua IA,",
    accent: "direto na Cakto.",
    learn: "Descubra como usar",
    works: "Funciona com as IAs que você já usa",
    support: "Escolha sua IA para ver como conectar sua conta pelo Cakto MCP.",
    heading: "Você pergunta. Sua IA consulta a Cakto.",
  },
  en: {
    ...common.en,
    how: "How it works",
    title: "Cakto for AI",
    phrases: ["Track sales", "Create products", "Review plans"],
    line: "with your AI,",
    accent: "right in Cakto.",
    learn: "See how it works",
    works: "Works with the AI tools you already use",
    support:
      "Choose your AI to see how to connect your account using Cakto MCP.",
    heading: "You ask. Your AI checks Cakto.",
  },
};
