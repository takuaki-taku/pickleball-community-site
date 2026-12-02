import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import Image from "next/image"
import { MapPin, Users, ArrowRight } from "lucide-react"
import { getClubs } from "@/lib/db-prisma"
import { alternatesFor } from "@/lib/seo"
import { CLUB_FIELDS, localize } from "@/lib/localize"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Meta" })
  return { title: t("clubsTitle"), alternates: alternatesFor(locale, "/clubs") }
}

export default async function ClubsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("Clubs")
  const clubs = (await getClubs())
    .map((c) => localize(c, locale, CLUB_FIELDS))
    .sort((a, b) => a.name.localeCompare(b.name, locale))

  return (
    <div className="container px-4 py-12 md:px-6 md:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">{t("title")}</h1>
        <p className="mb-8 text-lg text-muted-foreground">
          {t("lead")}
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clubs.map((club) => (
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
                <h2 className="text-xl font-bold group-hover:text-primary">{club.name}</h2>
                <div className="mt-2 flex items-center text-sm text-muted-foreground">
                  <MapPin className="mr-1 h-4 w-4" />
                  {club.location}
                </div>
                <div className="mt-1 flex items-center text-sm text-muted-foreground">
                  <Users className="mr-1 h-4 w-4" />
                  {t("members", { count: club.memberCount })}
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{club.shortDescription}</p>
                <div className="mt-4 flex items-center text-sm font-medium text-primary">
                  {t("viewDetails")}
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
