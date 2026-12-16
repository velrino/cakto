"use client";
import type { Lang } from "@/shared/i18n";
import HomeLayout from "../shared/HomeLayout";
import Hero from "./sections/hero/Hero";
import Integrations from "./sections/integrations/Integrations";
import Examples from "./sections/examples/Examples";
import "./home.css";
export default function HomeRoot({ lang }: { lang: Lang }) {
  return (
    <HomeLayout
      lang={lang}
      current="globe"
      Hero={Hero}
      Integrations={Integrations}
      Examples={Examples}
    />
  );
}
