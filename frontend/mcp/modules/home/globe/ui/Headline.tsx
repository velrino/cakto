import type { Lang } from "@/shared/i18n";
import { copy } from "@/modules/home/globe/data/copy";
import Typewriter from "typewriter-effect";
export default function Headline({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <h1 aria-label={[t.phrases[0], t.line, t.accent].join(" ")}>
      <span className="typed" aria-hidden>
        <span className="still">{t.phrases[0]}</span>
        <Typewriter
          component="span"
          options={{
            strings: t.phrases,
            autoStart: true,
            loop: true,
            delay: 74,
            deleteSpeed: 35,
            pauseFor: 3200,
            cursor: "|",
          }}
        />
      </span>
      {t.line}
      <span className="block text-[#88f7aa]">{t.accent}</span>
    </h1>
  );
}
