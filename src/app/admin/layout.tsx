import type React from "react"
import { READ_ONLY_MESSAGE, writesAllowed } from "@/lib/demo-mode"

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {!writesAllowed && (
        <p role="status" className="border-b bg-muted px-4 py-3 text-center text-sm font-medium">
          {READ_ONLY_MESSAGE}（追加・編集・削除・画像アップロードは無効です）
        </p>
      )}
      {children}
    </>
  )
}
