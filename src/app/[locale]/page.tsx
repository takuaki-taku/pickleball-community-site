import Image from "next/image"
import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { ArrowRight, Calendar, Info, Users, MapPin } from "lucide-react"
import { getLatestAnnouncements, getClubs, getSchedules } from "@/lib/db-prisma"
import { alternatesFor } from "@/lib/seo"
import {
  ANNOUNCEMENT_FIELDS,
  CLUB_FIELDS,
  formatDate,
  localize,
  localizeSchedule,
} from "@/lib/localize"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return { alternates: alternatesFor(locale) }
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("Home")

  const announcements = (await getLatestAnnouncements(3)).map((a) => localize(a, locale, ANNOUNCEMENT_FIELDS))
  const clubs = (await getClubs())
    .map((c) => localize(c, locale, CLUB_FIELDS))
    .sort((a, b) => a.name.localeCompare(b.name, locale))
  const allSchedules = (await getSchedules()).map((s) => localizeSchedule(s, locale))

  // 直近のスケジュールを取得（3件）
  const schedules = allSchedules
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3)
    .map((schedule) => ({
      ...schedule,
      teamName: schedule.club.name,
      teamColor: schedule.club.color,
      teamId: schedule.clubId,
    }))

  // トップページには3つだけ表示
  const topClubs = clubs.slice(0, 3)

  return (
    <div className="flex flex-col gap-12 pb-8 pt-6 md:gap-16 md:pb-16 md:pt-10 lg:pb-24 lg:pt-16">
      {/* ヒーローセクション */}
      <section className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
                {t("heroTitle")}
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                {t("heroLead")}
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link
                href="/schedule"
                className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {t("viewSchedule")}
              </Link>
              <Link
                href="/clubs"
                className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {t("findClubs")}
              </Link>
            </div>
          </div>
          <Image
            src="/toppage.png"
            width={600}
            height={400}
            alt={t("heroAlt")}
            className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center"
          />
        </div>
      </section>

      {/* ピックルボールについて */}
      <section className="bg-muted/50 py-12">
        <div className="container px-4 md:px-6">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{t("aboutTitle")}</h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              {t("aboutText")}
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8">
              <div className="flex flex-col items-center space-y-2 rounded-lg border bg-background p-4 shadow-sm">
                <div className="rounded-full bg-primary/10 p-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6 text-primary"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="m4.9 4.9 14.2 14.2" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">{t("featureBeginnerTitle")}</h3>
                <p className="text-sm text-muted-foreground">{t("featureBeginnerBody")}</p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border bg-background p-4 shadow-sm">
                <div className="rounded-full bg-primary/10 p-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6 text-primary"
                  >
                    <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z" />
                    <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">{t("featureSocialTitle")}</h3>
                <p className="text-sm text-muted-foreground">{t("featureSocialBody")}</p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border bg-background p-4 shadow-sm">
                <div className="rounded-full bg-primary/10 p-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6 text-primary"
                  >
                    <path d="M6.5 6.5 17.5 17.5" />
                    <path d="M16 7a1 1 0 1 0 2 0a1 1 0 0 0-2 0" />
                    <path d="M7 16a1 1 0 1 0 2 0a1 1 0 0 0-2 0" />
                    <path d="M3.34 7A10 10 0 0 1 12 2a10 10 0 0 1 8.66 5" />
                    <path d="M20.66 17A10 10 0 0 1 12 22a10 10 0 0 1-8.66-5" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">{t("featureActiveTitle")}</h3>
                <p className="text-sm text-muted-foreground">{t("featureActiveBody")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* クラブ紹介 */}
      <section className="container px-4 md:px-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold tracking-tight">{t("clubsHeading")}</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {topClubs.map((club) => (
              <Link
                key={club.id}
                href={`/club/${club.id}`}
                className="group overflow-hidden rounded-lg border shadow-sm transition-all hover:shadow-md"
              >
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={club.imageUrl || "/placeholder.svg?height=200&width=300"}
                    alt={club.name}
                    width={300}
                    height={200}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-bold group-hover:text-primary">{club.name}</h3>
                  <div className="mt-2 flex items-center text-sm text-muted-foreground">
                    <MapPin className="mr-1 h-4 w-4" />
                    {club.location}
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{club.shortDescription}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex justify-end">
            <Link href="/clubs" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
              {t("viewAllClubs")}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 最新のお知らせ */}
      <section className="container px-4 md:px-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Info className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold tracking-tight">{t("announcementsHeading")}</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {announcements.map((announcement) => (
              <div key={announcement.id} className="flex flex-col space-y-2 rounded-lg border p-4 shadow-sm">
                <div className="text-sm text-muted-foreground">{formatDate(announcement.date, locale)}</div>
                <h3 className="line-clamp-2 text-lg font-bold">{announcement.title}</h3>
                <p className="line-clamp-3 text-sm text-muted-foreground">{announcement.summary}</p>
                <Link
                  href={`/announcement/${announcement.id}`}
                  className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                >
                  {t("viewDetails")}
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
          <div className="flex justify-end">
            <Link
              href="/announcement"
              className="inline-flex items-center text-sm font-medium text-primary hover:underline"
            >
              {t("viewAllAnnouncements")}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 直近のスケジュール */}
      <section className="container px-4 md:px-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold tracking-tight">{t("scheduleHeading")}</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {schedules.map((schedule) => (
              <div key={schedule.id} className="flex flex-col space-y-2 rounded-lg border p-4 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: schedule.teamColor }}></div>
                  <Link href={`/club/${schedule.teamId}`} className="font-medium hover:text-primary hover:underline">
                    {schedule.teamName}
                  </Link>
                </div>
                <div className="text-sm text-muted-foreground">
                  {formatDate(schedule.date, locale, true)} {schedule.time}
                </div>
                <div className="text-sm">
                  <span className="font-medium">{t("place")}</span> {schedule.location}
                </div>
                <p className="line-clamp-2 text-sm text-muted-foreground">{schedule.details}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-end">
            <Link
              href="/schedule"
              className="inline-flex items-center text-sm font-medium text-primary hover:underline"
            >
              {t("viewAllSchedules")}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
