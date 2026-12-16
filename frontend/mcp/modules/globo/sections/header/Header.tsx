import { basePath } from "@/lib/basePath";
import ExperienceDialog from "@/shared/experience/ExperienceDialog";
import ThemeToggle from "@/shared/theme/ThemeToggle";
import type { Lang } from "@/shared/i18n";
import { copy } from "@/modules/globo/data/copy";
import { Button } from "@/components/ui/button";
import type { Connect } from "@/modules/mcp";
import LanguageDialog from "@/shared/i18n/LanguageDialog";
import Image from "next/image";
export default function Header({
  lang,
  connect,
}: {
  lang: Lang;
  connect: Connect;
}) {
  const t = copy[lang];
  return (
    <header className="pointer-events-none sticky col-start-1 row-start-1 top-0 z-30 flex items-center justify-between p-4 max-[480px]:px-2 sm:px-8 sm:py-5 [&>*]:pointer-events-auto">
      <a
        href="#top"
        aria-label="Cakto"
        className="flex h-11 items-center rounded-full bg-[#06381f] px-4 max-[480px]:px-2 sm:h-13 sm:px-5"
      >
        <Image
          src={basePath + "/cakto-logo.svg"}
          alt="Cakto"
          width={97}
          height={33}
          className="w-19 max-[400px]:w-15 sm:w-24"
          priority
        />
      </a>
      <div className="flex items-center gap-2 max-[480px]:gap-1 sm:gap-3">
        <ExperienceDialog lang={lang} current="globo" />
        <ThemeToggle lang={lang} />
        <LanguageDialog lang={lang} />
        <Button
          className="h-10 rounded-full bg-[#14743c] px-4 max-[480px]:px-2 max-[480px]:text-xs text-white hover:bg-[#096033] sm:h-12 sm:px-6 sm:text-base"
          onClick={() => connect()}
        >
          <span className="max-[480px]:hidden">{t.connect}</span>
          <span className="min-[480px]:hidden">
            {lang === "pt" ? "Conectar" : "Connect"}
          </span>
        </Button>
      </div>
    </header>
  );
}
