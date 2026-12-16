"use client";
import { HomeRoot } from "@/modules/cubo";
import LocalizedHome from "@/shared/i18n/LocalizedHome";

export default function Page() {
  return <LocalizedHome Home={HomeRoot} />;
}
