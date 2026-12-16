import Navigation from "@/modules/home/sections/navigation/Navigation";
import { basePath } from "@/lib/basePath";
import Image from "next/image";
import type { Lang } from "@/shared/i18n";
import type { Connect } from "@/modules/mcp";
export default function Header({
  lang,
  connect,
}: {
  lang: Lang;
  connect: Connect;
}) {
  return (
    <header className="sticky top-0 z-30 col-start-1 row-start-1 flex items-center justify-between px-[5vw] py-6 text-white max-[760px]:px-5 max-sm:py-4">
      <a
        href="#top"
        className="flex items-center gap-4 max-[760px]:h-11 max-[760px]:rounded-full max-[760px]:bg-[#06381f] max-[760px]:px-3"
      >
        <Image
          priority
          src={basePath + "/cakto-logo.svg"}
          width={116}
          height={40}
          className="w-20 md:w-28"
          alt="Cakto"
        />
        <span className="hidden border-l border-white/30 pl-4 font-mono text-sm tracking-[.19em] min-[760px]:block">
          MCP
        </span>
      </a>
      <Navigation lang={lang} current="cube" connect={connect} />
    </header>
  );
}
