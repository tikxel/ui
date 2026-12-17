import Link from "next/link"
import { localizedHref, type Locale } from "@/lib/i18n"
import type { CatalogComponent } from "@/lib/registry-data"

const categoryDotColor: Record<string, string> = {
  actions: "bg-blue-500",
  forms: "bg-teal-500",
  layout: "bg-indigo-500",
  navigation: "bg-sky-500",
  overlays: "bg-violet-500",
  feedback: "bg-amber-500",
  "data-display": "bg-emerald-500"
}

function TickerRow({
  items,
  direction,
  locale
}: {
  items: CatalogComponent[]
  direction: "left" | "right"
  locale: Locale
}) {
  const doubled = [...items, ...items]
  return (
    <div className="marquee-track overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`flex w-max gap-2.5 py-1 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {doubled.map((item, idx) => (
          <Link
            key={`${item.name}-${idx}`}
            href={`${localizedHref(locale, "/components/")}?name=${item.name}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--site-border)] bg-[var(--site-bg)] px-3 py-1.5 text-xs font-medium text-[var(--site-ink)] transition hover:border-[var(--site-accent)] hover:text-[var(--site-accent)]"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${categoryDotColor[item.category] ?? "bg-blue-500"}`} />
            <span>{item.title}</span>
            <span className="font-mono text-[10px] text-[var(--site-ink-muted)]">{item.name}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export function ComponentTicker({ items, locale }: { items: CatalogComponent[]; locale: Locale }) {
  const half = Math.ceil(items.length / 2)
  const topRow = items.slice(0, half)
  const bottomRow = items.slice(half)

  return (
    <div className="space-y-2.5 py-2" aria-label={locale === "zh" ? "全部 95 个公开组件预览条" : "95 public components strip"}>
      <TickerRow items={topRow} direction="left" locale={locale} />
      <TickerRow items={bottomRow} direction="right" locale={locale} />
    </div>
  )
}
