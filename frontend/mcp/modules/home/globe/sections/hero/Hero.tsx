import type { Lang } from "@/shared/i18n";
import { copy } from "@/modules/home/globe/data/copy";
import { ChevronRight } from "lucide-react";
import Headline from "../../ui/Headline";
import Globe from "../../ui/Globe";
export default function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <section className="hero sticky top-0 isolate flex min-[760px]:items-center overflow-hidden text-white">
      <Globe lang={lang} />
      <div className="wrap pointer-events-none">
        <div className="message relative w-fit">
          <p className="mb-5 max-[760px]:mb-3 max-[760px]:text-base text-lg font-medium text-[#a2f6b5] tracking-tight sm:text-2xl">
            {t.title}
          </p>
          <Headline key={lang} lang={lang} />
          <p className="mt-6 max-[760px]:mt-4 max-[760px]:text-[15px] max-w-[29rem] min-[760px]:max-w-[min(42vw,29rem)] text-base leading-snug font-light text-white/90 sm:text-[19px]">
            {t.description}
          </p>
          <a
            href="#integrations"
            className="pointer-events-auto mt-8 max-[760px]:mt-5 max-[760px]:py-3 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-4 font-medium tracking-tight text-primary-foreground transition hover:bg-[#b0ffc0]"
          >
            {t.learn}
            <ChevronRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
