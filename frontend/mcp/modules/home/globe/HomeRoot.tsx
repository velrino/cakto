"use client";
import type { Lang } from "@/shared/i18n";
import { ConnectionDialog, useConnection, FAQ, Footer } from "@/modules/mcp";
import Header from "./sections/header/Header";
import Hero from "./sections/hero/Hero";
import Integrations from "./sections/integrations/Integrations";
import Examples from "./sections/examples/Examples";
import "./home.css";
export default function HomeRoot({ lang }: { lang: Lang }) {
  const { connect, dialog } = useConnection();
  return (
    <div id="top" className="home-globe">
      <div className="grid grid-cols-1 items-start">
        <Header lang={lang} connect={connect} />
        <main className="col-start-1 row-start-1">
          <Hero lang={lang} />
          <div className="paper relative bg-white dark:bg-black dark:text-white">
            <Integrations lang={lang} connect={connect} />
            <Examples lang={lang} connect={connect} />
            <FAQ lang={lang} />
          </div>
        </main>
      </div>
      <Footer lang={lang} />
      <ConnectionDialog lang={lang} {...dialog} />
    </div>
  );
}
