import type { Lang } from "@/shared/i18n";
import { copy } from "../data/copy";
import { Plus } from "lucide-react";
export default function FAQ({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <section className="rounded-t-[44px] bg-[#f4f7f5] py-24 dark:bg-black dark:text-white">
      <div className="wrap grid gap-10 md:grid-cols-[2fr_3fr] md:gap-20">
        <h2 className="heading">{t.faq}</h2>
        <div>
          {t.questions.map(([q, a]) => (
            <details
              name="faq"
              className="group border-b border-black/15 dark:border-white/20"
              key={q}
            >
              <summary className="flex list-none items-center justify-between gap-4 py-6 text-xl tracking-tight">
                {q}
                <Plus className="shrink-0 transition group-open:rotate-45" />
              </summary>
              <p className="pb-7 text-lg leading-relaxed font-light">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
