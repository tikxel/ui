"use client"

import * as React from "react"
import { Bell, Check, Layers, Loader2, ShieldCheck, SlidersHorizontal, Sparkles } from "lucide-react"
import type { Locale } from "@/lib/i18n"

const themeOptions = [
  { id: "default", en: "Default", zh: "默认", swatch: "#2563eb" },
  { id: "dark", en: "Dark", zh: "深色", swatch: "#0f172a" },
  { id: "ocean", en: "Ocean", zh: "海洋", swatch: "#3182ed" },
  { id: "emerald", en: "Emerald", zh: "翡翠", swatch: "#10b981" },
  { id: "violet", en: "Violet", zh: "紫罗兰", swatch: "#7c3aed" },
  { id: "warm", en: "Warm", zh: "暖陶", swatch: "#ea580c" }
] as const

type ThemeId = (typeof themeOptions)[number]["id"]

export function MiniprogramSimulator({ locale }: { locale: Locale }) {
  const [engine, setEngine] = React.useState<"skyline" | "webview">("skyline")
  const [theme, setTheme] = React.useState<ThemeId>("default")
  const [activeTab, setActiveTab] = React.useState<"controls" | "form" | "overlay">("controls")
  const [notifyOn, setNotifyOn] = React.useState(true)
  const [loading, setLoading] = React.useState(false)
  const [invalidInput, setInvalidInput] = React.useState(false)
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [progress, setProgress] = React.useState(72)

  const triggerLoading = () => {
    if (loading) return
    setLoading(true)
    window.setTimeout(() => setLoading(false), 1100)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)] p-2">
        <div className="flex items-center gap-1" role="tablist" aria-label="Mini-program rendering engine">
          <button
            type="button"
            role="tab"
            aria-selected={engine === "skyline"}
            onClick={() => setEngine("skyline")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              engine === "skyline"
                ? "bg-[var(--site-ink)] text-[var(--site-bg)]"
                : "text-[var(--site-ink-secondary)] hover:bg-[var(--site-surface-subtle)]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{locale === "zh" ? "Skyline 模式" : "Skyline"}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={engine === "webview"}
            onClick={() => setEngine("webview")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              engine === "webview"
                ? "bg-[var(--site-ink)] text-[var(--site-bg)]"
                : "text-[var(--site-ink-secondary)] hover:bg-[var(--site-surface-subtle)]"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{locale === "zh" ? "WebView 兼容" : "WebView"}</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {themeOptions.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTheme(item.id)}
              title={locale === "zh" ? item.zh : item.en}
              aria-label={locale === "zh" ? item.zh : item.en}
              className={`h-6 w-6 rounded-full border-2 transition cursor-pointer ${
                theme === item.id ? "scale-110 border-[var(--site-ink)]" : "border-transparent opacity-75 hover:opacity-100"
              }`}
              style={{ backgroundColor: item.swatch }}
            />
          ))}
        </div>
      </div>

      {/* WeChat Mini Program Device Shell */}
      <div
        className={`sim-theme-${theme} relative mx-auto w-full max-w-[390px] overflow-hidden rounded-[28px] border border-[var(--site-border-strong)] shadow-[0_24px_60px_-20px_rgba(15,23,42,0.22)] transition-colors duration-200`}
        style={{ backgroundColor: "var(--sim-bg)", color: "var(--sim-fg)" }}
      >
        {/* WeChat status bar + capsule */}
        <div
          className="flex items-center justify-between border-b px-5 py-3"
          style={{ borderColor: "var(--sim-border)", backgroundColor: "var(--sim-card)" }}
        >
          <span className="font-mono text-xs font-semibold tabular-nums">9:41</span>
          <span className="text-[13px] font-semibold">Tikxel Playground</span>
          <div
            className="flex items-center gap-2 rounded-full border px-2.5 py-1"
            style={{ borderColor: "var(--sim-border)" }}
          >
            <span className="flex gap-0.5">
              <span className="h-1 w-1 rounded-full bg-current" />
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              <span className="h-1 w-1 rounded-full bg-current" />
            </span>
            <span className="h-3 w-px opacity-30 bg-current" />
            <span className="h-3 w-3 rounded-full border-[1.5px] border-current flex items-center justify-center">
              <span className="h-1 w-1 rounded-full bg-current" />
            </span>
          </div>
        </div>

        {/* Engine telemetry bar */}
        <div
          className="flex items-center justify-between border-b px-4 py-2 font-mono text-[11px]"
          style={{ backgroundColor: "var(--sim-secondary)", borderColor: "var(--sim-border)", color: "var(--sim-muted-fg)" }}
        >
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" style={{ color: "var(--sim-primary)" }} />
            <span>{engine === "skyline" ? "renderer: skyline · flex explicit" : "renderer: webview · rem2rpx"}</span>
          </span>
          <span>1rem=32rpx</span>
        </div>

        {/* Segmented tabs */}
        <div className="px-4 pt-4">
          <div
            className="flex flex-row gap-1 rounded-lg p-1"
            style={{ backgroundColor: "var(--sim-secondary)" }}
          >
            {(["controls", "form", "overlay"] as const).map((tab) => {
              const labels = {
                controls: locale === "zh" ? "交互控件" : "Controls",
                form: locale === "zh" ? "表单字段" : "Form",
                overlay: locale === "zh" ? "Layer 弹层" : "Overlay"
              }
              const selected = activeTab === tab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className="flex-1 rounded-md py-1.5 text-xs font-medium transition cursor-pointer"
                  style={{
                    backgroundColor: selected ? "var(--sim-card)" : "transparent",
                    color: selected ? "var(--sim-fg)" : "var(--sim-muted-fg)",
                    boxShadow: selected ? "0 1px 3px rgba(15,23,42,0.08)" : "none"
                  }}
                >
                  {labels[tab]}
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Body */}
        <div className="min-h-[300px] p-4 space-y-3.5">
          {activeTab === "controls" && (
            <>
              <div
                className="rounded-xl border p-3.5 space-y-3"
                style={{ backgroundColor: "var(--sim-card)", borderColor: "var(--sim-border)" }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold">
                      {locale === "zh" ? "语义按钮与状态" : "Semantic Buttons"}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                      style={{ backgroundColor: "var(--sim-secondary)", color: "var(--sim-secondary-fg)" }}
                    >
                      88rpx
                    </span>
                  </div>
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                    style={{ backgroundColor: "var(--sim-primary)", color: "var(--sim-primary-fg)" }}
                  >
                    cva
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={triggerLoading}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md px-3.5 text-xs font-medium transition active:scale-95 cursor-pointer"
                    style={{ backgroundColor: "var(--sim-primary)", color: "var(--sim-primary-fg)" }}
                  >
                    {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    <span>{loading ? (locale === "zh" ? "提交中..." : "Saving...") : locale === "zh" ? "主按钮" : "Primary"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProgress((p) => (p >= 96 ? 36 : p + 12))}
                    className="inline-flex h-9 items-center rounded-md px-3 text-xs font-medium transition active:scale-95 cursor-pointer"
                    style={{ backgroundColor: "var(--sim-secondary)", color: "var(--sim-secondary-fg)" }}
                  >
                    {locale === "zh" ? "推进进度" : "Step +12%"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDialogOpen(true)}
                    className="inline-flex h-9 items-center rounded-md border px-3 text-xs font-medium transition active:scale-95 cursor-pointer"
                    style={{ borderColor: "var(--sim-border)", backgroundColor: "var(--sim-card)" }}
                  >
                    {locale === "zh" ? "打开弹窗" : "Dialog"}
                  </button>
                </div>
              </div>

              <div
                className="flex items-center justify-between rounded-xl border px-3.5 py-3"
                style={{ backgroundColor: "var(--sim-card)", borderColor: "var(--sim-border)" }}
              >
                <div className="flex items-center gap-2.5">
                  <Bell className="h-4 w-4" style={{ color: "var(--sim-primary)" }} />
                  <div>
                    <div className="text-xs font-semibold">
                      {locale === "zh" ? "Skyline 硬件加速提示" : "Skyline Gesture Lock"}
                    </div>
                    <div className="text-[11px]" style={{ color: "var(--sim-muted-fg)" }}>
                      data-state=&quot;{notifyOn ? "checked" : "unchecked"}&quot;
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={notifyOn}
                  onClick={() => setNotifyOn((v) => !v)}
                  className="flex h-6 w-11 items-center rounded-full p-0.5 transition cursor-pointer"
                  style={{ backgroundColor: notifyOn ? "var(--sim-primary)" : "var(--sim-border)" }}
                >
                  <span
                    className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                      notifyOn ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div
                className="rounded-xl border p-3.5 space-y-2"
                style={{ backgroundColor: "var(--sim-card)", borderColor: "var(--sim-border)" }}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium">{locale === "zh" ? "分包编译进度" : "Bundle Coverage"}</span>
                  <span className="font-mono font-semibold tabular-nums">{progress}%</span>
                </div>
                <div
                  className="h-2 w-full overflow-hidden rounded-full"
                  style={{ backgroundColor: "var(--sim-secondary)" }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${progress}%`, backgroundColor: "var(--sim-primary)" }}
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === "form" && (
            <div
              className="rounded-xl border p-3.5 space-y-3"
              style={{ backgroundColor: "var(--sim-card)", borderColor: "var(--sim-border)" }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">
                  {locale === "zh" ? "项目名称" : "Mini Program Name"}
                </span>
                <button
                  type="button"
                  onClick={() => setInvalidInput((v) => !v)}
                  className="text-[11px] font-medium underline cursor-pointer"
                  style={{ color: invalidInput ? "var(--sim-destructive)" : "var(--sim-primary)" }}
                >
                  {invalidInput
                    ? locale === "zh"
                      ? "恢复正常态"
                      : "Clear invalid"
                    : locale === "zh"
                      ? "模拟错误态"
                      : "Toggle invalid"}
                </button>
              </div>
              <input
                type="text"
                defaultValue="tikxel-store-weapp"
                aria-invalid={invalidInput}
                className="h-9 w-full rounded-md border bg-transparent px-3 text-xs outline-none"
                style={{
                  borderColor: invalidInput ? "var(--sim-destructive)" : "var(--sim-border)",
                  color: "var(--sim-fg)"
                }}
              />
              {invalidInput && (
                <p className="text-[11px]" style={{ color: "var(--sim-destructive)" }}>
                  {locale === "zh"
                    ? "data-invalid=\"true\"：边框自动切换至语义 destructive Token。"
                    : "data-invalid=\"true\": border transitions to semantic destructive token."}
                </p>
              )}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Skyline", "WebView", "Taro 4", "VPT"].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                    style={{ borderColor: "var(--sim-border)", backgroundColor: "var(--sim-secondary)" }}
                  >
                    <Check className="h-3 w-3" style={{ color: "var(--sim-primary)" }} />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === "overlay" && (
            <div
              className="rounded-xl border p-4 space-y-3"
              style={{ backgroundColor: "var(--sim-card)", borderColor: "var(--sim-border)" }}
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                <SlidersHorizontal className="h-4 w-4" style={{ color: "var(--sim-primary)" }} />
                <span>{locale === "zh" ? "无 Portal 应用树弹层" : "Portal-Free App-Tree Layer"}</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "var(--sim-muted-fg)" }}>
                {locale === "zh"
                  ? "所有 Dialog、Sheet、Drawer 与 ActionSheet 均通过 Layer.Root（显式 flex-row + catchMove）在小程序树内渲染，绝不依赖 ReactDOM.createPortal。"
                  : "Dialog, Sheet, Drawer, and ActionSheet mount through app-tree Layer.Root with explicit flex-row and catchMove — zero ReactDOM portals."}
              </p>
              <button
                type="button"
                onClick={() => setDialogOpen(true)}
                className="w-full rounded-md py-2 text-xs font-semibold transition active:scale-[0.98] cursor-pointer"
                style={{ backgroundColor: "var(--sim-primary)", color: "var(--sim-primary-fg)" }}
              >
                {locale === "zh" ? "体验 Layer AlertDialog" : "Launch Layer AlertDialog"}
              </button>
            </div>
          )}
        </div>

        {/* Safe area footer */}
        <div className="flex justify-center pb-2.5 pt-1">
          <div className="h-1 w-28 rounded-full opacity-25 bg-current" />
        </div>

        {/* In-device Layer Dialog Overlay */}
        {dialogOpen && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/50 p-5">
            <div
              className="w-full rounded-xl border p-4 shadow-xl space-y-3"
              style={{ backgroundColor: "var(--sim-card)", borderColor: "var(--sim-border)", color: "var(--sim-fg)" }}
            >
              <div className="text-sm font-semibold">
                {locale === "zh" ? "确认发布此组件变更？" : "Apply atomic registry update?"}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "var(--sim-muted-fg)" }}>
                {locale === "zh"
                  ? "tikxel.lock.json 将校验所有受管文件的 SHA-256 摘要，保护您的本地改动。"
                  : "tikxel.lock.json verifies SHA-256 digests so local customizations are never silently overwritten."}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setDialogOpen(false)}
                  className="h-9 rounded-md border text-xs font-medium cursor-pointer"
                  style={{ borderColor: "var(--sim-border)", backgroundColor: "var(--sim-card)" }}
                >
                  {locale === "zh" ? "取消" : "Cancel"}
                </button>
                <button
                  type="button"
                  onClick={() => setDialogOpen(false)}
                  className="h-9 rounded-md text-xs font-semibold cursor-pointer"
                  style={{ backgroundColor: "var(--sim-primary)", color: "var(--sim-primary-fg)" }}
                >
                  {locale === "zh" ? "确认" : "Confirm"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
