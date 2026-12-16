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
    <header className="pointer-events-none sticky col-start-1 row-start-1 top-0 z-30 flex items-center justify-between p-4 max-[760px]:px-5 sm:px-8 sm:py-5 [&>*]:pointer-events-auto">
      <a
        href="#top"
        aria-label="Cakto"
        className="flex h-11 items-center rounded-full bg-[#06381f] px-4 max-[760px]:px-3 sm:h-13 sm:px-5"
      >
        <Image
          src={basePath + "/cakto-logo.svg"}
          alt="Cakto"
          width={97}
          height={33}
          className="w-20 sm:w-24"
          priority
        />
      </a>
      <Navigation lang={lang} current="globe" connect={connect} />
    </header>
  );
}
