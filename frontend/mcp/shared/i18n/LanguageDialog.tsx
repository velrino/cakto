import { basePath } from "@/lib/basePath";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown, Globe } from "lucide-react";
import { type Lang } from "./index";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogHeader,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const languages: Record<
  Lang,
  { name: string; locale: string; flag: string; code: Lang }
> = {
  en: { name: "English", locale: "en", flag: "us", code: "en" },
  pt: { name: "Português", locale: "pt-BR", flag: "br", code: "pt" },
};
export default function LanguageDialog({
  lang,
  open,
  setOpen,
}: {
  lang: Lang;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const params = useSearchParams();
  function languageUrl(code: Lang) {
    const query = new URLSearchParams(params);
    query.set("lang", code);
    return (
      "?" +
      query.toString() +
      (typeof window === "undefined" ? "" : window.location.hash)
    );
  }
  const t =
    lang === "pt"
      ? { language: "Idioma", close: "Fechar" }
      : { language: "Language", close: "Close" };
  const options = Object.values(languages).sort((a, b) =>
    a.name.localeCompare(b.name, lang),
  );
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="navigation"
            className="h-10 gap-2 max-[380px]:gap-1 max-[380px]:px-2"
          />
        }
        aria-label={t.language}
      >
        <Image
          src={basePath + "/flags/" + languages[lang].flag + ".svg"}
          alt=""
          width={22}
          height={22}
          loading="eager"
          className="size-[22px] rounded-full ring-1 ring-black/10"
        />
        <span className="max-[350px]:hidden">{lang.toUpperCase()}</span>
        <ChevronDown className="size-3.5 max-[380px]:hidden" />
      </DialogTrigger>
      <DialogContent closeLabel={t.close} className="gap-6 sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl font-medium tracking-tight">
            <Globe className="size-5 text-primary" />
            {lang === "pt" ? "Escolha o idioma" : "Choose a language"}
          </DialogTitle>
        </DialogHeader>
        <ul className="grid gap-2">
          {options.map(({ locale, flag, name, code }) => {
            const active = locale === languages[lang].locale;
            return (
              <li key={locale}>
                <Link
                  href={languageUrl(code)}
                  scroll={false}
                  hrefLang={locale}
                  lang={locale}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "true" : undefined}
                  className="flex w-full items-center gap-4 rounded-2xl border border-border bg-white/[.02] px-4 py-3.5 text-base font-medium tracking-tight transition-colors hover:bg-white/[.07] aria-current:border-primary/35 aria-current:bg-primary/[.08]"
                >
                  <Image
                    className="size-8 rounded-full ring-1 ring-white/15"
                    src={basePath + "/flags/" + flag + ".svg"}
                    alt=""
                    width={32}
                    height={32}
                  />
                  {name}
                  {active && <Check className="ml-auto size-5 text-primary" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
