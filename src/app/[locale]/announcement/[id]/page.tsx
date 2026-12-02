import { getTranslations, setRequestLocale } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { ArrowLeft, Calendar } from "lucide-react"
import { getAnnouncementById } from "@/lib/db-prisma"
import { notFound } from "next/navigation"
import { ANNOUNCEMENT_FIELDS, formatDate, localize } from "@/lib/localize"

interface AnnouncementDetailPageProps {
  params: Promise<{ locale: string; id: string }>
}

export async function generateMetadata({ params }: AnnouncementDetailPageProps) {
  const { locale, id } = await params
  const found = await getAnnouncementById(id)
  return found ? { title: localize(found, locale, ANNOUNCEMENT_FIELDS).title } : {}
}

export default async function AnnouncementDetailPage({ params }: AnnouncementDetailPageProps) {
  const { locale, id } = await params
  setRequestLocale(locale)
  const t = await getTranslations("Announcements")
  const found = await getAnnouncementById(id)

  if (!found) {
    notFound()
  }

  const announcement = localize(found, locale, ANNOUNCEMENT_FIELDS)

  return (
    <div className="container px-4 py-12 md:px-6 md:py-16 lg:py-20">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/announcement"
          className="mb-8 inline-flex items-center text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          {t("back")}
        </Link>

        <article className="prose prose-stone mx-auto max-w-none dark:prose-invert">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(announcement.date, locale)}</span>
          </div>
          <h1 className="mt-2">{announcement.title}</h1>

          {announcement.content.split("\n\n").map((paragraph, index) => (
            <p key={index} className="whitespace-pre-line">{paragraph}</p>
          ))}
        </article>
      </div>
    </div>
  )
}
