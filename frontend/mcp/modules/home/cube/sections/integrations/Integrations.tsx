import type { Lang } from "@/shared/i18n";
import { type Connect, clients, Mark, copy } from "@/modules/mcp";
import { ArrowUpRight } from "lucide-react";
export default function Integrations({
  lang,
  connect,
}: {
  lang: Lang;
  connect: Connect;
}) {
  return (
    <section id="integrations" className="wrap py-24 sm:py-36 dark:text-white">
      <h2 className="heading mb-9 sm:mb-14 text-center">{copy[lang].choose}</h2>
      <div className="flex flex-wrap justify-center gap-3 max-sm:flex-col max-sm:items-center">
        {clients.map((client) => (
          <button
            key={client.id}
            onClick={() => connect(client)}
            className="grid w-52 max-w-full grid-cols-[28px_1fr_16px] items-center gap-3 text-left rounded-full border border-current/25 px-6 py-4 text-lg tracking-tight hover:border-primary hover:text-primary dark:[&>img]:invert"
          >
            <Mark client={client} />
            {client.name}
            <ArrowUpRight size={16} />
          </button>
        ))}
      </div>
    </section>
  );
}
