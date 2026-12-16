export type Lang = "pt" | "en";
export function languageUrl(lang: Lang, current: URL) {
  const params = new URLSearchParams(current.search);
  params.set("lang", lang);
  return "?" + params.toString() + current.hash;
}
