import Link from "next/link"
import { ArrowRight, ArrowUpRight, Bot } from "lucide-react"
import { categoryCopy, localizedHref, siteCopy, type Locale } from "@/lib/i18n"
import type { RegistryCatalog } from "@/lib/registry-data"
import { AiAgentShowcase } from "../ai-agent-showcase"
import { CodeBlock } from "../code-block"
import { ComponentTicker } from "../component-ticker"
import { HeroCircuitCanvas } from "../hero-circuit-canvas"
import { MiniprogramSimulator } from "../miniprogram-simulator"
import { Reveal } from "../reveal"

type HomeViewProps = {
  catalog: RegistryCatalog
  locale: Locale
}

export function HomeView({ catalog, locale }: HomeViewProps) {
  const copy = siteCopy[locale]
  const zh = locale === "zh"

  const categoryCounts = Object.entries(
    catalog.items.reduce<Record<string, number>>((acc, item) => {
      acc[item.category] = (acc[item.category] ?? 0) + 1
      return acc
    }, {})
  )

  const engineChecks = zh
    ? [
        { rule: "显式 Flex 轴向", skyline: "强制 flex-row / flex-col", webview: "与 H5 完全一致" },
        { rule: "文本节点约束", skyline: "禁止 <Text> 作为 flex 容器", webview: "由 <Box> 承载 Pill 与居中" },
        { rule: "阴影与描边", skyline: "使用 .tikxel-shadow / border-*", webview: "无 color-mix() 兼容风险" },
        { rule: "浮层渲染", skyline: "应用树 Layer + catchMove", webview: "零 DOM Portal 依赖" },
        { rule: "尺寸标尺", skyline: "rem2rpx (1rem = 32rpx)", webview: "H5 保留标准 rem" }
      ]
    : [
        { rule: "Explicit Flex Axis", skyline: "flex-row / flex-col enforced", webview: "1:1 parity with WebView & H5" },
        { rule: "Text Node Discipline", skyline: "No display:flex on <Text>", webview: "<Box> wraps pills & fallbacks" },
        { rule: "Shadows & Rings", skyline: ".tikxel-shadow & border-*", webview: "Zero color-mix() failures" },
        { rule: "Overlay Rendering", skyline: "App-tree Layer + catchMove", webview: "Zero ReactDOM portal lock-in" },
        { rule: "Metric Scale", skyline: "rem2rpx (1rem = 32rpx)", webview: "Native browser rem on H5" }
      ]

  const steps = zh
    ? [
        { title: "初始化项目契约", cmd: "npx tikxel init --cwd . --yes", note: "创建 tikxel.json、SHA-256 锁文件、cn() 与语义 Token。" },
        { title: "检索并安装源码", cmd: "npx tikxel list --search sheet --json && npx tikxel add sheet", note: "支持关键词检索与自动依赖解析，也可 --all 全量安装。" },
        { title: "差异对比与防覆盖升级", cmd: "npx tikxel diff --cwd . && npx tikxel update --dry-run", note: "逐行对比本地改动并保护业务定制，升级零静默覆盖。" },
        { title: "双引擎与 AI 门禁审计", cmd: "npx tikxel doctor --json --cwd .", note: "检测 Skyline WXSS 隐患、依赖完整性与悬空本地导入。" }
      ]
    : [
        { title: "Initialize project contract", cmd: "npx tikxel init --cwd . --yes", note: "Scaffolds tikxel.json, SHA-256 lockfile, cn(), and semantic tokens." },
        { title: "Search & install source", cmd: "npx tikxel list --search sheet --json && npx tikxel add sheet", note: "Keyword search and recursive dependency resolution, or --all." },
        { title: "Diff & upgrade safely", cmd: "npx tikxel diff --cwd . && npx tikxel update --dry-run", note: "Line-level diffing and lockfile guards protect custom edits." },
        { title: "Run Skyline & AI audit", cmd: "npx tikxel doctor --json --cwd .", note: "Catches Skyline WXSS hazards, missing deps, and dangling imports." }
      ]

  const capabilitySpecs = zh
    ? [`${catalog.componentCount} 个源码组件`, "Tailwind v4", "Skyline + WebView", "llms-full.txt & JSON CLI"]
    : [`${catalog.componentCount} components`, "Tailwind v4", "Skyline + WebView", "llms-full.txt & JSON CLI"]

  return (
    <div>
      {/* 1. HERO: Spacious Two-Column Stage + Interactive Simulator */}
      <section className="relative overflow-hidden border-b border-[var(--site-border)]">
        <HeroCircuitCanvas />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-16 lg:px-8 lg:py-28">
          <div className="space-y-8">
            <div className="space-y-5">
              <h1 className="animate-hero-enter text-4xl font-extrabold tracking-[-0.04em] text-[var(--site-ink)] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]">
                <span className="block">{copy.heroLine1}</span>
                <span className="block text-[var(--site-accent)]">{copy.heroLine2}</span>
              </h1>

              <p className="animate-hero-enter-d1 max-w-[46ch] text-base leading-[1.65] text-[var(--site-ink-secondary)] sm:text-lg">
                {copy.heroLead}
              </p>
            </div>

            <div className="animate-hero-enter-d2 flex flex-wrap items-center gap-3.5">
              <Link
                href={localizedHref(locale, "/components/")}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--site-accent)] px-6 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(37,99,235,0.5)] transition hover:bg-[var(--site-accent-hover)]"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={localizedHref(locale, "/ai-coding/")}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--site-border-strong)] bg-[var(--site-surface)]/90 px-5 text-sm font-semibold text-[var(--site-ink)] backdrop-blur-sm transition hover:border-[var(--site-accent)] hover:text-[var(--site-accent)]"
              >
                <Bot className="h-4 w-4 text-[var(--site-teal)]" />
                <span>{copy.ctaAi}</span>
              </Link>
            </div>

            <div className="animate-hero-enter-d3 space-y-4">
              <div className="max-w-lg">
                <CodeBlock
                  code="npx tikxel init --cwd . --yes && npx tikxel add button dialog"
                  compact
                  copyLabel={copy.copy}
                  copiedLabel={copy.copied}
                />
              </div>

              <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[var(--site-ink-muted)]">
                {capabilitySpecs.map((spec, index) => (
                  <span key={spec} className="inline-flex items-center gap-3">
                    {index > 0 && <span aria-hidden="true" className="text-[var(--site-border-strong)]">/</span>}
                    <span className="tabular-nums">{spec}</span>
                  </span>
                ))}
              </p>
            </div>
          </div>

          <div className="animate-hero-enter-d2 w-full">
            <MiniprogramSimulator locale={locale} />
          </div>
        </div>
      </section>

      {/* 2. FEATURED AI-NATIVE SPOTLIGHT */}
      <AiAgentShowcase locale={locale} />

      {/* 3. KINETIC 95-COMPONENT TICKER + ARCHITECTURAL DOMAIN LEDGER */}
      <section className="border-b border-[var(--site-border)] bg-[var(--site-surface)] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
              <div className="max-w-2xl space-y-3">
                <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[var(--site-ink)] sm:text-4xl">
                  {zh ? `${catalog.componentCount} 个公开组件，覆盖全业务域。` : `${catalog.componentCount} public components, ready to own.`}
                </h2>
                <p className="text-base leading-relaxed text-[var(--site-ink-secondary)]">
                  {zh
                    ? "点击任意组件芯片即可预览交互、导出符号与完整源码。"
                    : "Click any component chip to inspect live exports, dependencies, and editable TypeScript source."}
                </p>
              </div>
              <Link
                href={localizedHref(locale, "/components/")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--site-accent)] hover:underline"
              >
                <span>{zh ? "打开完整组件浏览器" : "Open Component Explorer"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        <ComponentTicker items={catalog.items} locale={locale} />

        <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal delayMs={60}>
            <div className="grid grid-cols-1 overflow-hidden rounded-2xl border-l border-t border-[var(--site-border)] bg-[var(--site-bg)] sm:grid-cols-2 lg:grid-cols-4">
              {categoryCounts.map(([cat, count]) => (
                <Link
                  key={cat}
                  href={`${localizedHref(locale, "/components/")}?category=${cat}`}
                  className="group flex items-center justify-between border-b border-r border-[var(--site-border)] px-6 py-5 transition hover:bg-[var(--site-surface)]"
                >
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-[var(--site-ink)] group-hover:text-[var(--site-accent)]">
                      {categoryCopy[cat]?.[locale] ?? cat}
                    </div>
                    <div className="font-mono text-xs text-[var(--site-ink-muted)]">{cat}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xl font-bold tabular-nums text-[var(--site-ink)] group-hover:text-[var(--site-accent)]">
                      {count}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--site-ink-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--site-accent)]" />
                  </div>
                </Link>
              ))}
              <Link
                href={localizedHref(locale, "/components/")}
                className="group flex items-center justify-between border-b border-r border-[var(--site-border)] bg-[var(--site-surface-subtle)]/60 px-6 py-5 transition hover:bg-[var(--site-surface)]"
              >
                <div className="space-y-1">
                  <div className="text-sm font-semibold text-[var(--site-accent)]">
                    {zh ? "查看全部分类" : "All Domains"}
                  </div>
                  <div className="font-mono text-xs text-[var(--site-ink-muted)]">index.json</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xl font-bold tabular-nums text-[var(--site-accent)]">
                    {catalog.componentCount}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--site-accent)] transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. SKYLINE + WEBVIEW ENGINEERING MATRIX */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="space-y-5 lg:col-span-5">
              <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[var(--site-ink)] sm:text-4xl">
                {copy.principlesTitle}
              </h2>
              <p className="max-w-[44ch] text-base leading-[1.65] text-[var(--site-ink-secondary)]">
                {copy.principlesLead}
              </p>
              <div className="pt-2">
                <Link
                  href={localizedHref(locale, "/skyline/")}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--site-accent)] hover:underline"
                >
                  <span>{zh ? "阅读 Skyline 与 WebView 双引擎指南" : "Read the Skyline & WebView dual-engine guide"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] lg:col-span-7">
              <div className="hidden grid-cols-3 border-b border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-6 py-3.5 text-xs font-semibold text-[var(--site-ink-muted)] sm:grid">
                <span>{zh ? "治理维度" : "Invariant"}</span>
                <span>{zh ? "Skyline 引擎规则" : "Skyline Rule"}</span>
                <span>{zh ? "WebView / H5 表现" : "WebView / H5 Parity"}</span>
              </div>
              <div className="divide-y divide-[var(--site-border)]">
                {engineChecks.map((row) => (
                  <div
                    key={row.rule}
                    className="grid grid-cols-1 gap-1.5 px-6 py-4.5 text-sm transition hover:bg-[var(--site-surface-subtle)]/40 sm:grid-cols-3 sm:items-center sm:gap-4"
                  >
                    <span className="font-semibold text-[var(--site-ink)]">{row.rule}</span>
                    <span className="font-mono text-xs text-[var(--site-teal)]">{row.skyline}</span>
                    <span className="text-xs text-[var(--site-ink-secondary)]">{row.webview}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. FOUR-COMMAND DETERMINISTIC WORKFLOW */}
      <section className="border-t border-[var(--site-border)] bg-[var(--site-surface)] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
              <div className="max-w-2xl space-y-3">
                <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[var(--site-ink)] sm:text-4xl">
                  {copy.workflowTitle}
                </h2>
                <p className="text-base leading-relaxed text-[var(--site-ink-secondary)]">{copy.workflowLead}</p>
              </div>
              <Link
                href={localizedHref(locale, "/quick-start/")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--site-accent)] hover:underline"
              >
                <span>{copy.ctaSecondary}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {steps.map((step, idx) => (
                <li
                  key={step.title}
                  className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--site-border)] bg-[var(--site-bg)] p-6 transition hover:border-[var(--site-border-strong)] lg:p-7"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--site-surface)] border border-[var(--site-border)] font-mono text-xs font-bold tabular-nums text-[var(--site-accent)]">
                        {idx + 1}
                      </span>
                      <h3 className="text-base font-bold text-[var(--site-ink)]">{step.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--site-ink-secondary)]">{step.note}</p>
                  </div>
                  <CodeBlock code={step.cmd} compact copyLabel={copy.copy} copiedLabel={copy.copied} />
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
