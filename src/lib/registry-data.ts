// Load static registry catalog and component source files at build time for SSG pages.
import { readFileSync } from "node:fs"
import path from "node:path"

export type CatalogComponent = {
  category: string
  description: string
  docsUrl: string
  exports: string[]
  files: string[]
  installCommand: string
  name: string
  registryDependencies: string[]
  skylineSafe: boolean
  title: string
  webviewSafe: boolean
}

export type RegistryCatalog = {
  componentCount: number
  homepage: string
  items: CatalogComponent[]
  name: string
  registryItemCount: number
  version: string
}

export type ComponentWithSource = CatalogComponent & {
  primaryFile: string
  sourceCode: string
}

const registryDir = path.join(process.cwd(), "public/r")

export function getRegistryCatalog(): RegistryCatalog {
  return JSON.parse(readFileSync(path.join(registryDir, "catalog.json"), "utf8")) as RegistryCatalog
}

export function getComponentsWithSource(): ComponentWithSource[] {
  const catalog = getRegistryCatalog()
  return catalog.items.map((item) => {
    const raw = JSON.parse(readFileSync(path.join(registryDir, `${item.name}.json`), "utf8")) as {
      files: Array<{ content: string; path: string }>
    }
    const primary = raw.files[0]
    return {
      ...item,
      primaryFile: primary?.path ?? `components/ui/${item.name}.tsx`,
      sourceCode: primary?.content ?? ""
    }
  })
}
