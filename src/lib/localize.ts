import type { Locale } from "@/i18n/routing"

const INTL_LOCALE: Record<string, string> = { ja: "ja-JP", en: "en-US" }

/**
 * DB 行の翻訳列 (`<field>En`) を使って、表示言語に合わせた値に置き換える。
 * 英語の列が空なら日本語の値にフォールバックする。
 */
export function localize<T extends object>(item: T, locale: string, fields: readonly string[]): T {
  if (locale !== "en") return item
  const copy = { ...item } as Record<string, unknown>
  for (const field of fields) {
    const translated = copy[`${field}En`]
    if (typeof translated === "string" && translated.trim() !== "") copy[field] = translated
  }
  return copy as T
}

export const CLUB_FIELDS = [
  "name",
  "location",
  "shortDescription",
  "description",
  "activityDays",
  "activityHours",
  "activityLocation",
  "fee",
  "contactPerson",
] as const
export const SCHEDULE_FIELDS = ["location", "details"] as const
export const ANNOUNCEMENT_FIELDS = ["title", "summary", "content"] as const

/** スケジュールに付いてくる club (name, color) の名前も翻訳する */
export function localizeSchedule<T extends { club?: { name: string; nameEn?: string | null } | null }>(
  schedule: T,
  locale: string,
): T {
  const localized = localize(schedule, locale, SCHEDULE_FIELDS)
  if (localized.club) return { ...localized, club: localize(localized.club, locale, ["name"]) }
  return localized
}

/** "YYYY-MM-DD" を表示言語の書式にする (タイムゾーンの影響を受けないよう UTC で扱う) */
export function formatDate(date: string, locale: string, withWeekday = false): string {
  const parsed = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return date
  return new Intl.DateTimeFormat(INTL_LOCALE[locale] ?? locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    ...(withWeekday ? { weekday: "short" as const } : {}),
    timeZone: "UTC",
  }).format(parsed)
}

export function monthLabel(year: number, month: number, locale: string): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale] ?? locale, { year: "numeric", month: "long", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month, 1)),
  )
}

export function weekdayLabels(locale: string): string[] {
  const fmt = new Intl.DateTimeFormat(INTL_LOCALE[locale] ?? locale, { weekday: "short", timeZone: "UTC" })
  // 2023-01-01 は日曜日
  return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(Date.UTC(2023, 0, 1 + i))))
}

export type { Locale }
