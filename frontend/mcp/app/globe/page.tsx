"use client";
import { HomeRoot } from "@/modules/home/globe";
import LocalizedHome from "@/modules/home/shared/LocalizedHome";

export default function Page() {
  return <LocalizedHome Home={HomeRoot} />;
}
