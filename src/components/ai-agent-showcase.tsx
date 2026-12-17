"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, Bot, CheckCircle2, Cpu, FileCode2, Play, ShieldCheck, Sparkles, Terminal } from "lucide-react"
import { localizedHref, type Locale } from "@/lib/i18n"

type Scenario = {
  id: string
  tabEn: string
  tabZh: string
  promptEn: string
  promptZh: string
  cliCmd: string
  jsonPreview: string
  generatedCode: string
  checksEn: string[]
  checksZh: string[]
}

const scenarios: Scenario[] = [
  {
    id: "checkout-sheet",
    tabEn: "Checkout Sheet",
    tabZh: "结算底部抽屉",
    promptEn: "Build a Skyline-safe bottom checkout sheet with loading CTA.",
    promptZh: "生成一个严格适配 Skyline 的底部结算抽屉与加载按钮。",
    cliCmd: "npx tikxel info sheet button --json && npx tikxel add sheet button",
    jsonPreview: `{\n  "name": "sheet",\n  "skylineSafe": true,\n  "webviewSafe": true,\n  "registryDependencies": ["layer", "primitives", "state"]\n}`,
    generatedCode: `<Sheet.Root open={open} onOpenChange={setOpen}>\n  <Sheet.Content side="bottom" className="gap-4 p-4">\n    <Sheet.Title>Order Summary</Sheet.Title>\n    <Box className="flex flex-row items-center justify-between">\n      <Text className="text-muted-foreground">Total</Text>\n      <Text className="text-lg font-semibold text-foreground">¥198.00</Text>\n    </Box>\n    <Button full loading={paying} size="lg">Confirm Pay</Button>\n  </Sheet.Content>\n</Sheet.Root>`,
    checksEn: ["App-tree Layer (0 DOM portals)", "Explicit flex-row axis", "Safe-area bottom padding", "doctor --json: 0 issues"],
    checksZh: ["应用树 Layer（零 DOM Portal）", "显式 flex-row 主轴", "底部安全区自动适配", "doctor --json：0 项错误"]
  },
  {
    id: "profile-form",
    tabEn: "Themeable Form",
    tabZh: "多主题表单",
    promptEn: "Create a tokenized profile form with invalid state and native switch.",
    promptZh: "创建一个支持语义错误态与暗色切换的个人资料表单。",
    cliCmd: "npx tikxel list --category forms --json && npx tikxel add field input switch",
    jsonPreview: `{\n  "category": "forms",\n  "count": 22,\n  "skylineSafe": true,\n  "tokens": ["border-input", "border-destructive", "min-h-control-md"]\n}`,
    generatedCode: `<Card className="tikxel-theme p-4">\n  <Field invalid={Boolean(error)}>\n    <FieldLabel required>Display Name</FieldLabel>\n    <Input value={name} invalid={Boolean(error)} onInput={onChange} />\n    {error ? <FieldError>{error}</FieldError> : null}\n  </Field>\n  <Box className="mt-4 flex flex-row items-center justify-between">\n    <Text className="text-sm text-foreground">Push Alerts</Text>\n    <Switch checked={alerts} onCheckedChange={setAlerts} />\n  </Box>\n</Card>`,
    checksEn: ["Semantic HSL tokens only", "data-invalid & data-state hooks", "Zero Tailwind v4 ring/shadow leaks", "Skyline & WebView 1:1 parity"],
    checksZh: ["纯语义 HSL Token 样式", "完整 data-invalid / data-state 属性", "零 WXSS 阴影与 ring 风险", "Skyline 与 WebView 1:1 一致"]
  },
  {
    id: "skyline-audit",
    tabEn: "Skyline Audit",
    tabZh: "Skyline 兼容审计",
    promptEn: "Audit the mini-program UI directory for Skyline regressions in CI.",
    promptZh: "在 CI 中自动审计整个小程序目录的 Skyline 规范与悬空导入。",
    cliCmd: "npx tikxel doctor --json --cwd .",
    jsonPreview: `{\n  "ok": true,\n  "target": "taro",\n  "skylineChecks": ["flex-axis", "no-grid", "no-flex-text", "wxss-shadow"],\n  "problemCount": 0\n}`,
    generatedCode: `// Automated AI Agent Verification Gate\nconst report = JSON.parse(execSync("npx tikxel doctor --json").toString())\n// ✓ tikxel.lock.json SHA-256 verified\n// ✓ Zero @radix-ui / ReactDOM / window / document imports\n// ✓ Zero grid-cols-*, space-x-*, translate-*, backdrop-blur\n// ✓ Zero dangling local imports across src/components/ui`,
    checksEn: ["Machine-readable JSON diagnostics", "SHA-256 lockfile drift check", "Blocks web-only AI hallucinations", "Ready for Claude / Cursor / Codex"],
    checksZh: ["结构化 JSON 机器可读诊断", "SHA-256 锁文件漂移校验", "自动拦截 AI 的 Web-only 幻觉", "即插即用 Claude / Cursor / Codex"]
  }
]

export function AiAgentShowcase({ locale }: { locale: Locale }) {
  const zh = locale === "zh"
  const [selectedId, setSelectedId] = React.useState(scenarios[0]!.id)
  const [stage, setStage] = React.useState<0 | 1 | 2 | 3>(3)
  const [replayKey, setReplayKey] = React.useState(0)

  const scenario = scenarios.find((s) => s.id === selectedId) ?? scenarios[0]!

  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) {
      setStage(3)
      return
    }
    setStage(0)
    const t1 = window.setTimeout(() => setStage(1), 240)
    const t2 = window.setTimeout(() => setStage(2), 680)
    const t3 = window.setTimeout(() => setStage(3), 1120)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
    }
  }, [selectedId, replayKey])

  const pipelineNodes = zh
    ? [
        { step: 1, title: "AI Agent 读取契约", sub: "llms.txt · AGENTS.md · info --json", icon: Bot },
        { step: 2, title: "生成 Skyline 源码", sub: "Taro 原语 · 语义 Token · Layer", icon: Cpu },
        { step: 3, title: "双引擎自动验真", sub: "doctor --json · 0 违规通过", icon: ShieldCheck }
      ]
    : [
        { step: 1, title: "Agent Reads Contract", sub: "llms.txt · AGENTS.md · info --json", icon: Bot },
        { step: 2, title: "Emits Skyline TSX", sub: "Taro primitives · semantic tokens", icon: Cpu },
        { step: 3, title: "Verified Dual-Engine", sub: "doctor --json · 0 violations", icon: ShieldCheck }
      ]

  const checks = zh ? scenario.checksZh : scenario.checksEn

  return (
    <section className="relative border-b border-[var(--site-border)] bg-[#080d1a] text-slate-100 overflow-hidden">
      {/* Subtle architectural top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-64 w-[680px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        {/* Section Header + Prompt Switcher */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
              {zh ? "AI 原生工程契约，让 Agent 零幻觉写小程序。" : "Built for AI Agents — Zero Web-Only Hallucinations."}
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {zh
                ? "普通组件库让 AI 频繁生成 Radix Portal、CSS Grid 或浏览器 DOM API。Tikxel 内置 llms-full.txt、AGENTS.md、Cursor 规则与 JSON CLI，形成「查询 → 生成 → 校验」闭环。"
                : "Generic UI libraries let AI agents hallucinate Radix portals and CSS Grid into WXSS. Tikxel pairs llms-full.txt, AGENTS.md, Cursor rules, and JSON CLI diagnostics into a deterministic loop."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {scenarios.map((item) => {
              const active = item.id === scenario.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "border-blue-500 bg-blue-500/15 text-white shadow-[0_0_24px_-6px_rgba(59,130,246,0.65)]"
                      : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  <Sparkles className={`h-3.5 w-3.5 ${active ? "text-teal-400" : "text-slate-500"}`} />
                  <span>{zh ? item.tabZh : item.tabEn}</span>
                </button>
              )
            })}
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              aria-label={zh ? "重播动画" : "Replay pipeline"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition hover:border-slate-600 hover:text-white cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Animated Data-Beam Pipeline Strip */}
        <div className="relative mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Connecting animated SVG beams on desktop */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/2 hidden h-12 w-full -translate-y-1/2 md:block"
            viewBox="0 0 1200 48"
            preserveAspectRatio="none"
          >
            <line x1="200" y1="24" x2="1000" y2="24" stroke="rgba(51,65,85,0.65)" strokeWidth="1.5" />
            <line x1="200" y1="24" x2="600" y2="24" stroke="#3b82f6" strokeWidth="2" className="animate-beam-flow" />
            <line x1="600" y1="24" x2="1000" y2="24" stroke="#14b8a6" strokeWidth="2" className="animate-beam-flow-delayed" />
          </svg>

          {pipelineNodes.map((node) => {
            const IconComp = node.icon
            const reached = stage >= node.step
            return (
              <div
                key={node.step}
                className={`relative z-10 flex items-center gap-3.5 rounded-xl border px-4 py-3.5 transition-all duration-300 ${
                  reached
                    ? "border-slate-700/90 bg-slate-900/95 shadow-[0_12px_32px_-12px_rgba(37,99,235,0.35)]"
                    : "border-slate-800/70 bg-slate-950/60 opacity-55"
                }`}
              >
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-950">
                  {reached && stage === node.step && (
                    <span className="animate-pulse-ring absolute inset-0 rounded-lg border border-blue-400/70" />
                  )}
                  <IconComp className={`h-4.5 w-4.5 ${node.step === 3 ? "text-teal-400" : "text-blue-400"}`} />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white">{node.title}</div>
                  <div className="truncate font-mono text-[11px] text-slate-400">{node.sub}</div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Interactive Split Terminal + Generated Code Panel */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          {/* Left: Prompt + JSON Discovery */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#050811] p-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-blue-400" />
                  <span>agent-session.sh</span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-teal-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                  JSON CLI
                </span>
              </div>

              <div className="rounded-lg border border-slate-800/90 bg-slate-900/60 px-3.5 py-2.5 text-xs text-slate-200">
                <span className="mr-2 font-mono text-blue-400">&gt;</span>
                {zh ? scenario.promptZh : scenario.promptEn}
              </div>

              <div
                className={`space-y-2 transition-all duration-300 ${
                  stage >= 1 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                }`}
              >
                <div className="font-mono text-xs text-teal-300">
                  $ {scenario.cliCmd}
                  {stage === 1 && <span className="animate-caret ml-1 inline-block h-3.5 w-1.5 bg-teal-400 align-middle" />}
                </div>
                <pre className="overflow-x-auto rounded-lg border border-slate-800/80 bg-slate-950/90 p-3 font-mono text-[12px] leading-relaxed text-slate-300">
                  <code>{scenario.jsonPreview}</code>
                </pre>
              </div>
            </div>

            {/* Verification check chips */}
            <div
              className={`grid grid-cols-1 gap-2 border-t border-slate-800/80 pt-4 sm:grid-cols-2 transition-all duration-300 ${
                stage >= 3 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-30"
              }`}
            >
              {checks.map((check) => (
                <div key={check} className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                  <span>{check}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Generated Skyline-Safe TSX */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#050811] p-5">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                  <FileCode2 className="h-3.5 w-3.5 text-teal-400" />
                  <span>src/pages/demo/index.tsx</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px]">
                  <span className="rounded bg-teal-500/15 px-2 py-0.5 text-teal-300">Skyline ✓</span>
                  <span className="rounded bg-blue-500/15 px-2 py-0.5 text-blue-300">WebView ✓</span>
                </div>
              </div>

              <pre
                className={`mt-4 overflow-x-auto font-mono text-[12.5px] leading-6 text-slate-200 transition-all duration-500 ${
                  stage >= 2 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
              >
                <code>{scenario.generatedCode}</code>
              </pre>
            </div>

            {/* Direct AI Context Artifacts Bar */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { label: "llms.txt", href: "/ui/llms.txt" },
                  { label: "llms-full.txt", href: "/ui/llms-full.txt" },
                  { label: "r/catalog.json", href: "/ui/r/catalog.json" },
                  { label: "r/schema.json", href: "/ui/r/schema.json" }
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200 transition hover:border-blue-500 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <Link
                href={localizedHref(locale, "/ai-coding/")}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300"
              >
                <span>{zh ? "查看 AI 编程接入指南" : "AI Coding Guide"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
