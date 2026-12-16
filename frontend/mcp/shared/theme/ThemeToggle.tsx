"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import type { Lang } from "@/shared/i18n";

export default function ThemeToggle({
  lang,
  expanded = false,
}: {
  lang: Lang;
  expanded?: boolean;
}) {
  const { setTheme } = useTheme();
  return (
    <Button
      variant={expanded ? "ghost" : "navigation"}
      size={expanded ? "default" : "icon"}
      className={
        expanded
          ? "theme-toggle justify-start rounded-none px-0 font-normal hover:bg-transparent hover:text-primary"
          : "theme-toggle size-10"
      }
      onClick={() =>
        setTheme(
          document.documentElement.dataset.theme === "light" ? "dark" : "light",
        )
      }
    >
      <Sun className="size-5 light-action" />
      <span className={expanded ? "light-action" : "sr-only light-action"}>
        {lang === "pt" ? "Ativar tema claro" : "Switch to light mode"}
      </span>
      <Moon className="size-5 dark-action" />
      <span className={expanded ? "dark-action" : "sr-only dark-action"}>
        {lang === "pt" ? "Ativar tema escuro" : "Switch to dark mode"}
      </span>
    </Button>
  );
}
