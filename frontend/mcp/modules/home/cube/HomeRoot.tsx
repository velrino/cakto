"use client";
import type { Lang } from "@/shared/i18n";
import HomeLayout from "../shared/HomeLayout";
import Hero from "./sections/hero/Hero";
import Integrations from "./sections/integrations/Integrations";
import "./home.css";
export default function HomeRoot({ lang }: { lang: Lang }) {
  return (
    <HomeLayout
      lang={lang}
      current="cube"
      Hero={Hero}
      Integrations={Integrations}
    />
  );
}
