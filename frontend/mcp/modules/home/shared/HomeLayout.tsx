import type { ComponentType } from "react";
import type { Lang } from "@/shared/i18n";
import {
  ConnectionDialog,
  useConnection,
  FAQ,
  Footer,
  type Connect,
} from "@/modules/mcp";
import Header from "./sections/Header";
import type { Experience } from "./features/experience/ExperienceDialog";

type Section = ComponentType<{ lang: Lang; connect: Connect }>;
type Props = {
  lang: Lang;
  current: Experience;
  Hero: Section;
  Integrations: Section;
  Examples?: Section;
};

export default function HomeLayout({
  lang,
  current,
  Hero,
  Integrations,
  Examples,
}: Props) {
  const { connect, dialog } = useConnection();
  const props = { lang, connect };
  return (
    <div
      id="top"
      className={
        current === "globe" ? "home-globe" : "home-cube bg-white dark:bg-black"
      }
    >
      <div className="grid grid-cols-1 items-start">
        <Header current={current} {...props} />
        <main className="col-start-1 row-start-1">
          <Hero {...props} />
          <div
            className={
              current === "globe"
                ? "paper relative bg-white dark:bg-black dark:text-white"
                : undefined
            }
          >
            <Integrations {...props} />
            {Examples && <Examples {...props} />}
            <FAQ lang={lang} />
          </div>
        </main>
      </div>
      <Footer lang={lang} />
      <ConnectionDialog lang={lang} {...dialog} />
    </div>
  );
}
