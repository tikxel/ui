import type { Metadata } from "next"
import { SiteShell } from "@/components/site-shell"
import { getRegistryCatalog } from "@/lib/registry-data"

export const metadata: Metadata = {
  title: {
    default: "Tikxel — 面向微信 Skyline 与 WebView 的原子化 Tailwind UI",
    template: "%s · Tikxel UI"
  },
  description:
    "严格面向微信小程序 Skyline 模式设计、全面兼容 WebView 与 Taro React 的原子化 Tailwind CSS v4 源码级组件库。内置 95 个公开组件与 AI 友好契约。"
}

export default function ChineseLayout({ children }: { children: React.ReactNode }) {
  const { version } = getRegistryCatalog()
  return (
    <SiteShell locale="zh" version={version}>
      {children}
    </SiteShell>
  )
}
