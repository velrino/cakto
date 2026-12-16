import { basePath } from "@/lib/basePath";
import Image from "next/image";
import { Plus } from "lucide-react";
import type { Lang } from "@/shared/i18n";
import { brands, footer, groups, social } from "../data/footer";
import "./footer.css";

function Certifications({ lang }: { lang: Lang }) {
  const t = footer[lang];
  return (
    <div className="flex flex-wrap items-center gap-5">
      <Image
        className="invert dark:invert-0"
        unoptimized
        src={basePath + "/footer/pci-ra1000.webp"}
        width={185}
        height={56}
        alt={t.pci}
      />
      <Image
        className="invert dark:invert-0"
        unoptimized
        src={basePath + "/footer/abfintechs-selo.webp"}
        width={56}
        height={56}
        alt={t.member}
      />
      <div
        className="flex w-full flex-wrap items-center gap-4 opacity-80"
        role="group"
        aria-label={t.cards}
      >
        {brands.map(({ name, width, height, href }) => {
          const logo = (
            <Image
              key={name}
              className="invert dark:invert-0"
              alt={name}
              width={width}
              height={height}
              src={
                basePath +
                "/footer/" +
                name.replaceAll(" ", "").toLowerCase() +
                ".svg"
              }
            />
          );
          return href ? (
            <a
              href={href}
              key={name}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name + " — " + t.registration + " " + name}
            >
              {logo}
            </a>
          ) : (
            logo
          );
        })}
      </div>
    </div>
  );
}

export default function Footer({ lang }: { lang: Lang }) {
  const t = footer[lang];
  return (
    <footer className="ck-footer relative border-t border-black/10 bg-white dark:border-white/15 dark:bg-black dark:text-white">
      <div className="wrap flex min-h-screen flex-col justify-between gap-12 pt-28 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div>
            <a href="https://www.cakto.com.br/" className="inline-block">
              <Image
                src={basePath + "/cakto-logo.svg"}
                width={119}
                height={41}
                alt="Cakto"
                className="hidden dark:block"
              />
              <Image
                src={basePath + "/footer/cakto-logo-light.svg"}
                width={119}
                height={41}
                alt="Cakto"
                className="dark:hidden"
              />
            </a>
            <p className="mt-3 max-w-xs text-base leading-snug opacity-75">
              {t.about}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-4 text-sm">
            {social.map(({ name, href }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.social + " " + name}
                className="flex items-center gap-2"
              >
                <Image
                  src={basePath + "/footer/" + name.toLowerCase() + ".svg"}
                  alt=""
                  width={18}
                  height={18}
                  className="dark:invert"
                />
                {name}
              </a>
            ))}
          </div>
        </div>
        <nav
          className="footer-columns"
          aria-label={lang === "pt" ? "Links da Cakto" : "Cakto links"}
        >
          {groups.map((group) => (
            <details key={group.pt} open className="group">
              <summary className="flex items-center justify-between gap-3 text-base font-medium tracking-tight">
                {group[lang]}
                <Plus size={15} className="shrink-0 group-open:rotate-45" />
              </summary>
              <ul className="grid gap-2.5 pt-5 text-sm leading-snug opacity-75">
                {group.links.map((item) => (
                  <li key={item.pt}>
                    <a href={item.href}>{item[lang]}</a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>
        <div className="grid gap-8 border-t border-current/15 pt-10 text-sm leading-relaxed sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="max-lg:col-span-full">
            <Certifications lang={lang} />
          </div>
          <p>
            <strong>{t.country}</strong>
            <br />
            Cakto Pagamentos Ltda
            <br />
            CNPJ 52.328.926/0001-04
          </p>
          <p>
            <strong>{t.estonia}</strong>
            <br />
            Cakto Commerce OÜ · Reg. 17429090
            <br />
            VAT EE102971545 · Tallinn, {t.estonia}
          </p>
        </div>
        <p className="text-xs leading-relaxed opacity-65">
          © 2026 Cakto. {t.rights}
        </p>
      </div>
    </footer>
  );
}
