import { siteCopy, type Locale } from "@/lib/i18n"
import type { ComponentWithSource } from "@/lib/registry-data"
import { ComponentExplorer } from "../component-explorer"

export function ComponentsView({ components, locale }: { components: ComponentWithSource[]; locale: Locale }) {
  const zh = locale === "zh"
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8 max-w-3xl space-y-2.5">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {zh ? `组件浏览器（${components.length}）` : `Components (${components.length})`}
        </h1>
        <p className="text-base text-[var(--site-ink-secondary)]">
          {zh
            ? "全部 95 个公开组件均通过 Skyline 与 WebView 双引擎规则校验。支持即时搜索、预览、CLI 安装与一键复制真实 TypeScript 源码。"
            : `All ${components.length} public components are verified for WeChat Skyline & WebView parity. Search, inspect exports and dependencies, and copy CLI commands or TypeScript source.`}
        </p>
        <p className="font-mono text-xs text-[var(--site-ink-muted)]">
          {siteCopy[locale].installLabel}: npx tikxel add &lt;name&gt; · npx tikxel add --all
        </p>
      </div>

      <ComponentExplorer components={components} locale={locale} />
    </div>
  )
}
