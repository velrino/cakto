"use client";

import { basePath } from "@/lib/basePath";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useState } from "react";
import { ArrowUpRight, Check, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Lang } from "@/shared/i18n";

const experiences = [
  { id: "globe", pt: "Globo", en: "Globe", image: "/globe.webp" },
  { id: "cube", pt: "Cubo", en: "Cube", image: "/scene-cube.webp" },
] as const;
export type Experience = (typeof experiences)[number]["id"];
const key = "cakto-experience";
let sessionChoice: Experience | undefined;

function remember(choice: Experience) {
  sessionChoice = choice;
  try {
    localStorage.setItem(key, choice);
  } catch {
    /* Storage may be blocked. */
  }
}

function preference() {
  try {
    const saved = localStorage.getItem(key);
    if (saved === "globo" || saved === "cubo") {
      const choice = saved === "globo" ? "globe" : "cube";
      remember(choice);
      return choice;
    }
    return experiences.find((item) => item.id === saved)?.id ?? sessionChoice;
  } catch {
    return sessionChoice;
  }
}

export default function ExperienceDialog({
  lang,
  current,
  open,
  setOpen,
}: {
  lang: Lang;
  current: Experience;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const router = useRouter();

  const [firstVisit, setFirstVisit] = useState(false);
  const pt = lang === "pt";
  const change = pt ? "Trocar experiência" : "Switch experience";

  const showChooser = useEffectEvent(() => {
    setFirstVisit(true);
    setOpen(true);
  });
  useEffect(() => {
    const saved = preference();
    if (saved) {
      const { pathname, search, hash } = window.location;
      if (pathname === basePath + "/") {
        // Only the globe includes the examples section.
        const destination = hash === "#how" ? "globe" : saved;
        router.replace("/" + destination + search + hash);
      }
      return;
    }
    const frame = requestAnimationFrame(() => {
      showChooser();
    });
    return () => cancelAnimationFrame(frame);
  }, [router]);

  function choose(choice: Experience) {
    remember(choice);
    setOpen(false);
    setFirstVisit(false);
    const { search, hash } = window.location;
    const pathname =
      window.location.pathname.slice(basePath.length).replace(/\/$/, "") || "/";
    const target = "/" + choice;
    if (pathname === "/" || (pathname === target && hash))
      router.replace(target + search);
    else if (pathname !== target) router.push(target + search);
    requestAnimationFrame(() =>
      window.scrollTo({ top: 0, behavior: "instant" }),
    );
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next && firstVisit) {
          remember(current);
          setFirstVisit(false);
        }
        setOpen(next);
      }}
    >
      <DialogTrigger
        aria-label={change}
        title={change}
        render={
          <Button
            variant="navigation"
            className="h-10 gap-2 max-lg:size-10 max-lg:px-0"
          />
        }
      >
        <Layers />
        <span className="hidden lg:inline">{change}</span>
      </DialogTrigger>
      <DialogContent
        closeLabel={pt ? "Fechar" : "Close"}
        className="gap-6 p-4 sm:max-w-[680px] sm:p-7"
      >
        <DialogHeader>
          <DialogTitle className="pr-9 text-2xl leading-tight tracking-tight sm:text-3xl">
            {pt ? "Escolha sua experiência" : "Choose your experience"}
          </DialogTitle>
          <DialogDescription className="text-inherit opacity-70">
            {pt
              ? "Você pode trocar a qualquer momento pelo menu no topo."
              : "You can switch anytime from the top menu."}
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {experiences.map(({ id, image, ...name }) => {
            const active = !firstVisit && current === id;
            const Icon = active ? Check : ArrowUpRight;
            return (
              <button
                type="button"
                key={id}
                aria-current={active ? "page" : undefined}
                onClick={() => choose(id)}
                className="group overflow-hidden rounded-2xl bg-[#041910] text-left text-white outline-offset-4 transition-shadow hover:ring-2 hover:ring-emerald-400 focus-visible:outline-emerald-500 aria-current:ring-2 aria-current:ring-emerald-500"
              >
                <span className="relative block aspect-[1.42] overflow-hidden bg-[radial-gradient(ellipse,#106e42,#03140e)]">
                  <Image
                    alt=""
                    src={basePath + image}
                    unoptimized
                    fill
                    loading="eager"
                    className={`motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-110 ${id === "globe" ? "object-contain" : "object-cover"}`}
                  />
                </span>
                <span className="flex items-center justify-between px-3 py-3 text-lg font-medium tracking-tight sm:px-5 sm:py-4 sm:text-xl">
                  {name[lang]}
                  <Icon className="size-5 text-emerald-300" />
                </span>
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
