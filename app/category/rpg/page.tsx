import CategoryLayout from "@/components/category-layout"
import { rpgGames } from "@/lib/category-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "RPG Games",
  description: "Browse our collection of role-playing games",
}

export default function RpgCategoryPage() {
  return <CategoryLayout categoryName="RPG" games={rpgGames} />
}
