import createIntlMiddleware from "next-intl/middleware"
import { type NextRequest, NextResponse } from "next/server"
import { READ_ONLY_MESSAGE, writesAllowed } from "@/lib/demo-mode"
import { routing } from "@/i18n/routing"

const READ_METHODS = ["GET", "HEAD", "OPTIONS"]
const handleI18nRouting = createIntlMiddleware(routing)

export function middleware(request: NextRequest) {
  // API: 公開デモは閲覧専用 (ALLOW_WRITES="true" のときだけ書き込みを許可)
  if (request.nextUrl.pathname.startsWith("/api/")) {
    if (writesAllowed || READ_METHODS.includes(request.method)) return NextResponse.next()
    return NextResponse.json({ error: READ_ONLY_MESSAGE }, { status: 403 })
  }

  // ページ: 言語ごとのURL (/ja, /en) に振り分ける
  return handleI18nRouting(request)
}

export const config = {
  matcher: ["/api/:path*", "/((?!api|_next|_vercel|.*\\..*).*)"],
}
