import Link from "next/link"
import { ArrowRight, Bot, CheckCircle2, Cpu, FileCode2, Layers, ShieldCheck, Terminal } from "lucide-react"
import { categoryCopy, localizedHref, siteCopy, type Locale } from "@/lib/i18n"
import type { RegistryCatalog } from "@/lib/registry-data"
import { CodeBlock } from "../code-block"
import { MiniprogramSimulator } from "../miniprogram-simulator"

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
        { title: "按需安装源码组件", cmd: "npx tikxel add button dialog tabs --cwd .", note: "自动解析全部 registryDependencies，也可传入 --all 安装全部 95 个组件。" },
        { title: "检查漂移与差异", cmd: "npx tikxel diff --cwd . && npx tikxel update --dry-run", note: "基于 SHA-256 指纹锁安全升级，绝不静默覆盖你的本地定制。" },
        { title: "运行双引擎诊断", cmd: "npx tikxel doctor --cwd .", note: "自动扫描 Skyline 违规原子类、禁用 DOM API 与悬空本地导入。" }
      ]
    : [
        { title: "Initialize project contract", cmd: "npx tikxel init --cwd . --yes", note: "Creates tikxel.json, tikxel.lock.json, cn(), and semantic tikxel.css tokens." },
        { title: "Install component source", cmd: "npx tikxel add button dialog tabs --cwd .", note: "Resolves transitive registryDependencies automatically, or pass --all for all 95 components." },
        { title: "Inspect drift & upgrade safely", cmd: "npx tikxel diff --cwd . && npx tikxel update --dry-run", note: "SHA-256 lockfiles protect local edits from accidental overwrites." },
        { title: "Audit Skyline & WebView health", cmd: "npx tikxel doctor --cwd .", note: "Catches Skyline-unsafe Tailwind utilities, forbidden DOM APIs, and dangling imports." }
      ]

  return (
    <div>
      {/* First Viewport: Editorial Split + Live Interactive WeChat Mini Program Simulator */}
      <section className="border-b border-[var(--site-border)]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:px-8 lg:py-20">
          <div className="space-y-7">
            <h1 className="max-w-2xl text-4xl font-extrabold tracking-[-0.035em] text-[var(--site-ink)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {copy.heroTitle}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--site-ink-secondary)] sm:text-lg">
              {copy.heroLead}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={localizedHref(locale, "/components/")}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--site-accent)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--site-accent-hover)]"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={localizedHref(locale, "/quick-start/")}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--site-border-strong)] bg-[var(--site-surface)] px-5 text-sm font-semibold text-[var(--site-ink)] transition hover:bg-[var(--site-surface-subtle)]"
              >
                <Terminal className="h-4 w-4 text-[var(--site-ink-muted)]" />
                <span>{copy.ctaSecondary}</span>
              </Link>
            </div>

            <div className="max-w-xl pt-1">
              <CodeBlock
                code={`npx tikxel init --cwd . --yes\nnpx tikxel add button card dialog --cwd .`}
                filename="Quick Start · npm package: tikxel"
                copyLabel={copy.copy}
                copiedLabel={copy.copied}
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs font-medium text-[var(--site-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[var(--site-teal)]" />
                <span className="tabular-nums">{catalog.componentCount}</span>{" "}
                {zh ? "个公开组件" : "public components"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[var(--site-teal)]" />
                Tailwind CSS v4
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[var(--site-teal)]" />
                Taro 4 &amp; VPT
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[var(--site-teal)]" />
                {zh ? "零 Radix / 零 DOM API" : "Zero Radix / Zero DOM API"}
              </span>
            </div>
          </div>

          <div className="w-full">
            <MiniprogramSimulator locale={locale} />
          </div>
        </div>
      </section>

      {/* Skyline + WebView Engineering Matrix */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-[var(--site-ink)] sm:text-4xl">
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
                <span>{zh ? "阅读完整的 Skyline 与 WebView 双引擎架构指南" : "Read the full Skyline & WebView dual-engine guide"}</span>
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
      </section>

      {/* Component Taxonomy Index */}
      <section className="border-y border-[var(--site-border)] bg-[var(--site-surface)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {zh ? `全部 ${catalog.componentCount} 个公开组件，覆盖 7 大业务域` : `${catalog.componentCount} public components across 7 domains`}
              </h2>
              <p className="text-sm text-[var(--site-ink-secondary)]">
                {zh
                  ? "每个组件均拥有独立单元测试、语义 Token 契约与可复制 TypeScript 源码。"
                  : "Every component ships with unit tests, semantic token contracts, and inspectable TypeScript source."}
              </p>
            </div>
            <Link
              href={localizedHref(locale, "/components/")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--site-accent)] hover:underline"
            >
              <span>{zh ? "打开组件浏览器" : "Open Component Explorer"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categoryCounts.map(([cat, count]) => (
              <Link
                key={cat}
                href={localizedHref(locale, "/components/")}
                className="group flex items-center justify-between rounded-xl border border-[var(--site-border)] bg-[var(--site-bg)] px-4 py-4 transition hover:border-[var(--site-accent)]"
              >
                <div>
                  <div className="text-sm font-semibold text-[var(--site-ink)] group-hover:text-[var(--site-accent)]">
                    {categoryCopy[cat]?.[locale] ?? cat}
                  </div>
                  <div className="font-mono text-xs text-[var(--site-ink-muted)]">{cat}</div>
                </div>
                <span className="rounded-lg bg-[var(--site-surface)] border border-[var(--site-border)] px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-[var(--site-ink)]">
                  {count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Deterministic CLI Workflow */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl space-y-3 pb-10">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{copy.workflowTitle}</h2>
          <p className="text-base text-[var(--site-ink-secondary)]">{copy.workflowLead}</p>
        </div>

        <ol className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {steps.map((step, idx) => (
            <li
              key={step.title}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] p-6"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[var(--site-surface-subtle)] font-mono text-xs font-bold text-[var(--site-accent)] tabular-nums">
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
      </section>

      {/* AI-Native Engineering Section */}
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1220] p-8 text-slate-100 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                <Bot className="h-3.5 w-3.5" />
                <span>AGENTS.md · llms-full.txt · JSON CLI</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{copy.aiTitle}</h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{copy.aiLead}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="/ui/llms.txt"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  <FileCode2 className="h-3.5 w-3.5" />
                  <span>llms.txt</span>
                </a>
                <a
                  href="/ui/llms-full.txt"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:border-slate-500"
                >
                  <Cpu className="h-3.5 w-3.5" />
                  <span>llms-full.txt</span>
                </a>
                <Link
                  href={localizedHref(locale, "/ai-coding/")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-500"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{zh ? "AI 接入文档" : "AI Integration Guide"}</span>
                </Link>
              </div>
            </div>

            <CodeBlock
              filename="AI Agent CLI Discovery"
              code={`# Inspect any component in structured JSON\nnpx tikxel info dialog --json\n\n# Filter components by domain\nnpx tikxel list --category overlays --json\n\n# Run machine-readable Skyline & import checks\nnpx tikxel doctor --json --cwd .`}
              copyLabel={copy.copy}
              copiedLabel={copy.copied}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
