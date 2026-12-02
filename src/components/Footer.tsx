import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"

const LINKS = [
  { href: "/", key: "home" },
  { href: "/clubs", key: "clubs" },
  { href: "/schedule", key: "schedule" },
  { href: "/announcement", key: "announcements" },
] as const

export default async function Footer() {
  const t = await getTranslations("Footer")
  const tNav = await getTranslations("Nav")
  const tMeta = await getTranslations("Meta")

  return (
    <footer className="border-t bg-muted/40">
      <div className="container py-8 md:py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="mb-4 text-lg font-semibold">{tMeta("siteName")}</h3>
            <p className="text-sm text-muted-foreground">{t("description")}</p>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">{t("links")}</h3>
            <nav className="flex flex-col space-y-2">
              {LINKS.map((item) => (
                <Link key={item.href} href={item.href} className="text-sm text-muted-foreground hover:text-foreground">
                  {tNav(item.key)}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">{t("contact")}</h3>
            <p className="text-sm text-muted-foreground">
              {t("contactBody")}
              <br />
              <a href="mailto:info@example.com" className="text-primary hover:underline">
                info@example.com
              </a>
            </p>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {t("copyright")}
        </div>
      </div>
    </footer>
  )
}
