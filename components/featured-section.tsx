"use client"
import { useTheme } from "next-themes"
import Image from "next/image"
import Link from "next/link"

export default function FeaturedSection() {
  const { theme } = useTheme()
  const isDarkMode = theme === "dark"

  // Featured game data
  const featuredGame = {
    id: 1,
    title: "Featured Game Title",
    description: "This is a featured game with amazing graphics and gameplay. Experience the adventure now!",
    image: "/placeholder.svg?height=400&width=800",
  }

  return (
    <div className={`${isDarkMode ? "bg-gaming-dark-gray" : "bg-gray-200"} p-4 h-full rounded-md overflow-hidden`}>
      <h2 className={`font-bold text-sm mb-3 ${isDarkMode ? "text-purple-400" : ""}`}>FEATURED & RECOMMENDED</h2>

      <Link href={`/game/${featuredGame.id}`} className="block">
        <div className="relative aspect-[21/9] w-full mb-3">
          <Image
            src={featuredGame.image || "/placeholder.svg"}
            alt={featuredGame.title}
            fill
            className="object-cover rounded-md"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
            priority
          />
        </div>

        <h3 className={`text-xl font-bold mb-2 ${isDarkMode ? "text-white" : "text-gray-800"}`}>
          {featuredGame.title}
        </h3>

        <p className={`${isDarkMode ? "text-gray-300" : "text-gray-600"} text-sm line-clamp-2`}>
          {featuredGame.description}
        </p>
      </Link>
    </div>
  )
}
