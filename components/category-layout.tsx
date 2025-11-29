"use client"

import { useTheme } from "next-themes"
import Image from "next/image"
import Link from "next/link"

interface Game {
  id: number
  title: string
  image: string
  releaseDate: string
  price: string
}

interface CategoryLayoutProps {
  categoryName: string
  games: Game[]
}

export default function CategoryLayout({ categoryName, games }: CategoryLayoutProps) {
  const { theme } = useTheme()
  const isDarkMode = theme === "dark"

  return (
    <div className={`min-h-screen flex flex-col ${isDarkMode ? "bg-gaming-darkest-gray" : "bg-white"}`}>
      {/* Main content */}
      <main className="flex-1 container mx-auto px-4 py-6">
        <h1 className={`text-3xl font-bold text-center mb-8 ${isDarkMode ? "text-white" : "text-black"}`}>
          {categoryName.toUpperCase()}
        </h1>

        <div className="space-y-6 max-w-4xl mx-auto">
          {games.map((game) => (
            <Link href={`/game/${game.id}`} key={game.id}>
              <div
                className={`flex border ${isDarkMode ? "border-gray-700 bg-gaming-dark-gray" : "border-gray-300 bg-gray-200"} rounded-md overflow-hidden p-2`}
              >
                <div className="w-32 h-32 relative flex-shrink-0">
                  <Image
                    src={game.image || "/placeholder.svg"}
                    alt={game.title}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
                <div className="flex-1 flex items-center justify-between p-6">
                  <div>
                    <h3 className={`font-medium ${isDarkMode ? "text-white" : "text-black"}`}>{game.title}</h3>
                    <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                      Release Date: {game.releaseDate}
                    </p>
                  </div>
                  <div className={`font-bold ${isDarkMode ? "text-purple-400" : "text-blue-600"}`}>{game.price}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
