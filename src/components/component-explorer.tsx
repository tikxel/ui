"use client"

import * as React from "react"
import { CheckCircle2, Code2, ExternalLink, Search, Terminal } from "lucide-react"
import { categoryCopy, siteCopy, type Locale } from "@/lib/i18n"
import type { ComponentWithSource } from "@/lib/registry-data"
import { CodeBlock } from "./code-block"

type ComponentExplorerProps = {
  components: ComponentWithSource[]
  locale: Locale
}

const categoryOrder = ["all", "actions", "forms", "layout", "navigation", "overlays", "feedback", "data-display"] as const

function LiveComponentPreview({ component, locale }: { component: ComponentWithSource; locale: Locale }) {
  const [toggled, setToggled] = React.useState(true)
  const [count, setCount] = React.useState(2)
  const [selectedTab, setSelectedTab] = React.useState(0)

  if (component.name === "button" || component.name === "button-group") {
    return (
      <div className="flex flex-wrap items-center gap-2.5">
        <button type="button" className="h-10 rounded-md bg-[#2563eb] px-4 text-sm font-medium text-white">
          Primary
        </button>
        <button type="button" className="h-10 rounded-md bg-slate-100 px-4 text-sm font-medium text-slate-900 dark:bg-slate-800 dark:text-slate-100">
          Secondary
        </button>
        <button type="button" className="h-10 rounded-md border border-[var(--site-border-strong)] px-4 text-sm font-medium">
          Outline
        </button>
        <button type="button" className="h-10 rounded-md bg-red-600 px-4 text-sm font-medium text-white">
          Destructive
        </button>
      </div>
    )
  }

  if (component.name === "badge" || component.name === "tag") {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#2563eb] px-3 py-1 text-xs font-medium text-white">Skyline Safe</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-900 dark:bg-slate-800 dark:text-slate-100">WebView</span>
        <span className="rounded-full border border-[var(--site-border-strong)] px-3 py-1 text-xs font-medium">Outline</span>
        <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-medium text-white">Destructive</span>
      </div>
    )
  }

  if (component.name === "switch" || component.name === "checkbox" || component.name === "toggle") {
    return (
      <button
        type="button"
        onClick={() => setToggled((v) => !v)}
        className="inline-flex items-center gap-3 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] px-4 py-2.5 text-sm cursor-pointer"
      >
        <span
          className={`flex h-6 w-11 items-center rounded-full p-0.5 transition ${
            toggled ? "bg-[#2563eb]" : "bg-slate-300 dark:bg-slate-700"
          }`}
        >
          <span className={`h-5 w-5 rounded-full bg-white transition-transform ${toggled ? "translate-x-5" : "translate-x-0"}`} />
        </span>
        <span className="font-mono text-xs text-[var(--site-ink-secondary)]">
          data-state=&quot;{toggled ? "checked" : "unchecked"}&quot;
        </span>
      </button>
    )
  }

  if (component.name === "input" || component.name === "textarea" || component.name === "search-bar") {
    return (
      <div className="w-full max-w-sm space-y-2">
        <input
          type="text"
          defaultValue={locale === "zh" ? "输入语义化表单字段..." : "Type into semantic token field..."}
          className="h-10 w-full rounded-md border border-[var(--site-border-strong)] bg-[var(--site-surface)] px-3 text-sm"
        />
        <div className="font-mono text-[11px] text-[var(--site-ink-muted)]">
          height: min-h-control-md (72rpx) · border-input
        </div>
      </div>
    )
  }

  if (component.name === "input-number") {
    return (
      <div className="inline-flex items-center overflow-hidden rounded-md border border-[var(--site-border-strong)]">
        <button type="button" onClick={() => setCount((c) => Math.max(0, c - 1))} className="h-9 w-9 bg-[var(--site-surface-subtle)] font-semibold cursor-pointer">-</button>
        <span className="w-12 text-center font-mono text-sm font-semibold tabular-nums">{count}</span>
        <button type="button" onClick={() => setCount((c) => c + 1)} className="h-9 w-9 bg-[var(--site-surface-subtle)] font-semibold cursor-pointer">+</button>
      </div>
    )
  }

  if (component.name === "tabs" || component.name === "segmented-control") {
    return (
      <div className="inline-flex rounded-lg bg-[var(--site-surface-subtle)] p-1">
        {["Skyline", "WebView", "H5"].map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setSelectedTab(idx)}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              selectedTab === idx
                ? "bg-[var(--site-surface)] text-[var(--site-ink)] shadow-sm"
                : "text-[var(--site-ink-muted)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] p-4 text-sm w-full max-w-md">
      <div className="flex items-center justify-between">
        <span className="font-semibold">{component.title}</span>
        <span className="rounded-md bg-[var(--site-surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--site-ink-muted)]">
          {component.primaryFile}
        </span>
      </div>
      <p className="text-xs leading-relaxed text-[var(--site-ink-secondary)]">{component.description}</p>
      <div className="flex flex-wrap gap-1.5 pt-1">
        {component.exports.slice(0, 6).map((sym) => (
          <code
            key={sym}
            className="rounded border border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-2 py-0.5 font-mono text-[11px]"
          >
            {sym}
          </code>
        ))}
      </div>
    </div>
  )
}

export function ComponentExplorer({ components, locale }: ComponentExplorerProps) {
  const copy = siteCopy[locale]
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState<string>("all")
  const [selectedName, setSelectedName] = React.useState<string>("button")
  const [installTab, setInstallTab] = React.useState<"cli" | "source">("cli")

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const fromQuery = params.get("name")
    const fromCategory = params.get("category")
    if (fromCategory && categoryOrder.includes(fromCategory as (typeof categoryOrder)[number])) {
      setCategory(fromCategory)
      const firstInCategory = components.find((c) => c.category === fromCategory)
      if (firstInCategory && !fromQuery) {
        setSelectedName(firstInCategory.name)
      }
    }
    if (fromQuery && components.some((c) => c.name === fromQuery)) {
      setSelectedName(fromQuery)
    }
  }, [components])

  const counts = React.useMemo(() => {
    const map: Record<string, number> = { all: components.length }
    for (const c of components) {
      map[c.category] = (map[c.category] ?? 0) + 1
    }
    return map
  }, [components])

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return components.filter((c) => {
      if (category !== "all" && c.category !== category) return false
      if (!q) return true
      return (
        c.name.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.exports.some((e) => e.toLowerCase().includes(q))
      )
    })
  }, [components, category, query])

  const activeComponent =
    components.find((c) => c.name === selectedName) ?? filtered[0] ?? components[0]!

  const selectComponent = (name: string) => {
    setSelectedName(name)
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href)
      url.searchParams.set("name", name)
      window.history.replaceState({}, "", url.toString())
    }
  }

  return (
    <div className="space-y-6">
      {/* Search & Category Controls */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--site-ink-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            className="h-11 w-full rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)] pl-10 pr-4 text-sm text-[var(--site-ink)] placeholder:text-[var(--site-ink-muted)] focus:border-[var(--site-accent)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categoryOrder.map((cat) => {
            const label = categoryCopy[cat]?.[locale] ?? cat
            const active = category === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  active
                    ? "border-[var(--site-ink)] bg-[var(--site-ink)] text-[var(--site-bg)]"
                    : "border-[var(--site-border)] bg-[var(--site-surface)] text-[var(--site-ink-secondary)] hover:border-[var(--site-border-strong)]"
                }`}
              >
                <span>{label}</span>
                <span className="font-mono text-[11px] opacity-75 tabular-nums">{counts[cat] ?? 0}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Two-Column Workbench */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Component Index Sidebar */}
        <aside className="max-h-[680px] overflow-y-auto rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)] p-2">
          {filtered.length === 0 ? (
            <p className="p-4 text-sm text-[var(--site-ink-muted)]">{copy.noResults}</p>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item) => {
                const selected = item.name === activeComponent.name
                return (
                  <li key={item.name}>
                    <button
                      type="button"
                      onClick={() => selectComponent(item.name)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition cursor-pointer ${
                        selected
                          ? "bg-[var(--site-accent-soft)] font-semibold text-[var(--site-accent)]"
                          : "text-[var(--site-ink-secondary)] hover:bg-[var(--site-surface-subtle)] hover:text-[var(--site-ink)]"
                      }`}
                    >
                      <span className="truncate">{item.title}</span>
                      <span className="font-mono text-[11px] opacity-65">{item.name}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </aside>

        {/* Active Component Detail Workbench */}
        <section className="min-w-0 space-y-6 rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)] p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--site-border)] pb-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-2xl font-bold tracking-tight">{activeComponent.title}</h2>
                <code className="rounded-md bg-[var(--site-surface-subtle)] px-2 py-0.5 font-mono text-xs text-[var(--site-ink-secondary)]">
                  {activeComponent.name}
                </code>
              </div>
              <p className="max-w-2xl text-sm text-[var(--site-ink-secondary)]">{activeComponent.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md border border-teal-500/30 bg-[var(--site-teal-soft)] px-2.5 py-1 text-xs font-medium text-[var(--site-teal)]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Skyline
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-blue-500/30 bg-[var(--site-accent-soft)] px-2.5 py-1 text-xs font-medium text-[var(--site-accent)]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                WebView
              </span>
              <a
                href={`/ui/r/${activeComponent.name}.json`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[var(--site-border)] px-2.5 py-1 text-xs font-medium text-[var(--site-ink-secondary)] hover:border-[var(--site-border-strong)] hover:text-[var(--site-ink)]"
              >
                <span>{copy.openRegistryJson}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Preview Stage */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[var(--site-ink-muted)]">{copy.livePreview}</div>
            <div className="flex min-h-[132px] items-center justify-center rounded-xl border border-dashed border-[var(--site-border-strong)] bg-[var(--site-bg)] p-6">
              <LiveComponentPreview component={activeComponent} locale={locale} />
            </div>
          </div>

          {/* Install / Source Tabs */}
          <div className="space-y-3">
            <div className="flex items-center gap-1 border-b border-[var(--site-border)] pb-2">
              <button
                type="button"
                onClick={() => setInstallTab("cli")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  installTab === "cli"
                    ? "bg-[var(--site-ink)] text-[var(--site-bg)]"
                    : "text-[var(--site-ink-secondary)] hover:bg-[var(--site-surface-subtle)]"
                }`}
              >
                <Terminal className="h-3.5 w-3.5" />
                <span>{copy.cliTab}</span>
              </button>
              <button
                type="button"
                onClick={() => setInstallTab("source")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  installTab === "source"
                    ? "bg-[var(--site-ink)] text-[var(--site-bg)]"
                    : "text-[var(--site-ink-secondary)] hover:bg-[var(--site-surface-subtle)]"
                }`}
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>{copy.manualTab}</span>
              </button>
            </div>

            {installTab === "cli" ? (
              <CodeBlock
                code={`npx tikxel add ${activeComponent.name} --cwd .`}
                filename="Terminal"
                copyLabel={copy.copy}
                copiedLabel={copy.copied}
              />
            ) : (
              <div className="max-h-[420px] overflow-y-auto rounded-xl">
                <CodeBlock
                  code={activeComponent.sourceCode}
                  filename={activeComponent.primaryFile}
                  copyLabel={copy.copy}
                  copiedLabel={copy.copied}
                />
              </div>
            )}
          </div>

          {/* Metadata Footer */}
          <div className="grid grid-cols-1 gap-4 border-t border-[var(--site-border)] pt-5 md:grid-cols-2">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[var(--site-ink-muted)]">{copy.exportsLabel}</div>
              <div className="flex flex-wrap gap-1.5">
                {activeComponent.exports.map((sym) => (
                  <code
                    key={sym}
                    className="rounded-md border border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-2 py-0.5 font-mono text-xs"
                  >
                    {sym}
                  </code>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-[var(--site-ink-muted)]">{copy.dependencies}</div>
              <div className="flex flex-wrap gap-1.5">
                {activeComponent.registryDependencies.map((dep) => {
                  const isUiComponent = components.some((c) => c.name === dep)
                  return isUiComponent ? (
                    <button
                      key={dep}
                      type="button"
                      onClick={() => selectComponent(dep)}
                      className="rounded-md border border-[var(--site-accent)]/30 bg-[var(--site-accent-soft)] px-2 py-0.5 font-mono text-xs text-[var(--site-accent)] hover:underline cursor-pointer"
                    >
                      {dep}
                    </button>
                  ) : (
                    <code
                      key={dep}
                      className="rounded-md border border-[var(--site-border)] bg-[var(--site-surface-subtle)] px-2 py-0.5 font-mono text-xs text-[var(--site-ink-secondary)]"
                    >
                      {dep}
                    </code>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
