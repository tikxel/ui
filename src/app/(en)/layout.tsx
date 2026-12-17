import { SiteShell } from "@/components/site-shell"
import { getRegistryCatalog } from "@/lib/registry-data"

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  const { version } = getRegistryCatalog()
  return (
    <SiteShell locale="en" version={version}>
      {children}
    </SiteShell>
  )
}
