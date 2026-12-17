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
    tabZh: "结算抽屉",
    promptEn: "Build a Skyline-safe bottom checkout sheet with loading CTA.",
    promptZh: "生成适配 Skyline 的底部结算抽屉与加载按钮。",
    cliCmd: "npx tikxel info sheet button --json && npx tikxel add sheet button",
    jsonPreview: `{\n  "name": "sheet",\n  "skylineSafe": true,\n  "webviewSafe": true,\n  "registryDependencies": ["layer", "primitives", "state"]\n}`,
    generatedCode: `<Sheet.Root open={open} onOpenChange={setOpen}>\n  <Sheet.Content side="bottom" className="gap-4 p-4">\n    <Sheet.Title>Order Summary</Sheet.Title>\n    <Box className="flex flex-row items-center justify-between">\n      <Text className="text-muted-foreground">Total</Text>\n      <Text className="text-lg font-semibold text-foreground">¥198.00</Text>\n    </Box>\n    <Button full loading={paying} size="lg">Confirm Pay</Button>\n  </Sheet.Content>\n</Sheet.Root>`,
    checksEn: ["App-tree Layer (0 portals)", "Explicit flex-row axis", "Safe-area bottom padding", "doctor --json: 0 issues"],
    checksZh: ["应用树 Layer（零 Portal）", "显式 flex-row 主轴", "底部安全区自动适配", "doctor --json：0 项错误"]
  },
  {
    id: "profile-form",
    tabEn: "Themeable Form",
    tabZh: "多主题表单",
    promptEn: "Create a tokenized profile form with invalid state and native switch.",
    promptZh: "生成支持语义错误态与暗色切换的个人资料表单。",
    cliCmd: "npx tikxel list --search field --json && npx tikxel add field input switch",
    jsonPreview: `{\n  "category": "forms",\n  "count": 22,\n  "skylineSafe": true,\n  "tokens": ["border-input", "border-destructive", "min-h-control-md"]\n}`,
    generatedCode: `<Card className="tikxel-theme p-4">\n  <Field invalid={Boolean(error)}>\n    <FieldLabel required>Display Name</FieldLabel>\n    <Input value={name} invalid={Boolean(error)} onInput={onChange} />\n    {error ? <FieldError>{error}</FieldError> : null}\n  </Field>\n  <Box className="mt-4 flex flex-row items-center justify-between">\n    <Text className="text-sm text-foreground">Push Alerts</Text>\n    <Switch checked={alerts} onCheckedChange={setAlerts} />\n  </Box>\n</Card>`,
    checksEn: ["Semantic HSL tokens", "data-invalid / data-state", "Zero WXSS ring leaks", "Skyline & WebView parity"],
    checksZh: ["纯语义 HSL Token", "完整 data-state 属性", "零 WXSS 阴影风险", "Skyline / WebView 一致"]
  },
  {
    id: "skyline-audit",
    tabEn: "Skyline Audit",
    tabZh: "Skyline 审计",
    promptEn: "Audit the mini-program UI directory for Skyline regressions in CI.",
    promptZh: "在 CI 中自动审计小程序组件目录的 Skyline 规范。",
    cliCmd: "npx tikxel doctor --json --cwd .",
    jsonPreview: `{\n  "ok": true,\n  "target": "taro",\n  "skylineChecks": ["flex-axis", "wxss-shadow", "no-flex-text"],\n  "problemCount": 0\n}`,
    generatedCode: `// Automated AI Agent Verification Gate\nconst report = JSON.parse(execSync("npx tikxel doctor --json").toString())\n// ✓ tikxel.lock.json SHA-256 verified\n// ✓ Zero @radix-ui / ReactDOM / window / document imports\n// ✓ Zero grid-cols-*, shadow-lg, ring-*, backdrop-blur\n// ✓ Zero dangling local imports across src/components/ui`,
    checksEn: ["Machine-readable JSON", "SHA-256 lockfile check", "Blocks web hallucinations", "Ready for Claude / Cursor"],
    checksZh: ["结构化 JSON 诊断", "SHA-256 锁文件校验", "拦截 Web-only 幻觉", "适配 Claude / Cursor"]
  }
]

export function AiAgentShowcase({ locale }: { locale: Locale }) {
  const zh = locale === "zh"
  const [selectedId, setSelectedId] = React.useState(scenarios[0]!.id)
  const [stage, setStage] = React.useState<0 | 1 | 2 | 3>(3)
  const [replayKey, setReplayKey] = React.useState(0)
  const workbenchRef = React.useRef<HTMLDivElement | null>(null)

  const scenario = scenarios.find((s) => s.id === selectedId) ?? scenarios[0]!

  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) {
      setStage(3)
      return
    }
    setStage(0)
    const t1 = window.setTimeout(() => setStage(1), 220)
    const t2 = window.setTimeout(() => setStage(2), 620)
    const t3 = window.setTimeout(() => setStage(3), 1020)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
    }
  }, [selectedId, replayKey])

  const handleWorkbenchMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const el = workbenchRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`)
    el.style.setProperty("--my", `${e.clientY - rect.top}px`)
  }

  const pipelineNodes = zh
    ? [
        { step: 1, title: "读取结构化契约", sub: "llms.txt · info --json", icon: Bot },
        { step: 2, title: "生成 Skyline 源码", sub: "Taro 原语 · 语义 Token", icon: Cpu },
        { step: 3, title: "门禁自动验真", sub: "doctor --json · 0 错误", icon: ShieldCheck }
      ]
    : [
        { step: 1, title: "Query Contract", sub: "llms.txt · info --json", icon: Bot },
        { step: 2, title: "Emit Skyline TSX", sub: "Taro primitives · tokens", icon: Cpu },
        { step: 3, title: "Verify in CI", sub: "doctor --json · 0 issues", icon: ShieldCheck }
      ]

  const checks = zh ? scenario.checksZh : scenario.checksEn

  return (
    <section className="relative overflow-hidden border-b border-[var(--site-border)] bg-[#070b16] text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-72 w-[760px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        {/* Header + Scenario Tabs */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.625rem] lg:leading-[1.1]">
              {zh ? "AI 原生契约，零幻觉生成小程序代码。" : "Built for AI Agents. Zero Web Hallucinations."}
            </h2>
            <p className="max-w-[54ch] text-base leading-[1.65] text-slate-300">
              {zh
                ? "普通组件库常让 AI 误用 Radix Portal 或 CSS Grid。Tikxel 提供 llms-full.txt、AGENTS.md 与 JSON CLI，构成「查契约 → 写源码 → 做审计」闭环。"
                : "Generic libraries let agents emit Radix portals and CSS Grid into WXSS. Tikxel pairs llms-full.txt, AGENTS.md, and JSON CLI checks into one verifiable loop."}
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
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "border-blue-500/90 bg-blue-500/15 text-white shadow-[0_0_24px_-6px_rgba(59,130,246,0.65)]"
                      : "border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-400 transition hover:border-slate-600 hover:text-white cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Open Telemetry Stepper Rail (Flat, No Redundant Outer Cards) */}
        <div className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-5 hidden h-6 w-full -translate-y-1/2 md:block"
            viewBox="0 0 1200 24"
            preserveAspectRatio="none"
          >
            <line x1="160" y1="12" x2="1040" y2="12" stroke="rgba(51,65,85,0.5)" strokeWidth="1" />
            <line x1="160" y1="12" x2="600" y2="12" stroke="#3b82f6" strokeWidth="2" className="animate-beam-flow" />
            <line x1="600" y1="12" x2="1040" y2="12" stroke="#14b8a6" strokeWidth="2" className="animate-beam-flow-delayed" />
          </svg>

          {pipelineNodes.map((node) => {
            const IconComp = node.icon
            const reached = stage >= node.step
            return (
              <div
                key={node.step}
                className={`relative z-10 flex items-center gap-4 transition-opacity duration-300 ${
                  reached ? "opacity-100" : "opacity-45"
                }`}
              >
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/90 bg-[#0b1222]">
                  {reached && stage === node.step && (
                    <span className="animate-pulse-ring absolute inset-0 rounded-xl border border-blue-400/75" />
                  )}
                  <IconComp className={`h-4 w-4 ${node.step === 3 ? "text-teal-400" : "text-blue-400"}`} />
                </div>
                <div className="min-w-0 bg-[#070b16]/95 pr-4">
                  <div className="text-sm font-semibold text-white">{node.title}</div>
                  <div className="truncate font-mono text-xs text-slate-400">{node.sub}</div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Unified Split Architectural Workbench (Single Surface, Zero Nested Cards) */}
        <div
          ref={workbenchRef}
          onPointerMove={handleWorkbenchMove}
          className="group relative mt-10 overflow-hidden rounded-2xl border border-slate-800/90 bg-[#050811] shadow-[0_30px_80px_-24px_rgba(2,6,23,0.9)]"
        >
          {/* Subtle pointer-tracking radial ambient spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(59,130,246,0.09), transparent 70%)"
            }}
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] lg:divide-x lg:divide-slate-800/80">
            {/* Left Pane: Prompt + CLI + JSON Discovery */}
            <div className="flex flex-col justify-between gap-6 p-6 lg:p-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800/70 pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-blue-400" />
                    <span>agent-session.sh</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-teal-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                    JSON CLI
                  </span>
                </div>

                <p className="text-sm font-medium text-slate-100">
                  <span className="mr-2 font-mono text-blue-400">&gt;</span>
                  {zh ? scenario.promptZh : scenario.promptEn}
                </p>

                <div
                  className={`space-y-3 transition-all duration-300 ${
                    stage >= 1 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                  }`}
                >
                  <div className="font-mono text-xs text-teal-300">
                    $ {scenario.cliCmd}
                    {stage === 1 && <span className="animate-caret ml-1 inline-block h-3.5 w-1.5 bg-teal-400 align-middle" />}
                  </div>
                  <pre className="overflow-x-auto border-l-2 border-slate-800 pl-4 font-mono text-[12px] leading-relaxed text-slate-300">
                    <code>{scenario.jsonPreview}</code>
                  </pre>
                </div>
              </div>

              <div
                className={`grid grid-cols-1 gap-2.5 border-t border-slate-800/70 pt-5 sm:grid-cols-2 transition-all duration-300 ${
                  stage >= 3 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-30"
                }`}
              >
                {checks.map((check) => (
                  <div key={check} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                    <span>{check}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Pane: Generated Skyline-Safe TSX + Direct Artifacts */}
            <div className="flex flex-col justify-between gap-6 border-t border-slate-800/80 p-6 lg:border-t-0 lg:p-8">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800/70 pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                    <FileCode2 className="h-3.5 w-3.5 text-teal-400" />
                    <span>src/pages/demo/index.tsx</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span className="text-teal-300">Skyline ✓</span>
                    <span className="text-slate-600">/</span>
                    <span className="text-blue-300">WebView ✓</span>
                  </div>
                </div>

                <pre
                  className={`mt-5 overflow-x-auto font-mono text-[12.5px] leading-[1.7] text-slate-200 transition-all duration-500 ${
                    stage >= 2 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                >
                  <code>{scenario.generatedCode}</code>
                </pre>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/70 pt-5">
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
                      className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300 transition hover:border-blue-500 hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                <Link
                  href={localizedHref(locale, "/ai-coding/")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 transition hover:text-blue-300"
                >
                  <span>{zh ? "AI 接入指南" : "AI Coding Guide"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
