import { basePath } from "@/lib/basePath";
import ExperienceDialog from "@/shared/experience/ExperienceDialog";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import LanguageDialog from "@/shared/i18n/LanguageDialog";
import ThemeToggle from "@/shared/theme/ThemeToggle";
import type { Lang } from "@/shared/i18n";
import { copy, docs, type Connect } from "@/modules/mcp";
export default function Header({
  lang,
  connect,
}: {
  lang: Lang;
  connect: Connect;
}) {
  const t = copy[lang];
  return (
    <header className="sticky top-0 z-30 col-start-1 row-start-1 flex items-center justify-between px-[5vw] py-6 text-white max-[480px]:px-2 max-sm:py-4">
      <a href="#top" className="flex items-center gap-4">
        <Image
          priority
          src={basePath + "/cakto-logo.svg"}
          width={116}
          height={40}
          className="w-20 max-[400px]:w-15 md:w-28"
          alt="Cakto"
        />
        <span className="hidden border-l border-white/30 pl-4 font-mono text-sm tracking-[.19em] sm:block">
          MCP
        </span>
      </a>
      <div className="flex items-center gap-2 max-[480px]:gap-1 sm:gap-3">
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
        <ExperienceDialog lang={lang} current="cubo" />
        <ThemeToggle lang={lang} />
        <LanguageDialog lang={lang} />
        <Button
          className="h-10 rounded-full px-5 max-[480px]:px-2 max-[480px]:text-xs"
          onClick={() => connect()}
        >
          <span className="max-[480px]:hidden">{t.connect}</span>
          <span className="min-[480px]:hidden">
            {lang === "pt" ? "Conectar" : "Connect"}
          </span>
          <ArrowUpRight className="max-sm:hidden" />
        </Button>
      </div>
    </header>
  );
}
