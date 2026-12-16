import Image from "next/image";
import { basePath } from "@/lib/basePath";
import type { Lang } from "@/shared/i18n";
import type { Connect } from "@/modules/mcp";
import type { Experience } from "../features/experience/ExperienceDialog";
import Navigation from "./navigation/Navigation";

export default function Header({
  lang,
  current,
  connect,
}: {
  lang: Lang;
  current: Experience;
  connect: Connect;
}) {
  const cube = current === "cube";
  return (
    <header className="pointer-events-none sticky top-0 z-30 col-start-1 row-start-1 flex items-center justify-between px-5 py-4 text-white min-[760px]:px-8 min-[760px]:py-5 [&>*]:pointer-events-auto">
      <a
        href="#top"
        aria-label="Cakto"
        className={
          cube
            ? "flex h-11 items-center gap-4 max-[760px]:rounded-full max-[760px]:bg-[#06381f] max-[760px]:px-3"
            : "flex h-11 items-center rounded-full bg-[#06381f] px-3 min-[760px]:h-13 min-[760px]:px-5"
        }
      >
        <Image
          src={basePath + "/cakto-logo.svg"}
          alt="Cakto"
          width={116}
          height={40}
          className={cube ? "w-20 min-[760px]:w-28" : "w-20 min-[760px]:w-24"}
          priority
        />
        {cube && (
          <span className="hidden border-l border-white/30 pl-4 font-mono text-sm tracking-[.19em] min-[760px]:block">
            MCP
          </span>
        )}
      </a>
      <Navigation lang={lang} current={current} connect={connect} />
    </header>
  );
}
