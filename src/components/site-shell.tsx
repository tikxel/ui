"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Globe, Menu, Moon, Package, Sun, X } from "lucide-react"
import { localizedHref, navItems, siteCopy, type Locale } from "@/lib/i18n"

type SiteShellProps = {
  locale: Locale
  version?: string
  children: React.ReactNode
}

function getSwitchedLocalePath(pathname: string, currentLocale: Locale): string {
  const clean = pathname.replace(/^\/ui(?=\/|$)/, "") || "/"
  if (currentLocale === "en") {
    return clean === "/" ? "/zh/" : `/zh${clean.endsWith("/") ? clean : `${clean}/`}`
  }
  const stripped = clean.replace(/^\/zh(?=\/|$)/, "") || "/"
  return stripped.endsWith("/") ? stripped : `${stripped}/`
}

export function SiteShell({ locale, version = "0.1.1", children }: SiteShellProps) {
  const pathname = usePathname() || "/"
  const copy = siteCopy[locale]
  const [dark, setDark] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  React.useEffect(() => {
    const saved = window.localStorage.getItem("tikxel-site-theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const initial = saved ? saved === "dark" : prefersDark
    setDark(initial)
    document.documentElement.classList.toggle("dark", initial)
  }, [])

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    window.localStorage.setItem("tikxel-site-theme", next ? "dark" : "light")
  }

  const switchHref = getSwitchedLocalePath(pathname, locale)

  const isActive = (route: string) => {
    const target = localizedHref(locale, route)
    const normalized = pathname.replace(/^\/ui(?=\/|$)/, "") || "/"
    return normalized === target || normalized === target.replace(/\/$/, "")
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--site-bg)] text-[var(--site-ink)]">
      <header className="sticky top-0 z-40 border-b border-[var(--site-border)] bg-[var(--site-bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Link
              href={localizedHref(locale, "/")}
              className="flex items-center gap-2.5 text-[var(--site-ink)] transition hover:opacity-85"
            >
              <img src="/ui/tikxel-mark.svg" alt="Tikxel" className="h-7 w-7 rounded-lg" />
              <span className="text-lg font-bold tracking-tight">tikxel</span>
              <span className="rounded-md border border-[var(--site-border)] bg-[var(--site-surface)] px-1.5 py-0.5 font-mono text-[11px] font-medium tabular-nums text-[var(--site-ink-muted)]">
                v{version}
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {navItems.map((item) => {
                const active = isActive(item.route)
                return (
                  <Link
                    key={item.key}
                    href={localizedHref(locale, item.route)}
                    className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                      active
                        ? "bg-[var(--site-surface-subtle)] text-[var(--site-ink)]"
                        : "text-[var(--site-ink-secondary)] hover:bg-[var(--site-surface-subtle)]/60 hover:text-[var(--site-ink)]"
                    }`}
                  >
                    {locale === "zh" ? item.zh : item.en}
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={switchHref}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] px-3 text-xs font-semibold text-[var(--site-ink)] transition hover:border-[var(--site-border-strong)]"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--site-accent)]" />
              <span>{copy.switchLang}</span>
            </Link>

            <a
              href="https://www.npmjs.com/package/tikxel"
              target="_blank"
              rel="noreferrer"
              className="hidden h-9 items-center gap-1.5 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] px-3 text-xs font-medium text-[var(--site-ink-secondary)] transition hover:border-[var(--site-border-strong)] hover:text-[var(--site-ink)] sm:inline-flex"
            >
              <Package className="h-3.5 w-3.5" />
              <span className="font-mono">tikxel</span>
            </a>

            <a
              href="https://github.com/tikxel/tikxel"
              target="_blank"
              rel="noreferrer"
              className="hidden h-9 items-center rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] px-3 text-xs font-medium text-[var(--site-ink-secondary)] transition hover:border-[var(--site-border-strong)] hover:text-[var(--site-ink)] sm:inline-flex"
            >
              GitHub
            </a>

            <button
              type="button"
              onClick={toggleDark}
              aria-label="Toggle color mode"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] text-[var(--site-ink-secondary)] transition hover:border-[var(--site-border-strong)] hover:text-[var(--site-ink)] cursor-pointer"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] text-[var(--site-ink)] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="border-t border-[var(--site-border)] bg-[var(--site-surface)] px-4 py-3 lg:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={localizedHref(locale, item.route)}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive(item.route)
                      ? "bg-[var(--site-surface-subtle)] text-[var(--site-ink)]"
                      : "text-[var(--site-ink-secondary)]"
                  }`}
                >
                  {locale === "zh" ? item.zh : item.en}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[var(--site-border)] bg-[var(--site-bg)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <img src="/ui/tikxel-mark.svg" alt="Tikxel" className="h-6 w-6 rounded-md" />
            <p className="text-sm text-[var(--site-ink-muted)]">{copy.footerNote}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--site-ink-secondary)]">
            <a href="/ui/r/index.json" className="hover:text-[var(--site-ink)]">
              /r/index.json
            </a>
            <a href="/ui/r/catalog.json" className="hover:text-[var(--site-ink)]">
              /r/catalog.json
            </a>
            <a href="/ui/llms.txt" className="hover:text-[var(--site-ink)]">
              llms.txt
            </a>
            <a href="/ui/llms-full.txt" className="hover:text-[var(--site-ink)]">
              llms-full.txt
            </a>
            <a href="https://www.npmjs.com/package/tikxel" target="_blank" rel="noreferrer" className="hover:text-[var(--site-ink)]">
              npm
            </a>
            <a href="https://github.com/tikxel/tikxel" target="_blank" rel="noreferrer" className="hover:text-[var(--site-ink)]">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
