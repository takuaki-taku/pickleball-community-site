"use client"

import { useState } from "react"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { Menu, X, Shield } from "lucide-react"
import { Link } from "@/i18n/navigation"
import LanguageSwitcher from "@/components/LanguageSwitcher"

const NAV_ITEMS = [
  { href: "/", key: "home" },
  { href: "/clubs", key: "clubs" },
  { href: "/schedule", key: "schedule" },
  { href: "/announcement", key: "announcements" },
] as const

export default function Header() {
  const t = useTranslations("Nav")
  const tMeta = useTranslations("Meta")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="" width={32} height={32} className="rounded-md" />
          <span className="hidden font-bold sm:inline-block">{tMeta("siteName")}</span>
        </Link>

        {/* デスクトップナビゲーション */}
        <nav className="hidden items-center md:flex md:gap-6">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium transition-colors hover:text-primary">
              {t(item.key)}
            </Link>
          ))}
          <Link href="/admin" className="flex items-center text-sm font-medium transition-colors hover:text-primary">
            <Shield className="mr-1 h-4 w-4" />
            {t("admin")}
          </Link>
          <LanguageSwitcher />
        </nav>

        {/* モバイルメニューボタン */}
        <button
          className="inline-flex items-center justify-center rounded-md p-2 text-foreground md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? t("closeMenu") : t("openMenu")}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* モバイルナビゲーション */}
      {isMenuOpen && (
        <div className="container md:hidden">
          <nav className="flex flex-col space-y-4 pb-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={closeMenu}
              >
                {t(item.key)}
              </Link>
            ))}
            <Link
              href="/admin"
              className="flex items-center text-sm font-medium transition-colors hover:text-primary"
              onClick={closeMenu}
            >
              <Shield className="mr-1 h-4 w-4" />
              {t("admin")}
            </Link>
            <div>
              <LanguageSwitcher onNavigate={closeMenu} />
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
