import CategoryLayout from "@/components/category-layout"
import { horrorGames } from "@/lib/category-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Horror Games",
  description: "Browse our collection of horror games",
}

export default function HorrorCategoryPage() {
  return <CategoryLayout categoryName="Horror" games={horrorGames} />
}
