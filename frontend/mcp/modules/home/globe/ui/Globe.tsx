import { basePath } from "@/lib/basePath";
import { useEffect, useId, useRef, useState } from "react";
import { BanknoteArrowUp } from "lucide-react";
import type { Lang } from "@/shared/i18n";
import { events } from "../data/sales";

export default function Globe({ lang }: { lang: Lang }) {
  const host = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tooltip = useRef<HTMLDivElement>(null);
  const id = useId();
  const [active, setActive] = useState<number | null>(null);
  const example = events[active ?? 0];
  const price = new Intl.NumberFormat(lang === "pt" ? "pt-BR" : "en-US", {
    style: "currency",
    currency: "BRL",
  }).format(example.amount);
  useEffect(() => {
    const node = host.current!;
    let disposed = false,
      stop: (() => void) | undefined;
    function clear() {
      setActive(null);
    }
    function dismiss(e: KeyboardEvent) {
      if (e.key === "Escape") clear();
    }
    function outside(e: PointerEvent) {
      if (!node.contains(e.target as Node)) clear();
    }
    import("../features/globe").then(({ mount }) => {
      if (!disposed)
        stop = mount(node, (index, x, y) => {
          if (index === null) {
            clear();
            return;
          }
          const rect = stage.current!.getBoundingClientRect();
          const tip = tooltip.current!;
          tip.style.setProperty("--tip-x", x - rect.left + "px");
          tip.style.top = Math.max(156, y - rect.top) + "px";
          setActive(index % events.length);
        });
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
  }, []);
  function keyboard(index: number) {
    const rect = host.current!.getBoundingClientRect();
    const bounds = stage.current!.getBoundingClientRect();
    tooltip.current!.style.setProperty(
      "--tip-x",
      rect.left - bounds.left + rect.width * 0.5 + "px",
    );
    tooltip.current!.style.top =
      rect.top - bounds.top + rect.height * 0.53 + "px";
    setActive(index);
  }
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
        role="slider"
        aria-label={
          lang === "pt"
            ? "Exemplos de vendas pelo mundo"
            : "Global sales examples"
        }
        aria-valuemin={1}
        aria-valuemax={events.length}
        aria-valuenow={(active ?? 0) + 1}
        aria-valuetext={example[lang] + " " + price + " via " + example.client}
        tabIndex={0}
        aria-describedby={active === null ? undefined : id}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) keyboard(0);
        }}
        onBlur={() => setActive(null)}
        onKeyDown={(e) => {
          const keys: Record<string, number> = {
            ArrowLeft: -1,
            ArrowRight: 1,
            ArrowUp: 1,
            ArrowDown: -1,
            Home: 0,
            End: 0,
          };
          if (!Object.hasOwn(keys, e.key)) return;
          e.preventDefault();
          keyboard(
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? events.length - 1
                : ((active ?? 0) + keys[e.key] + events.length) % events.length,
          );
        }}
      />
      <div
        ref={tooltip}
        id={id}
        role="tooltip"
        aria-hidden={active === null}
        className="globe-tip pointer-events-none absolute flex items-center gap-2 rounded-full bg-white p-1.5 pr-4 text-sm text-foreground shadow-xl"
      >
        <BanknoteArrowUp className="size-8 shrink-0 rounded-full bg-green-100 p-1.5 text-green-900" />
        <span>
          {example[lang]} <strong className="font-semibold">{price}</strong>
        </span>
        <span className="text-muted-foreground">· via {example.client}</span>
      </div>
    </div>
  );
}
