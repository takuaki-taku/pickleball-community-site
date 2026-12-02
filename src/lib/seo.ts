import type { Metadata } from "next"

/** 言語ごとのURLを検索エンジンに伝える (canonical / hreflang) */
export function alternatesFor(locale: string, path = ""): Metadata["alternates"] {
  return {
    canonical: `/${locale}${path}`,
    languages: { ja: `/ja${path}`, en: `/en${path}`, "x-default": `/ja${path}` },
  }
}
