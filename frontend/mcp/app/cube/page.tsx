"use client";
import { HomeRoot } from "@/modules/home/cube";
import LocalizedHome from "@/modules/home/LocalizedHome";

export default function Page() {
  return <LocalizedHome Home={HomeRoot} />;
}
