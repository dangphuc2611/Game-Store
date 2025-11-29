"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useTheme } from "next-themes"

// Update the Game interface to match what we're using in the game details page
interface Game {
  id: number
  title: string
  image: string
}

interface RecommendedCarouselProps {
  games: Game[]
}

export default function RecommendedCarousel({ games }: RecommendedCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)
  const totalSlides = Math.ceil(games.length / 2)
  const { theme } = useTheme()
  const isDarkMode = theme === "dark"

  const goToSlide = (index: number) => {
    if (isAnimating) return

    setIsAnimating(true)
    setCurrentIndex(index)

    setTimeout(() => {
      setIsAnimating(false)
    }, 500)
  }

  const goToPrevSlide = () => {
    const newIndex = (currentIndex - 1 + totalSlides) % totalSlides
    goToSlide(newIndex)
  }

  const goToNextSlide = () => {
    const newIndex = (currentIndex + 1) % totalSlides
    goToSlide(newIndex)
  }

  // Make the recommended carousel smaller
  return (
    <div className={`relative ${isDarkMode ? "bg-gaming-dark-gray" : "bg-gray-100"} p-4 rounded-lg`}>
      <div className="overflow-hidden relative">
        <div
          ref={carouselRef}
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {Array.from({ length: totalSlides }).map((_, slideIndex) => (
            <div key={slideIndex} className="w-full flex-shrink-0 flex gap-3">
              {games.slice(slideIndex * 2, slideIndex * 2 + 2).map((game) => (
                <div key={game.id} className="w-1/2 px-1">
                  <Link href={`/game/${game.id}`}>
                    <div className="relative aspect-[16/10] mb-1">
                      <Image
                        src={game.image || "/placeholder.svg"}
                        alt={game.title}
                        fill
                        className="object-cover rounded-md"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <h3 className={`text-xs font-medium truncate ${isDarkMode ? "text-white" : ""}`}>{game.title}</h3>
                  </Link>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows - make them smaller */}
      <Button
        variant="outline"
        size="icon"
        className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full w-7 h-7 ${
          isDarkMode ? "bg-gray-800 text-white hover:bg-gray-700" : "bg-white"
        }`}
        onClick={goToPrevSlide}
      >
        <ChevronLeft className="h-3 w-3" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rounded-full w-7 h-7 ${
          isDarkMode ? "bg-gray-800 text-white hover:bg-gray-700" : "bg-white"
        }`}
        onClick={goToNextSlide}
      >
        <ChevronRight className="h-3 w-3" />
      </Button>

      {/* Dots - make them smaller and closer together */}
      <div className="flex justify-center mt-2 space-x-1">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            className={`w-1.5 h-1.5 rounded-full ${
              currentIndex === index
                ? isDarkMode
                  ? "bg-purple-500"
                  : "bg-blue-500"
                : isDarkMode
                  ? "bg-gray-600"
                  : "bg-gray-300"
            }`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  )
}
