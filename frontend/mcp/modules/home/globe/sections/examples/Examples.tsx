import type { Lang } from "@/shared/i18n";
import { copy } from "@/modules/home/globe/data/copy";
import type { Connect } from "@/modules/mcp";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/modules/mcp";
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  Package,
  Users,
} from "lucide-react";
const examples = [ChartNoAxesCombined, Package, Users];
export default function Examples({
  lang,
  connect,
}: {
  lang: Lang;
  connect: Connect;
}) {
  const t = copy[lang];
  return (
    <section
      id="how"
      className="wrap grid items-start gap-10 pt-8 pb-28 md:grid-cols-2 md:gap-16"
    >
      <div className="md:sticky md:top-[32vh]">
        <p className="mb-6 text-xl">{t.how}</p>
        <h2 className="heading max-w-[490px]">{t.heading}</h2>
        <Button
          className="mt-8 h-13 rounded-full px-6 text-base"
          onClick={() => connect()}
        >
          {t.cta}
          <ArrowUpRight />
        </Button>
      </div>
      <div className="grid gap-5">
        {t.examples.map(([title, prompt], i) => {
          const Icon = examples[i];
          return (
            <article
              key={title}
              className="rounded-[30px] bg-[#b5f1b9] p-7 even:bg-[#07452c] even:text-white last:bg-[#e3f6e9] dark:bg-[#0a2015] dark:even:bg-[#083924] dark:last:bg-[#121a16] dark:ring-1 dark:ring-white/10 sm:p-10"
            >
              <div className="flex items-center gap-3 text-lg">
                <Icon size={24} />
                {title}
              </div>
              <p className="my-8 text-2xl leading-tight tracking-[-.035em] sm:text-3xl">
                “{prompt}”
              </p>
              <CopyButton lang={lang} value={prompt} />
            </article>
          );
        })}
      </div>
    </section>
  );
}
