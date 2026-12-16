"use client";
import { Suspense, useEffect, type ComponentType } from "react";
import { useSearchParams } from "next/navigation";
import type { Lang } from "@/shared/i18n";
import { copy } from "@/modules/mcp/data/copy";

type Props = { Home: ComponentType<{ lang: Lang }> };

function TranslatedHome({ Home }: Props) {
  const lang = useSearchParams().get("lang") === "en" ? "en" : "pt";
  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title =
      lang === "pt"
        ? "Cakto MCP | Conecte sua IA"
        : "Cakto MCP | Connect your AI";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", copy[lang].description);
  }, [lang]);
  return <Home lang={lang} />;
}

export default function LocalizedHome({ Home }: Props) {
  return (
    <Suspense fallback={<Home lang="pt" />}>
      <TranslatedHome Home={Home} />
    </Suspense>
  );
}
