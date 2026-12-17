import { HomeView } from "@/components/pages/home-view"
import { getRegistryCatalog } from "@/lib/registry-data"

export default function HomePage() {
  return <HomeView catalog={getRegistryCatalog()} locale="en" />
}
