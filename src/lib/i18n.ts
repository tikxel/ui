// Bilingual copy registry (English default, Chinese at /zh). Single source for site navigation and labels.
export type Locale = "en" | "zh"

export function localePrefix(locale: Locale): string {
  return locale === "zh" ? "/zh" : ""
}

export function localizedHref(locale: Locale, route: string): string {
  const clean = route.startsWith("/") ? route : `/${route}`
  if (locale === "zh") {
    return clean === "/" ? "/zh/" : `/zh${clean}`
  }
  return clean
}

export const navItems: Array<{ key: string; route: string; en: string; zh: string }> = [
  { key: "quick-start", route: "/quick-start/", en: "Quick Start", zh: "快速开始" },
  { key: "components", route: "/components/", en: "Components", zh: "组件库" },
  { key: "skyline", route: "/skyline/", en: "Skyline & WebView", zh: "Skyline 双引擎" },
  { key: "theme", route: "/theme/", en: "Theming", zh: "主题与 Token" },
  { key: "cli", route: "/cli/", en: "CLI", zh: "命令行" },
  { key: "registry", route: "/registry/", en: "Registry", zh: "Registry" },
  { key: "ai-coding", route: "/ai-coding/", en: "AI Coding", zh: "AI 编程" }
]

export const categoryCopy: Record<string, { en: string; zh: string }> = {
  all: { en: "All Components", zh: "全部组件" },
  actions: { en: "Actions", zh: "操作与触发" },
  forms: { en: "Forms & Inputs", zh: "表单与输入" },
  layout: { en: "Layout & Structure", zh: "布局与结构" },
  navigation: { en: "Navigation", zh: "导航与切换" },
  overlays: { en: "Overlays & Dialogs", zh: "弹层与浮层" },
  feedback: { en: "Feedback & Status", zh: "反馈与状态" },
  "data-display": { en: "Data Display", zh: "数据展示" }
}

export const siteCopy = {
  en: {
    brandTagline: "Atomic Tailwind CSS v4 UI for WeChat Skyline & WebView",
    heroLine1: "Skyline-First UI.",
    heroLine2: "AI-Native by Core.",
    heroLead:
      "Atomic Tailwind CSS v4 source components for WeChat Mini Programs — engineered for Skyline, WebView, and AI coding agents.",
    ctaPrimary: "Explore 95 Components",
    ctaAi: "AI Coding & llms.txt",
    ctaSecondary: "Quick Start",
    installLabel: "Install via npm CLI",
    principlesTitle: "Tailwind UI craft — disciplined for Skyline physics.",
    principlesLead:
      "Own clean TypeScript source instead of opaque packages. Every component is mechanically verified against Skyline and WebView invariants.",
    workflowTitle: "Four commands to production.",
    workflowLead: "Deterministic, SHA-256 lockfile protected, and auditable by both engineers and AI agents.",
    footerNote: "MIT Licensed · Open-source atomic UI foundation by Tikxel.",
    switchLang: "中文",
    searchPlaceholder: "Search 95 components, exports, or categories...",
    noResults: "No matching components found.",
    cliTab: "CLI",
    manualTab: "Source Code",
    copy: "Copy",
    copied: "Copied",
    dependencies: "Registry Dependencies",
    exportsLabel: "Exported Symbols",
    openRegistryJson: "View Registry JSON",
    livePreview: "Interactive Preview"
  },
  zh: {
    brandTagline: "面向微信 Skyline 与 WebView 的原子化 Tailwind CSS v4 组件库",
    heroLine1: "Skyline 优先，",
    heroLine2: "AI 原生组件库。",
    heroLead:
      "面向微信小程序的原子化 Tailwind CSS v4 源码组件库 — 严格适配 Skyline 与 WebView，让人类与 AI 都能零幻觉直出。",
    ctaPrimary: "浏览 95 个组件",
    ctaAi: "AI 编程与 llms.txt",
    ctaSecondary: "快速开始",
    installLabel: "通过 npm CLI 安装",
    principlesTitle: "吸收现代 Tailwind 精华，严格贴合 Skyline 渲染边界。",
    principlesLead:
      "告别黑盒依赖，直接拥有可编辑的 TypeScript 组件源码。全部 95 个组件均经过 Skyline 与 WebView 自动化门禁校验。",
    workflowTitle: "四条命令，直达生产环境。",
    workflowLead: "确定性构建、SHA-256 防覆盖锁文件保护，面向人类工程师与 AI Agent 同样透明可审计。",
    footerNote: "MIT 开源协议 · Tikxel 原子化小程序组件底座。",
    switchLang: "EN",
    searchPlaceholder: "搜索 95 个组件、导出符号或分类...",
    noResults: "未找到匹配的组件。",
    cliTab: "CLI 安装",
    manualTab: "组件源码",
    copy: "复制",
    copied: "已复制",
    dependencies: "Registry 依赖",
    exportsLabel: "导出符号",
    openRegistryJson: "查看 Registry JSON",
    livePreview: "交互预览"
  }
} as const
