"use client"

import * as React from "react"
import { Check, Copy, Terminal } from "lucide-react"

type CodeBlockProps = {
  code: string
  filename?: string
  language?: string
  copyLabel?: string
  copiedLabel?: string
  compact?: boolean
}

export function CodeBlock({
  code,
  filename,
  language,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  compact = false
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback ignored in restricted clipboard contexts.
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--site-border)] bg-[var(--site-code-bg)] text-[var(--site-code-fg)]">
      {(filename || language) && (
        <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-2 text-xs text-slate-400">
          <span className="flex items-center gap-2 font-mono">
            <Terminal className="h-3.5 w-3.5 text-blue-400" />
            <span>{filename ?? language}</span>
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-teal-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? copiedLabel : copyLabel}</span>
          </button>
        </div>
      )}
      <div className="relative">
        {!filename && !language && (
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copyLabel}
            className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-900/80 px-2 py-1 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-teal-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? copiedLabel : copyLabel}</span>
          </button>
        )}
        <pre
          className={`overflow-x-auto font-mono leading-relaxed ${
            compact ? "px-4 py-3 text-[13px] pr-20" : "p-4 text-[13px]"
          }`}
        >
          <code>{code}</code>
        </pre>
      </div>
    </div>
  )
}
