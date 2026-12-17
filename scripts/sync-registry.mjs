// Sync generated registry JSON, JSON Schema, AI catalog, llms.txt, and brand SVGs from ../tikxel.
import { cp, mkdir } from "node:fs/promises"
import { execFileSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"

const siteRoot = path.resolve(fileURLToPath(new URL("..", import.meta.url)))
const libRoot = path.resolve(siteRoot, "../tikxel")
const publicDir = path.join(siteRoot, "public")
const registryOut = path.join(publicDir, "r")

await mkdir(registryOut, { recursive: true })

execFileSync(
  "pnpm",
  ["--filter", "@tikxel/registry", "build", "--", "--out", registryOut, "--llms", publicDir],
  { cwd: libRoot, stdio: "inherit" }
)

await cp(path.join(libRoot, "assets/brand/tikxel-mark.svg"), path.join(publicDir, "tikxel-mark.svg"))
await cp(path.join(libRoot, "assets/brand/tikxel-logo.svg"), path.join(publicDir, "tikxel-logo.svg"))

console.log("Synced Tikxel registry, llms.txt, llms-full.txt, and brand assets into public/.")
