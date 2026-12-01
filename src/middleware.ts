import { type NextRequest, NextResponse } from "next/server"
import { READ_ONLY_MESSAGE, writesAllowed } from "@/lib/demo-mode"

const READ_METHODS = ["GET", "HEAD", "OPTIONS"]

export function middleware(request: NextRequest) {
  if (writesAllowed || READ_METHODS.includes(request.method)) {
    return NextResponse.next()
  }

  return NextResponse.json({ error: READ_ONLY_MESSAGE }, { status: 403 })
}

export const config = {
  matcher: "/api/:path*",
}
