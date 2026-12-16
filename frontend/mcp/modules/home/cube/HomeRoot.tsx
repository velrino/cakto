"use client";
import type { Lang } from "@/shared/i18n";
import { ConnectionDialog, useConnection, Footer, FAQ } from "@/modules/mcp";
import Header from "./sections/header/Header";
import Hero from "./sections/hero/Hero";
import Integrations from "./sections/integrations/Integrations";
import "./home.css";
export default function HomeRoot({ lang }: { lang: Lang }) {
  const { connect, dialog } = useConnection();
  return (
    <div id="top" className="home-cube bg-white dark:bg-black">
      <div className="grid grid-cols-1 items-start">
        <Header lang={lang} connect={connect} />
        <main className="col-start-1 row-start-1">
          <Hero lang={lang} connect={connect} />
          <Integrations lang={lang} connect={connect} />
          <FAQ lang={lang} />
        </main>
      </div>
      <Footer lang={lang} />
      <ConnectionDialog lang={lang} {...dialog} />
    </div>
  );
}
