import { HomeView } from "@/components/pages/home-view"
import { getRegistryCatalog } from "@/lib/registry-data"

export default function ZhHomePage() {
  return <HomeView catalog={getRegistryCatalog()} locale="zh" />
}
