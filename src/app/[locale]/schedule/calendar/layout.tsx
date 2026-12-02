import type React from "react"
import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { alternatesFor } from "@/lib/seo"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Meta" })
  return { title: t("calendarTitle"), alternates: alternatesFor(locale, "/schedule/calendar") }
}

export default function CalendarLayout({ children }: { children: React.ReactNode }) {
  return children
}
