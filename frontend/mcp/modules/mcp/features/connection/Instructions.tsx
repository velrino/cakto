import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, BookOpen, FastForward } from "lucide-react";
import type { Lang } from "@/shared/i18n";
import { clientConfig } from "../../adapters/clientConfig";
import type { Client } from "../../configs/clients";
import { copy } from "../../data/copy";
import Mark from "../../ui/Mark";
import CopyButton from "../../ui/CopyButton";
import { DialogTitle } from "@/components/ui/dialog";

// Keep the complete text accessible and reserve its layout while revealing it.
function Stream({ text, count }: { text: string; count: number }) {
  const end = Math.min(text.length, Math.max(0, count));
  return (
    <p>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.slice(0, end)}
        {end > 0 && end < text.length && (
          <span className="inline-block h-[1em] w-0 translate-y-0.5 border-l-2 border-primary -mr-0.5" />
        )}
        <span className="invisible">{text.slice(end)}</span>
      </span>
    </p>
  );
}
export default function Instructions({
  lang,
  client,
  back,
}: {
  lang: Lang;
  client: Client;
  back: () => void;
}) {
  const t = copy[lang];
  const step = t.steps[client.id];
  const config = clientConfig(client);
  const total = step.length + t.auth.length;
  const [count, setCount] = useState(() =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ? total : 0,
  );
  const done = count >= total;
  useEffect(() => {
    if (done) return;
    const start = performance.now();
    const timer = setInterval(
      () =>
        setCount(
          Math.min(total, Math.ceil((performance.now() - start) / 38) * 4),
        ),
      38,
    );
    return () => clearInterval(timer);
  }, [done, total]);
  return (
    <>
      <div className="flex items-center justify-between gap-1 pr-8 text-primary">
        <button className="flex items-center gap-1.5" onClick={back}>
          <ArrowLeft size={16} />
          {t.back}
        </button>
        {!done && (
          <button
            className="flex items-center gap-1 text-xs"
            onClick={() => setCount(total)}
          >
            <FastForward size={13} />
            {t.skip}
          </button>
        )}
      </div>
      <DialogTitle className="flex items-center gap-3 text-3xl font-medium tracking-tight [&>img]:invert">
        <Mark client={client} />
        {client.name}
      </DialogTitle>
      <Stream text={step} count={count} />
      <div className="rounded-2xl bg-black/50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-primary">
          <span className="text-white/70">{t[config.label]}</span>
          <CopyButton lang={lang} value={config.value} />
        </div>
        <pre>{config.value}</pre>
      </div>
      <Stream text={t.auth} count={count - step.length} />
      <a
        className="inline-flex items-center gap-2 text-primary"
        href="https://www.cakto.com.br/mcp"
        target="_blank"
        rel="noreferrer"
      >
        <BookOpen size={16} />
        {t.setup}
        <ArrowUpRight size={16} />
      </a>
    </>
  );
}
