import type { Metadata, Viewport } from "next"
import { cookies } from "next/headers"
import type { ReactNode } from "react"
import { LanguageProvider } from "@/components/language-provider"
import type { Language } from "@/lib/types"
import "./globals.css"

export const metadata: Metadata = {
  title: "Alan Maizon — Software developer",
  description:
    "Alan Maizon is a software developer building thoughtful digital experiences across 3D, creative tools, and AI.",
}

export const viewport: Viewport = {
  themeColor: "#FDF3E3",
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies()
  const saved = cookieStore.get("ps_lang")?.value
  const initialLang: Language = saved === "es" ? "es" : "en"

  return (
    <html lang={initialLang} className="bg-background">
      <body className="font-sans antialiased">
        <LanguageProvider initialLang={initialLang}>{children}</LanguageProvider>
      </body>
    </html>
  )
}
