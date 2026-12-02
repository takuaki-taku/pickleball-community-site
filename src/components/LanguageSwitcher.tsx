"use client"

import { Languages } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { Link, usePathname } from "@/i18n/navigation"

export default function LanguageSwitcher({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations("Nav")
  const locale = useLocale()
  const pathname = usePathname()
  const target = locale === "ja" ? "en" : "ja"

  return (
    <Link
      href={pathname}
      locale={target}
      hrefLang={target}
      lang={target}
      onClick={onNavigate}
      aria-label={t("language")}
      className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-sm font-medium transition-colors hover:bg-muted"
    >
      <Languages className="h-4 w-4" aria-hidden="true" />
      {t("switchTo")}
    </Link>
  )
}
