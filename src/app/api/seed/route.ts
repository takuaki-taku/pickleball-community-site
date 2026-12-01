import { NextResponse } from "next/server"
import { seedDatabase } from "@/lib/db-prisma"
import { READ_ONLY_MESSAGE, writesAllowed } from "@/lib/demo-mode"

// 初期データを投入するためのエンドポイント
export async function GET() {
  if (!writesAllowed) {
    return NextResponse.json({ success: false, error: READ_ONLY_MESSAGE }, { status: 403 })
  }

  try {
    await seedDatabase()
    return NextResponse.json({ success: true, message: "初期データを投入しました" })
  } catch (error) {
    console.error("初期データの投入に失敗しました:", error)
    return NextResponse.json({ success: false, error: "初期データの投入に失敗しました" }, { status: 500 })
  }
}
