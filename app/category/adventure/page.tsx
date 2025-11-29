import CategoryLayout from "@/components/category-layout"
import { adventureGames } from "@/lib/category-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Adventure Games",
  description: "Browse our collection of adventure games",
}

export default function AdventureCategoryPage() {
  return <CategoryLayout categoryName="Adventure" games={adventureGames} />
}
