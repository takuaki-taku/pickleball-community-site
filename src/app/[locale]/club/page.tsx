import { redirect } from "@/i18n/navigation"

// /club has no list view of its own; the club list lives at /clubs.
export default async function ClubIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  redirect({ href: "/clubs", locale })
}
