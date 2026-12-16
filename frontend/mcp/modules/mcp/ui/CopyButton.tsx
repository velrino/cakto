import type { Lang } from "@/shared/i18n";
import { copy } from "../data/copy";
import { useState, useEffect } from "react";
import { Copy, Check } from "lucide-react";
export default function CopyButton({
  value,
  lang,
}: {
  value: string;
  lang: Lang;
}) {
  const [state, set] = useState<"copy" | "copied" | "fail">("copy");
  const t = copy[lang];
  useEffect(() => {
    if (state === "copy") return;
    const id = setTimeout(() => set("copy"), 2400);
    return () => clearTimeout(id);
  }, [state]);
  return (
    <button
      className="inline-flex items-center gap-2 text-sm font-medium hover:underline [&_svg]:size-4"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set("copied");
        } catch {
          set("fail");
        }
      }}
    >
      {state === "copied" ? <Check /> : <Copy />}
      {t[state]}
    </button>
  );
}
