import type React from "react"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { writesAllowed } from "@/lib/demo-mode"

export default async function AdminLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("Admin")

  return (
    <>
      {!writesAllowed && (
        <p role="status" className="border-b bg-muted px-4 py-3 text-center text-sm font-medium">
          {t("readOnly")}
        </p>
      )}
      {children}
    </>
  )
}
