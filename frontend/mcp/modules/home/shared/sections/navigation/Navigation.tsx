import Image from "next/image";
import { basePath } from "@/lib/basePath";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  Languages,
  Layers,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import ExperienceDialog, {
  type Experience,
} from "../../features/experience/ExperienceDialog";
import LanguageDialog from "@/shared/i18n/LanguageDialog";
import ThemeToggle from "@/shared/theme/ThemeToggle";
import type { Lang } from "@/shared/i18n";
import { copy, docs, type Connect } from "@/modules/mcp";

type Panel = "menu" | "experience" | "language";
export default function Navigation({
  lang,
  current,
  connect,
}: {
  lang: Lang;
  current: Experience;
  connect: Connect;
}) {
  const [panel, setPanel] = useState<Panel>();
  const t = copy[lang];
  const pt = lang === "pt";
  function toggle(name: Panel, open: boolean) {
    setPanel((previous) =>
      open ? name : previous === name ? undefined : previous,
    );
  }
  return (
    <>
      <div className="hidden items-center gap-3 min-[760px]:flex">
        {current === "cube" && (
          <nav className="mr-6 flex gap-8 text-[12px] font-medium uppercase tracking-[.08em] max-xl:hidden">
            <a href="#integrations">{t.nav[1]}</a>
            <a
              className="flex gap-1"
              href={docs}
              target="_blank"
              rel="noreferrer"
            >
              {t.docs}
              <ArrowUpRight size={15} />
            </a>
          </nav>
        )}
        <ExperienceDialog
          lang={lang}
          current={current}
          open={panel === "experience"}
          setOpen={(value) => toggle("experience", value)}
        />
        <ThemeToggle lang={lang} />
        <LanguageDialog
          lang={lang}
          open={panel === "language"}
          setOpen={(value) => toggle("language", value)}
        />
        <Button
          className={
            current === "globe"
              ? "h-12 rounded-full bg-[#14743c] px-6 text-base text-white hover:bg-[#096033]"
              : "h-10 rounded-full px-5"
          }
          onClick={() => connect()}
        >
          {t.connect}
          {current === "cube" && <ArrowUpRight />}
        </Button>
      </div>
      <Dialog
        open={panel === "menu"}
        onOpenChange={(value) => toggle("menu", value)}
      >
        <DialogTrigger
          aria-label={pt ? "Abrir menu" : "Open menu"}
          render={
            <Button
              variant="navigation"
              size="icon"
              className="size-11 min-[760px]:hidden"
            />
          }
        >
          <Menu className="size-5" />
        </DialogTrigger>
        <DialogContent closeLabel={t.close} className="gap-5 sm:max-w-sm">
          <DialogTitle className="text-2xl tracking-tight">Menu</DialogTitle>
          <div className="grid divide-y divide-border [&>button]:flex [&>button]:h-14 [&>button]:w-full [&>button]:items-center [&>button]:gap-3 [&>button]:text-base [&_svg]:size-5">
            <button onClick={() => setPanel("experience")}>
              <Layers />
              {pt ? "Trocar experiência" : "Switch experience"}
              <ChevronRight className="ml-auto opacity-60" />
            </button>
            <button onClick={() => setPanel("language")}>
              <Languages />
              {pt ? "Idioma" : "Language"}
              <span
                aria-hidden
                className="ml-auto flex items-center gap-2 text-sm"
              >
                <Image
                  alt=""
                  src={basePath + (pt ? "/flags/br.svg" : "/flags/us.svg")}
                  className="size-5 rounded-full"
                  width={20}
                  height={20}
                />
                {lang.toUpperCase()}
              </span>
              <ChevronRight className="opacity-60" />
            </button>
            <ThemeToggle lang={lang} expanded />
          </div>
          <Button
            className="h-12 w-full rounded-full text-base"
            onClick={() => {
              setPanel(undefined);
              connect();
            }}
          >
            {t.connect}
            <ArrowUpRight />
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
