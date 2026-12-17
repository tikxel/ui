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
    heroTitle: "Atomic Tailwind UI built strictly for WeChat Skyline — ready for WebView.",
    heroLead:
      "Tikxel is a shadcn-style source registry for Taro React and VPT WeChat mini programs. Own clean TypeScript component source, semantic Tailwind v4 tokens, SHA-256 safe upgrades, and AI-native contracts.",
    ctaPrimary: "Explore 95 Components",
    ctaSecondary: "Quick Start",
    installLabel: "Install via npm CLI",
    simEngineSkyline: "Skyline Engine",
    simEngineWebview: "WebView Engine",
    simThemeLabel: "Live Theme",
    principlesTitle: "Engineered from Tailwind UI lessons — adapted to mini-program physics.",
    principlesLead:
      "Modern Tailwind libraries like shadcn/ui proved that source ownership and semantic tokens outlast black-box packages. Tikxel brings that craft inside WeChat Skyline's exact CSS and layout boundaries.",
    workflowTitle: "Four commands from zero to production mini program.",
    workflowLead: "Every step is deterministic, conflict-safe, and auditable by humans and AI agents alike.",
    aiTitle: "Built for AI coding agents from day one.",
    aiLead:
      "Stop fighting AI hallucinations that emit Radix portals or CSS Grid into WXSS. Tikxel ships machine-readable JSON catalogs, llms-full.txt, AGENTS.md, and structured CLI output.",
    footerNote: "MIT Licensed · Open-source atomic UI foundation by Tikxel.",
    switchLang: "中文",
    repoLabel: "GitHub",
    npmLabel: "npm: tikxel",
    searchPlaceholder: "Search 95 components, exports, or categories...",
    noResults: "No matching components found.",
    cliTab: "CLI",
    manualTab: "Source Code",
    copy: "Copy",
    copied: "Copied",
    dependencies: "Registry Dependencies",
    exportsLabel: "Exported Symbols",
    runtimeCompat: "Runtime Compatibility",
    openRegistryJson: "View Registry JSON",
    livePreview: "Interactive Preview"
  },
  zh: {
    brandTagline: "面向微信 Skyline 与 WebView 的原子化 Tailwind CSS v4 组件库",
    heroTitle: "严格面向微信 Skyline 设计，全面兼容 WebView 的原子化 Tailwind UI。",
    heroLead:
      "Tikxel 是面向 Taro React 与 VPT 微信小程序的 shadcn 风格源码级组件注册表。直接拥有可编辑 TypeScript 组件源码、语义化 Tailwind v4 Token、SHA-256 防覆盖升级与 AI 原生契约。",
    ctaPrimary: "浏览 95 个组件",
    ctaSecondary: "快速开始",
    installLabel: "通过 npm CLI 安装",
    simEngineSkyline: "Skyline 引擎",
    simEngineWebview: "WebView 引擎",
    simThemeLabel: "实时主题",
    principlesTitle: "吸取现代 Tailwind 组件库精华，严格收敛至小程序渲染物理边界。",
    principlesLead:
      "shadcn/ui 证明了源码所有权与语义 Token 比黑盒依赖更具生命力。Tikxel 将这套工程体系完整落地到微信 Skyline 严格的布局与 WXSS 规范之中。",
    workflowTitle: "四条命令，从零接入生产级小程序 UI 体系。",
    workflowLead: "每一步都确定、防覆盖，并同时面向人类工程师与 AI Agent 可审计。",
    aiTitle: "从底层为 AI 编程助手而生。",
    aiLead:
      "彻底告别 AI 生成 Radix Portal 或 CSS Grid 导致 WXSS 崩溃的困扰。Tikxel 内置结构化 JSON 目录、llms-full.txt、AGENTS.md 与 `--json` CLI 输出。",
    footerNote: "MIT 开源协议 · Tikxel 原子化小程序组件底座。",
    switchLang: "EN",
    repoLabel: "GitHub",
    npmLabel: "npm: tikxel",
    searchPlaceholder: "搜索 95 个组件、导出符号或分类...",
    noResults: "未找到匹配的组件。",
    cliTab: "CLI 安装",
    manualTab: "组件源码",
    copy: "复制",
    copied: "已复制",
    dependencies: "Registry 依赖",
    exportsLabel: "导出符号",
    runtimeCompat: "双引擎兼容",
    openRegistryJson: "查看 Registry JSON",
    livePreview: "交互预览"
  }
} as const
