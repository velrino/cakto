import type { Lang } from "@/shared/i18n";
import { copy } from "@/modules/home/globe/data/copy";
import type { Connect } from "@/modules/mcp";
import { clients, Mark } from "@/modules/mcp";
import Reveal from "../../features/Reveal";
export default function Integrations({
  lang,
  connect,
}: {
  lang: Lang;
  connect: Connect;
}) {
  const t = copy[lang];
  return (
    <section
      id="integrations"
      className="wrap py-24 text-center md:py-[max(110px,9vw)]"
    >
      <Reveal title={t.works} />
      <p className="mx-auto mt-6 max-w-[420px] text-lg leading-snug font-light text-muted-foreground dark:text-white/70">
        {t.support}
      </p>
      <div className="mx-auto mt-9 flex max-sm:flex-col flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-9">
        {clients.map((client) => (
          <button
            className="flex w-32 items-center gap-2 max-sm:w-52 max-sm:rounded-full max-sm:border max-sm:border-current/25 max-sm:px-6 max-sm:py-3 text-lg font-semibold tracking-tight transition hover:-translate-y-1 hover:text-emerald-800 dark:hover:text-primary dark:[&>img]:invert sm:text-xl"
            key={client.name}
            onClick={() => connect(client)}
          >
            <Mark client={client} />
            {client.name}
          </button>
        ))}
      </div>
    </section>
  );
}
