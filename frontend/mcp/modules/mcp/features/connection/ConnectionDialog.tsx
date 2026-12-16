import { ArrowRight } from "lucide-react";
import { Dialog, DialogTitle, DialogContent } from "@/components/ui/dialog";
import type { Lang } from "@/shared/i18n";
import { clients } from "../../configs/clients";
import { copy } from "../../data/copy";
import Mark from "../../ui/Mark";
import Instructions from "./Instructions";
import type { useConnection } from "./useConnection";
type Props = { lang: Lang } & ReturnType<typeof useConnection>["dialog"];
export default function ConnectionDialog({
  lang,
  selected,
  select,
  open,
  setOpen,
}: Props) {
  const t = copy[lang];
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent closeLabel={t.close} className="sheet sm:max-w-[490px]">
        {selected ? (
          <Instructions
            key={selected.id}
            lang={lang}
            client={selected}
            back={() => select(undefined)}
          />
        ) : (
          <>
            <span className="text-sm text-primary">Cakto MCP</span>
            <DialogTitle className="text-3xl tracking-tight">
              {t.choose}
            </DialogTitle>
            {clients.map((client) => (
              <button
                key={client.id}
                className="flex items-center gap-4 rounded-2xl border border-white/15 p-4 text-base hover:border-primary [&>img]:invert [&>svg]:ml-auto"
                onClick={() => select(client)}
              >
                <Mark client={client} />
                {client.name}
                <ArrowRight />
              </button>
            ))}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
