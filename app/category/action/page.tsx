import CategoryLayout from "@/components/category-layout"
import { actionGames } from "@/lib/category-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Action Games",
  description: "Browse our collection of action games",
}

export default function ActionCategoryPage() {
  return <CategoryLayout categoryName="Action" games={actionGames} />
}
