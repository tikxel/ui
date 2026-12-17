import { ComponentsView } from "@/components/pages/components-view"
import { getComponentsWithSource } from "@/lib/registry-data"

export const metadata = { title: "Components" }

export default function ComponentsPage() {
  return <ComponentsView components={getComponentsWithSource()} locale="en" />
}
