import type { Metadata } from "next"
import { JetBrains_Mono, Manrope } from "next/font/google"
import "./globals.css"

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap"
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap"
})

export const metadata: Metadata = {
  title: {
    default: "Tikxel — Atomic Tailwind CSS v4 UI for WeChat Skyline & WebView",
    template: "%s · Tikxel UI"
  },
  description:
    "Source-first atomic Tailwind CSS v4 component registry for WeChat Mini Programs (Skyline & WebView) and Taro React. 95 components, SHA-256 upgrades, and AI-native contracts.",
  icons: {
    icon: "/ui/tikxel-mark.svg"
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="font-[family-name:var(--font-sans),'PingFang_SC','Hiragino_Sans_GB','Noto_Sans_SC',sans-serif] antialiased">
        {children}
      </body>
    </html>
  )
}
