import { basePath } from "@/lib/basePath";
import { useEffect, useRef } from "react";

import type { Lang } from "@/shared/i18n";
import { useSalesTip } from "../../shared/ui/useSalesTip";

export default function Globe({ lang }: { lang: Lang }) {
  const host = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { slider, tip, show } = useSalesTip(
    lang,
    lang === "pt" ? "Exemplos de vendas pelo mundo" : "Global sales examples",
  );
  useEffect(() => {
    const node = host.current!;
    let disposed = false,
      stop: (() => void) | undefined;
    function clear() {
      show(null);
    }
    function dismiss(e: KeyboardEvent) {
      if (e.key === "Escape") clear();
    }
    function outside(e: PointerEvent) {
      if (!node.contains(e.target as Node)) clear();
    }
    import("../features/globe")
      .then(({ mount }) => {
        if (!disposed)
          stop = mount(node, (index, x, y) => {
            if (index === null) {
              clear();
              return;
            }
            const rect = stage.current!.getBoundingClientRect();
            show(index, x - rect.left, y - rect.top);
          });
      })
      .catch(() => {
        if (!disposed)
          console.warn(
            "Globe rendering unavailable. Using the static preview.",
          );
      });
    window.addEventListener("keydown", dismiss);
    window.addEventListener("pointerdown", outside);
    window.addEventListener("scroll", clear);
    return () => {
      disposed = true;
      stop?.();
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("scroll", clear);
    };
  }, [show]);
  return (
    <div className="globe-field absolute inset-0" ref={stage}>
      <div
        className="globe"
        ref={host}
        style={
          {
            "--globe-image": "url(" + basePath + "/globe.webp)",
          } as React.CSSProperties
        }
        {...slider}
      />
      {tip}
    </div>
  );
}
