import type React from "react"

// <html> と <body> は src/app/[locale]/layout.tsx で言語ごとに描画する
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children
}
