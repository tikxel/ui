import { siteCopy, type Locale } from "@/lib/i18n"
import { CodeBlock } from "../code-block"

function DocFrame({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <header className="mb-10 border-b border-[var(--site-border)] pb-8 space-y-3">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        <p className="max-w-2xl text-base leading-relaxed text-[var(--site-ink-secondary)]">{lead}</p>
      </header>
      <div className="space-y-10">{children}</div>
    </article>
  )
}

export function QuickStartView({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale]
  const zh = locale === "zh"

  return (
    <DocFrame
      title={zh ? "快速开始" : "Quick Start"}
      lead={
        zh
          ? "三分钟将 Tikxel 接入现有 Taro React 或 vite-plugin-taro (VPT) 微信小程序项目。"
          : "Adopt Tikxel inside an existing Taro React or vite-plugin-taro (VPT) WeChat mini-program project in under three minutes."
      }
    >
      <section className="space-y-4">
        <h2 className="text-xl font-bold">{zh ? "1. 初始化项目约定" : "1. Initialize project contract"}</h2>
        <p className="text-sm leading-relaxed text-[var(--site-ink-secondary)]">
          {zh
            ? "在项目根目录运行 init，自动创建 tikxel.json、tikxel.lock.json、src/lib/cn.ts 与语义化样式表 src/styles/tikxel.css。CLI 会自动识别标准 Taro 或 VPT 宿主。"
            : "Run init from your project root to scaffold tikxel.json, tikxel.lock.json, src/lib/cn.ts, and src/styles/tikxel.css. The CLI auto-detects Taro vs VPT hosts."}
        </p>
        <CodeBlock
          filename="Terminal"
          code={`npx tikxel init --cwd . --yes\n# Or explicitly target vite-plugin-taro:\nnpx tikxel init --target vpt --cwd . --yes`}
          copyLabel={copy.copy}
          copiedLabel={copy.copied}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">{zh ? "2. 引入全局样式 Token" : "2. Import semantic token CSS"}</h2>
        <p className="text-sm leading-relaxed text-[var(--site-ink-secondary)]">
          {zh
            ? "在小程序全局 CSS 入口中引入一次 tikxel.css，并将业务品牌主题覆盖放在单独样式文件中于其后加载。"
            : "Import tikxel.css once in your global CSS entry. Keep consumer brand overrides in a separate stylesheet loaded afterward."}
        </p>
        <CodeBlock
          filename="src/app.css"
          code={`@import "tailwindcss";\n@import "./styles/tikxel.css";\n@import "weapp-tailwindcss/index.css";`}
          copyLabel={copy.copy}
          copiedLabel={copy.copied}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">{zh ? "3. 添加组件并运行诊断" : "3. Install components and run doctor"}</h2>
        <CodeBlock
          filename="Terminal"
          code={`npx tikxel add button card dialog input --cwd .\n# Install all 95 public components at once:\nnpx tikxel add --all --cwd .\n\n# Audit Skyline/WebView rules, lockfile & imports:\nnpx tikxel doctor --cwd .`}
          copyLabel={copy.copy}
          copiedLabel={copy.copied}
        />
      </section>
    </DocFrame>
  )
}

export function SkylineView({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale]
  const zh = locale === "zh"

  const matrix = zh
    ? [
        ["display: flex 默认主轴", "WebView 默认 row", "Skyline 默认 column", "强制显式书写 flex-row / flex-col"],
        ["<Text> 节点", "可表现得像块级盒", "纯行内文本节点", "禁止 flex/inline-flex，改用 <Box> 包裹"],
        ["CSS Grid", "支持", "不支持", "使用 flex-row flex-wrap + w-column-2/3/4"],
        ["阴影与外环", "依赖 color-mix()", "WXSS/Skyline 易失效", "使用 .tikxel-shadow 与 border-*"],
        ["间距与分割", "space-x/divide-*", "子选择器不可靠", "统一使用 gap-*"],
        ["按压态与弹层", ":active / Portal", "无 DOM / :active 不可靠", "Pressable hoverClass + 应用树 Layer"]
      ]
    : [
        ["Default flex axis", "row on WebView/H5", "column on Skyline", "Explicit flex-row / flex-col enforced by CI"],
        ["<Text> layout", "Can act like block", "Pure inline text", "No flex/inline-flex on <Text>; wrap with <Box>"],
        ["CSS Grid", "Supported", "Unsupported", "Use flex-row flex-wrap + w-column-2/3/4"],
        ["Shadows & Rings", "Tailwind color-mix()", "Fails in Skyline WXSS", "Use .tikxel-shadow & semantic border-*"],
        ["Spacing helpers", "space-x/divide-*", "Unreliable combinators", "Use gap-* everywhere"],
        ["Press & Overlays", ":active / createPortal", "No browser DOM", "Pressable hoverClass + app-tree Layer"]
      ]

  return (
    <DocFrame
      title={zh ? "Skyline 与 WebView 双引擎架构" : "Skyline & WebView Dual-Engine Architecture"}
      lead={
        zh
          ? "Tikxel 将微信小程序 Skyline 渲染模式的硬约束编码为自动化守卫（check:ui:skyline 与 tikxel doctor），确保同一套源码在 Skyline、WebView 与 H5 上零错位运行。"
          : "Tikxel encodes WeChat Skyline's exact CSS and layout constraints into automated guardrails (check:ui:skyline and tikxel doctor), guaranteeing identical output across Skyline, WebView, and H5."
      }
    >
      <section className="overflow-x-auto rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--site-border)] bg-[var(--site-surface-subtle)] text-xs text-[var(--site-ink-muted)]">
            <tr>
              <th className="px-4 py-3 font-semibold">{zh ? "特性" : "Capability"}</th>
              <th className="px-4 py-3 font-semibold">WebView / H5</th>
              <th className="px-4 py-3 font-semibold">WeChat Skyline</th>
              <th className="px-4 py-3 font-semibold">{zh ? "Tikxel 方案" : "Tikxel Standard"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--site-border)]">
            {matrix.map((row) => (
              <tr key={row[0]}>
                <td className="px-4 py-3 font-semibold">{row[0]}</td>
                <td className="px-4 py-3 text-[var(--site-ink-secondary)]">{row[1]}</td>
                <td className="px-4 py-3 text-[var(--site-ink-secondary)]">{row[2]}</td>
                <td className="px-4 py-3 font-mono text-xs text-[var(--site-teal)]">{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">{zh ? "推荐的 Taro app.config.ts 配置" : "Recommended Taro app.config.ts"}</h2>
        <CodeBlock
          filename="src/app.config.ts"
          code={`export default defineAppConfig({\n  lazyCodeLoading: "requiredComponents",\n  rendererOptions: {\n    skyline: {\n      defaultDisplayBlock: true,\n      defaultContentBox: true,\n      tagNameStyleIsolation: "legacy",\n      disableABTest: true\n    }\n  }\n})`}
          copyLabel={copy.copy}
          copiedLabel={copy.copied}
        />
      </section>
    </DocFrame>
  )
}

export function ThemeView({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale]
  const zh = locale === "zh"

  const themes = [
    { id: "theme-default", label: zh ? "默认 Default" : "Default", primary: "#2563eb", accent: "#2ec2b3", bg: "#ffffff" },
    { id: "theme-dark", label: zh ? "深色 Dark" : "Dark", primary: "#3b82f6", accent: "#2ec2b3", bg: "#0b1120" },
    { id: "theme-ocean", label: zh ? "海洋 Ocean" : "Ocean", primary: "#3182ed", accent: "#29bc86", bg: "#f4f8fb" },
    { id: "theme-emerald", label: zh ? "翡翠 Emerald" : "Emerald", primary: "#25a87a", accent: "#1e9fb8", bg: "#f4faf7" },
    { id: "theme-violet", label: zh ? "紫罗兰 Violet" : "Violet", primary: "#7c3aed", accent: "#e8348b", bg: "#f8f6fc" },
    { id: "theme-warm", label: zh ? "暖陶 Warm" : "Warm", primary: "#f2672c", accent: "#1e9fb8", bg: "#fbf7f1" }
  ]

  return (
    <DocFrame
      title={zh ? "主题体系与移动端尺度" : "Theming & Mobile Scale"}
      lead={
        zh
          ? "采用紧凑的 shadcn 风格语义 HSL Token 与 1rem = 32rpx 统一标尺，同时支持 6 套开箱即用主题实时切换。"
          : "Built on compact shadcn-style semantic HSL tokens and a unified 1rem = 32rpx mobile scale with 6 switchable themes."
      }
    >
      <section className="space-y-4">
        <h2 className="text-xl font-bold">{zh ? "内置 6 套主题" : "6 Built-In Semantic Themes"}</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {themes.map((t) => (
            <div key={t.id} className="rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">{t.label}</span>
                <code className="font-mono text-[11px] text-[var(--site-ink-muted)]">.{t.id}</code>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-7 flex-1 rounded-md border border-[var(--site-border)]" style={{ backgroundColor: t.bg }} />
                <span className="h-7 flex-1 rounded-md" style={{ backgroundColor: t.primary }} />
                <span className="h-7 flex-1 rounded-md" style={{ backgroundColor: t.accent }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">{zh ? "自定义品牌覆盖" : "Custom Brand Override"}</h2>
        <CodeBlock
          filename="src/styles/brand.css"
          code={`.tikxel-theme {\n  --primary: 221 83% 53%;\n  --color-primary: hsl(221 83% 53%);\n  --radius: 0.625rem;\n}`}
          copyLabel={copy.copy}
          copiedLabel={copy.copied}
        />
      </section>
    </DocFrame>
  )
}

export function CliView({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale]
  const zh = locale === "zh"

  const commands = [
    ["npx tikxel init --cwd . --yes", zh ? "初始化配置文件、SHA-256 锁文件、cn() 与语义 Token CSS。" : "Initialize tikxel.json, tikxel.lock.json, cn(), and semantic token CSS."],
    ["npx tikxel add button dialog", zh ? "安装指定组件并自动递归解析全部依赖。" : "Install components and resolve transitive registryDependencies."],
    ["npx tikxel add --all", zh ? "一次性安装全部 95 个公开 UI 组件。" : "Install all 95 public UI components."],
    ["npx tikxel diff [name] --json", zh ? "对比本地文件与最新 registry 快照差异。" : "Diff installed local files against the latest registry snapshot."],
    ["npx tikxel update --dry-run", zh ? "预览升级计划；若检测到本地修改则安全中止。" : "Preview atomic upgrades while protecting local edits."],
    ["npx tikxel info dialog --json", zh ? "输出组件元信息、导出符号、依赖与 Skyline 兼容标记。" : "Inspect metadata, exports, dependencies, and Skyline safety flags."],
    ["npx tikxel list --category forms --search picker --json", zh ? "按分类或关键词检索可安装组件，支持机器可读 JSON。" : "List and search registry items by category or keyword in JSON."],
    ["npx tikxel doctor --json", zh ? "全面诊断 Skyline/WebView 规范、依赖、锁文件与悬空导入。" : "Audit Skyline/WebView rules, dependencies, lockfile, and dangling imports."]
  ]

  return (
    <DocFrame
      title={zh ? "CLI 命令行参考（tikxel）" : "CLI Reference (tikxel)"}
      lead={
        zh
          ? "npm 包 tikxel 自带完整版本化 registry 快照，离线可用，支持 Taro 与 VPT 双宿主目标及结构化 JSON 输出。"
          : "Published on npm as tikxel, carrying a self-contained versioned registry snapshot with dual Taro/VPT adapters and structured JSON output."
      }
    >
      <div className="space-y-4">
        {commands.map(([cmd, desc]) => (
          <div key={cmd} className="space-y-2 rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)] p-4">
            <p className="text-sm text-[var(--site-ink-secondary)]">{desc}</p>
            <CodeBlock code={cmd} compact copyLabel={copy.copy} copiedLabel={copy.copied} />
          </div>
        ))}
      </div>
    </DocFrame>
  )
}

export function RegistryView({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale]
  const zh = locale === "zh"

  return (
    <DocFrame
      title={zh ? "公开 Registry 契约" : "Public Registry Contract"}
      lead={
        zh
          ? "Tikxel 提供 shadcn 兼容的公开静态 JSON Registry 与 JSON Schema，同时在 npm CLI 内嵌离线快照。"
          : "Tikxel publishes a shadcn-compatible static JSON registry alongside a Draft-07 JSON Schema and AI catalog."
      }
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[
          { label: "Registry Index", href: "/ui/r/index.json", desc: "101 registry items & version metadata" },
          { label: "AI Component Catalog", href: "/ui/r/catalog.json", desc: "95 public components, exports & categories" },
          { label: "Config JSON Schema", href: "/ui/r/schema.json", desc: "IDE autocomplete & validation for tikxel.json" },
          { label: "Sample Component JSON", href: "/ui/r/button.json", desc: "Full button source payload & dependencies" }
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)] p-4 transition hover:border-[var(--site-accent)]"
          >
            <div className="font-semibold text-sm">{item.label}</div>
            <div className="font-mono text-xs text-[var(--site-accent)] mt-1">{item.href}</div>
            <div className="text-xs text-[var(--site-ink-muted)] mt-1.5">{item.desc}</div>
          </a>
        ))}
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">{zh ? "默认 tikxel.json 结构" : "Default tikxel.json"}</h2>
        <CodeBlock
          filename="tikxel.json"
          code={`{\n  "schema": "https://tikxel.github.io/ui/r/schema.json",\n  "style": "default",\n  "target": "taro",\n  "tsx": true,\n  "tailwind": {\n    "css": "src/styles/tikxel.css"\n  },\n  "aliases": {\n    "components": "src/components/ui",\n    "lib": "src/lib",\n    "styles": "src/styles"\n  }\n}`}
          copyLabel={copy.copy}
          copiedLabel={copy.copied}
        />
      </section>
    </DocFrame>
  )
}

export function AiCodingView({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale]
  const zh = locale === "zh"

  return (
    <DocFrame
      title={zh ? "AI 编程与 Agent 友好支持" : "AI Coding & Agent Integration"}
      lead={
        zh
          ? "从仓库规则（AGENTS.md / CLAUDE.md / Cursor MDC）到自动生成的 llms.txt、llms-full.txt 与 JSON CLI，让任意 AI 编程助手精准产出符合 Skyline 规范的组件代码。"
          : "From AGENTS.md, CLAUDE.md, and Cursor rules to auto-generated llms.txt, llms-full.txt, and JSON CLI output, Tikxel eliminates web-only hallucinations."
      }
    >
      <section className="space-y-4">
        <h2 className="text-xl font-bold">{zh ? "机器可读端点" : "Machine-Readable Endpoints"}</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a href="/ui/llms.txt" className="rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)] p-4 hover:border-[var(--site-accent)]">
            <div className="font-mono text-sm font-semibold text-[var(--site-accent)]">/ui/llms.txt</div>
            <p className="mt-1 text-xs text-[var(--site-ink-secondary)]">
              {zh ? "精简索引：安装命令、端点地址与 Skyline 硬约束。" : "Concise index of install commands, endpoints, and Skyline guardrails."}
            </p>
          </a>
          <a href="/ui/llms-full.txt" className="rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)] p-4 hover:border-[var(--site-accent)]">
            <div className="font-mono text-sm font-semibold text-[var(--site-accent)]">/ui/llms-full.txt</div>
            <p className="mt-1 text-xs text-[var(--site-ink-secondary)]">
              {zh ? "全量 95 组件目录：导出符号、依赖、Token 词表。" : "Complete 95-component reference with exports, dependencies, and token scales."}
            </p>
          </a>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">{zh ? "推荐给 AI Agent 的上下文指令" : "Recommended Agent System Prompt"}</h2>
        <CodeBlock
          filename="Agent Context"
          code={`Read https://tikxel.github.io/ui/llms.txt (or local AGENTS.md) first.\nInspect components via: npx tikxel info <name> --json\nNever import Radix, lucide-react, ReactDOM, or browser DOM APIs.\nAlways pair flex/inline-flex with explicit flex-row or flex-col for Skyline parity.\nVerify changes with: npx tikxel doctor --json --cwd .`}
          copyLabel={copy.copy}
          copiedLabel={copy.copied}
        />
      </section>
    </DocFrame>
  )
}
