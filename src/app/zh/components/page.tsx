import { ComponentsView } from "@/components/pages/components-view"
import { getComponentsWithSource } from "@/lib/registry-data"

export const metadata = { title: "组件库" }

export default function ZhComponentsPage() {
  return <ComponentsView components={getComponentsWithSource()} locale="zh" />
}
