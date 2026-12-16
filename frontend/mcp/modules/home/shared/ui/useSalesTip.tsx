import {
  useCallback,
  useRef,
  useState,
  useId,
  type KeyboardEvent,
  type FocusEvent,
} from "react";
import { BanknoteArrowUp } from "lucide-react";
import type { Lang } from "@/shared/i18n";
import { events } from "../data/sales";
import "./sales.css";

export function useSalesTip(lang: Lang, label: string) {
  const tooltip = useRef<HTMLDivElement>(null);
  const id = useId();
  const [active, setActive] = useState<number | null>(null);
  const example = events[active ?? 0];
  const price = new Intl.NumberFormat(lang === "pt" ? "pt-BR" : "en-US", {
    style: "currency",
    currency: "BRL",
  }).format(example.amount);

  const show = useCallback((index: number | null, x = 0, y = 0) => {
    if (index === null) {
      setActive(null);
      return;
    }
    const tip = tooltip.current!;
    tip.style.setProperty("--tip-x", x + "px");
    tip.style.top = Math.max(156, y) + "px";
    setActive(index % events.length);
  }, []);
  function controls(element: HTMLElement, index: number) {
    const rect = element.getBoundingClientRect();
    const bounds = element.parentElement!.getBoundingClientRect();
    show(
      index,
      rect.left - bounds.left + rect.width * 0.5,
      rect.top - bounds.top + rect.height * 0.53,
    );
  }
  const slider = {
    role: "slider",
    "aria-label": label,
    "aria-valuemin": 1,
    "aria-valuemax": events.length,
    "aria-valuenow": (active ?? 0) + 1,
    "aria-valuetext": example[lang] + " " + price + " via " + example.client,
    tabIndex: 0,
    "aria-describedby": active === null ? undefined : id,
    onFocus(e: FocusEvent<HTMLElement>) {
      if (e.currentTarget.matches(":focus-visible"))
        controls(e.currentTarget, 0);
    },
    onBlur() {
      setActive(null);
    },
    onKeyDown(e: KeyboardEvent<HTMLElement>) {
      if (e.key === "Escape") {
        setActive(null);
        return;
      }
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
      controls(
        e.currentTarget,
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? events.length - 1
            : ((active ?? 0) + keys[e.key] + events.length) % events.length,
      );
    },
  };
  const tip = (
    <div
      ref={tooltip}
      id={id}
      role="tooltip"
      aria-hidden={active === null}
      className="sales-tip pointer-events-none absolute flex items-center gap-2 rounded-full bg-white p-1.5 pr-4 text-sm text-foreground shadow-xl"
    >
      <BanknoteArrowUp className="size-8 shrink-0 rounded-full bg-green-100 p-1.5 text-green-900" />
      <span>
        {example[lang]} <strong className="font-semibold">{price}</strong>
      </span>
      <span className="text-muted-foreground">· via {example.client}</span>
    </div>
  );
  return { slider, tip, show };
}
