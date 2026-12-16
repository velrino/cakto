import { basePath } from "@/lib/basePath";
import { useSalesTip } from "../../../shared/ui/useSalesTip";
import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import { copy, type Connect } from "@/modules/mcp";
import type { Lang } from "@/shared/i18n";
import ChapterTitle from "../../ui/ChapterTitle";
import { useJourney } from "../../features/useJourney";
import { chapters } from "../../data/copy";
export default function Hero({
  lang,
  connect,
}: {
  lang: Lang;
  connect: Connect;
}) {
  const { slider, tip, show } = useSalesTip(
    lang,
    lang === "pt" ? "Exemplos de vendas no cubo" : "Cube sales examples",
  );
  const { track, host, chapter, visit } = useJourney(show);
  const t = copy[lang],
    list = chapters[lang],
    current = list[chapter];
  return (
    <section ref={track} className="experience">
      <div className="viewport">
        <div
          className="landscape"
          ref={host}
          style={
            {
              "--cube-preview": "url(" + basePath + "/scene-cube.webp)",
            } as React.CSSProperties
          }
          {...(chapter === 0 ? slider : { "aria-hidden": true })}
        />
        {tip}
        <div className="frame" aria-hidden />
        <nav
          className="chapters"
          aria-label={lang === "pt" ? "Cenas" : "Scenes"}
        >
          {list.map(({ name }, i) => (
            <button
              key={name}
              aria-current={i === chapter ? "step" : undefined}
              onClick={() => visit(i)}
            >
              <span />
              {name}
            </button>
          ))}
        </nav>
        <div className="caption">
          <ChapterTitle key={chapter} lines={current.title} />
          <p>{current.body}</p>
          <button className="connect" onClick={() => connect()}>
            {t.cta}
            <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="scene-bottom">
          <span>
            0{chapter + 1} <span className="opacity-50">/ 03</span>
          </span>
          <button
            onClick={() =>
              chapter === 2
                ? document.getElementById("integrations")?.scrollIntoView()
                : visit(chapter + 1)
            }
          >
            <ArrowDown size={14} />
            {chapter === 2
              ? t.nav[1]
              : lang === "pt"
                ? "Role para explorar"
                : "Scroll to explore"}
          </button>
          <a href="#integrations">
            Cakto MCP <ChevronDown size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
