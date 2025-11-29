import CategoryLayout from "@/components/category-layout"
import { strategyGames } from "@/lib/category-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Strategy Games",
  description: "Browse our collection of strategy games",
}

export default function StrategyCategoryPage() {
  return <CategoryLayout categoryName="Strategy" games={strategyGames} />
}
