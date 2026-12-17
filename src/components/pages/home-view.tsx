import Link from "next/link"
import { ArrowRight, Bot, CheckCircle2 } from "lucide-react"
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
        { title: "初始化项目契约", cmd: "npx tikxel init --cwd . --yes", note: "生成 tikxel.json、tikxel.lock.json、cn() 与语义化 tikxel.css。" },
        { title: "按需安装源码组件", cmd: "npx tikxel add button dialog tabs --cwd .", note: "自动递归解析全部依赖，也可传入 --all 安装全部 95 个组件。" },
        { title: "差异对比与安全升级", cmd: "npx tikxel diff --cwd . && npx tikxel update --dry-run", note: "基于 SHA-256 指纹锁防覆盖升级，保护你的本地业务定制。" },
        { title: "双引擎与 AI 诊断", cmd: "npx tikxel doctor --json --cwd .", note: "机器可读 JSON 输出，实时捕获 Skyline 违规类与悬空导入。" }
      ]
    : [
        { title: "Initialize project contract", cmd: "npx tikxel init --cwd . --yes", note: "Creates tikxel.json, tikxel.lock.json, cn(), and semantic tikxel.css tokens." },
        { title: "Install component source", cmd: "npx tikxel add button dialog tabs --cwd .", note: "Resolves transitive dependencies automatically, or pass --all for all 95 components." },
        { title: "Diff & upgrade safely", cmd: "npx tikxel diff --cwd . && npx tikxel update --dry-run", note: "SHA-256 lockfiles protect local edits from silent overwrites." },
        { title: "Run Skyline & AI audit", cmd: "npx tikxel doctor --json --cwd .", note: "Machine-readable JSON diagnostics catch Skyline hazards and dangling imports." }
      ]

  return (
    <div>
      {/* 1. HERO: Kinetic Pixel-Circuit Backdrop + Crisp 2-Line Hierarchy + Live Simulator */}
      <section className="relative overflow-hidden border-b border-[var(--site-border)]">
        <HeroCircuitCanvas />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:px-8 lg:py-22">
          <div className="space-y-6">
            <h1 className="animate-hero-enter text-4xl font-extrabold tracking-[-0.04em] text-[var(--site-ink)] sm:text-6xl lg:text-[4rem] lg:leading-[1.04]">
              <span className="block">{copy.heroLine1}</span>
              <span className="block text-[var(--site-accent)]">{copy.heroLine2}</span>
            </h1>

            <p className="animate-hero-enter-d1 max-w-lg text-base leading-relaxed text-[var(--site-ink-secondary)] sm:text-lg">
              {copy.heroLead}
            </p>

            {/* Primary / Secondary Actions */}
            <div className="animate-hero-enter-d2 flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={localizedHref(locale, "/components/")}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--site-accent)] px-5 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(37,99,235,0.55)] transition hover:bg-[var(--site-accent-hover)]"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={localizedHref(locale, "/ai-coding/")}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--site-border-strong)] bg-[var(--site-surface)]/90 px-4 text-sm font-semibold text-[var(--site-ink)] backdrop-blur-sm transition hover:border-[var(--site-accent)] hover:text-[var(--site-accent)]"
              >
                <Bot className="h-4 w-4 text-[var(--site-teal)]" />
                <span>{copy.ctaAi}</span>
              </Link>
              <Link
                href={localizedHref(locale, "/quick-start/")}
                className="inline-flex h-11 items-center px-2 text-sm font-semibold text-[var(--site-ink-secondary)] transition hover:text-[var(--site-ink)]"
              >
                {copy.ctaSecondary} →
              </Link>
            </div>

            {/* Compact Terminal Install Strip */}
            <div className="animate-hero-enter-d3 max-w-lg pt-1">
              <CodeBlock
                code={`npx tikxel init --cwd . --yes && npx tikxel add button dialog`}
                compact
                copyLabel={copy.copy}
                copiedLabel={copy.copied}
              />
            </div>

            {/* Quiet Proof Strip */}
            <div className="animate-hero-enter-d3 flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-[var(--site-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--site-teal)]" />
                <span className="tabular-nums">{catalog.componentCount}</span> {zh ? "个源码组件" : "components"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--site-teal)]" />
                Tailwind v4
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--site-teal)]" />
                Skyline + WebView
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--site-teal)]" />
                llms-full.txt &amp; JSON CLI
              </span>
            </div>
          </div>

          <div className="animate-hero-enter-d2 w-full">
            <MiniprogramSimulator locale={locale} />
          </div>
        </div>
      </section>

      {/* 2. FEATURED AI-NATIVE SHOWCASE (Top-Priority Spotlight with Animated Pipeline) */}
      <AiAgentShowcase locale={locale} />

      {/* 3. KINETIC 95-COMPONENT TICKER + 7-DOMAIN INDEX */}
      <section className="border-b border-[var(--site-border)] bg-[var(--site-surface)] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl">
                  {zh ? `${catalog.componentCount} 个公开组件，开箱即用。` : `${catalog.componentCount} public components, ready to own.`}
                </h2>
                <p className="text-sm text-[var(--site-ink-secondary)]">
                  {zh
                    ? "点击任意组件芯片即可预览源码、导出符号与依赖图。"
                    : "Click any component chip to inspect live source, exports, and registry dependencies."}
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

        <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal delayMs={80}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {categoryCounts.map(([cat, count]) => (
                <Link
                  key={cat}
                  href={localizedHref(locale, "/components/")}
                  className="group flex flex-col justify-between gap-2 rounded-xl border border-[var(--site-border)] bg-[var(--site-bg)] px-3.5 py-3 transition hover:border-[var(--site-accent)]"
                >
                  <span className="font-mono text-lg font-bold tabular-nums text-[var(--site-ink)] group-hover:text-[var(--site-accent)]">
                    {count}
                  </span>
                  <span className="text-xs font-semibold text-[var(--site-ink-secondary)]">
                    {categoryCopy[cat]?.[locale] ?? cat}
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. SKYLINE + WEBVIEW ENGINEERING MATRIX */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
            <div className="space-y-4">
              <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-[var(--site-ink)] sm:text-4xl">
                {copy.principlesTitle}
              </h2>
              <p className="text-base leading-relaxed text-[var(--site-ink-secondary)]">
                {copy.principlesLead}
              </p>
              <div className="pt-2">
                <Link
                  href={localizedHref(locale, "/skyline/")}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--site-accent)] hover:underline"
                >
                  <span>{zh ? "阅读 Skyline 与 WebView 双引擎架构指南" : "Read the Skyline & WebView dual-engine guide"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)]">
              <div className="grid grid-cols-3 border-b border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-5 py-3 text-xs font-semibold text-[var(--site-ink-muted)]">
                <span>{zh ? "治理维度" : "Invariant"}</span>
                <span>{zh ? "Skyline 引擎规则" : "Skyline Rule"}</span>
                <span>{zh ? "WebView / H5 表现" : "WebView / H5 Parity"}</span>
              </div>
              <div className="divide-y divide-[var(--site-border)]">
                {engineChecks.map((row) => (
                  <div key={row.rule} className="grid grid-cols-1 gap-1 px-5 py-3.5 text-sm sm:grid-cols-3 sm:gap-4">
                    <span className="font-semibold text-[var(--site-ink)]">{row.rule}</span>
                    <span className="font-mono text-xs text-[var(--site-teal)] sm:self-center">{row.skyline}</span>
                    <span className="text-xs text-[var(--site-ink-secondary)] sm:self-center">{row.webview}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. FOUR-COMMAND DETERMINISTIC WORKFLOW */}
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-xl space-y-2 pb-8">
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">{copy.workflowTitle}</h2>
            <p className="text-base text-[var(--site-ink-secondary)]">{copy.workflowLead}</p>
          </div>

          <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {steps.map((step, idx) => (
              <li
                key={step.title}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] p-5 transition hover:border-[var(--site-border-strong)]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[var(--site-surface-subtle)] font-mono text-xs font-bold tabular-nums text-[var(--site-accent)]">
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
      </section>
    </div>
  )
}
