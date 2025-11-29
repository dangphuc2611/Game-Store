"use client"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import RecommendedCarousel from "@/components/recommended-carousel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTheme } from "next-themes"
import { useCart } from "@/context/cart-context"
import { useState, useEffect } from "react"
import { ShoppingCart, Check, LogIn } from "lucide-react"
import { useRouter } from "next/navigation"

// Mock game data - in a real app, this would come from an API or database
const getGameById = (id: string) => {
  return {
    id: Number.parseInt(id),
    name: "ABCXYZFJDJSKHSDKFJL",
    price: "200,000 VND",
    priceUsd: "$9,000 VND",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    longDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    category: "abcxyz",
    status: "Available",
    image: "/placeholder.svg?height=300&width=300",
    screenshots: [
      "/placeholder.svg?height=80&width=80",
      "/placeholder.svg?height=80&width=80",
      "/placeholder.svg?height=80&width=80",
      "/placeholder.svg?height=80&width=80",
    ],
  }
}

// Mock recommended games data
const recommendedGames = [
  { id: 1, title: "Recommended Game 1", image: "/placeholder.svg?height=150&width=240" },
  { id: 2, title: "Recommended Game 2", image: "/placeholder.svg?height=150&width=240" },
  { id: 3, title: "Recommended Game 3", image: "/placeholder.svg?height=150&width=240" },
]

export default function GamePage({ params }: { params: { id: string } }) {
  const { theme } = useTheme()
  const isDarkMode = theme === "dark"
  const game = getGameById(params.id)
  const { addToCart } = useCart()
  const [addedToCart, setAddedToCart] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const router = useRouter()

  // Check if user is logged in
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true"
    setIsLoggedIn(loggedIn)

    // Listen for storage events (in case login state changes in another tab)
    const handleStorageChange = () => {
      const updatedLoggedIn = localStorage.getItem("isLoggedIn") === "true"
      setIsLoggedIn(updatedLoggedIn)
    }

    window.addEventListener("storage", handleStorageChange)
    return () => {
      window.removeEventListener("storage", handleStorageChange)
    }
  }, [])

  const handleAddToCart = () => {
    // If not logged in, redirect to login page
    if (!isLoggedIn) {
      router.push("/login-frame")
      return
    }

    // Otherwise, add to cart as normal
    addToCart({
      id: game.id,
      title: game.name,
      price: game.price,
      image: game.image,
    })

    // Show success indicator
    setAddedToCart(true)

    // Reset after 2 seconds
    setTimeout(() => {
      setAddedToCart(false)
    }, 2000)
  }

  return (
    <div className={`min-h-screen flex flex-col ${isDarkMode ? "bg-gaming-darkest-gray" : "bg-white"}`}>
      {/* Main content */}
      <main className="flex-1 container mx-auto px-4 py-6">
        {/* Game details section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {/* Game image */}
          <div>
            <div className={`${isDarkMode ? "bg-gaming-dark-gray" : "bg-gray-200"} aspect-square w-full relative mb-4`}>
              <Image
                src={game.image || "/placeholder.svg"}
                alt={game.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {game.screenshots.map((screenshot, index) => (
                <div
                  key={index}
                  className={`${isDarkMode ? "bg-gaming-dark-gray" : "bg-gray-200"} aspect-square relative`}
                >
                  <Image
                    src={screenshot || "/placeholder.svg"}
                    alt={`Screenshot ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Game info */}
          <div>
            <h1 className={`text-2xl font-bold ${isDarkMode ? "text-purple-400" : "text-blue-600"} mb-2`}>
              Game Name: {game.name}
            </h1>
            <p className={`text-lg font-bold mb-4 ${isDarkMode ? "text-white" : ""}`}>
              {game.price} ({game.priceUsd})
            </p>
            <p className={`mb-6 ${isDarkMode ? "text-gray-300" : ""}`}>{game.description}</p>
            <div className="mb-4">
              <p className={isDarkMode ? "text-gray-300" : ""}>
                <span className={`font-semibold ${isDarkMode ? "text-purple-400" : ""}`}>Category:</span>{" "}
                {game.category}
              </p>
              <p className={isDarkMode ? "text-gray-300" : ""}>
                <span className={`font-semibold ${isDarkMode ? "text-purple-400" : ""}`}>Status:</span> {game.status}
              </p>
            </div>
            <div className="flex gap-4">
              <Button
                className={`${isLoggedIn ? "bg-red-500 hover:bg-red-600" : "bg-gray-500 hover:bg-gray-600"} text-white flex items-center gap-2`}
                onClick={handleAddToCart}
                disabled={addedToCart}
              >
                {!isLoggedIn ? (
                  <>
                    <LogIn className="h-4 w-4" />
                    SIGN IN TO BUY
                  </>
                ) : addedToCart ? (
                  <>
                    <Check className="h-4 w-4" />
                    ADDED TO CART
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" />
                    ADD TO CART
                  </>
                )}
              </Button>
              {isLoggedIn && (
                <Button
                  className={`${isDarkMode ? "bg-gaming-purple hover:bg-purple-700" : "bg-blue-500 hover:bg-blue-600"} text-white`}
                >
                  BUY NOW
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Description and Comments tabs */}
        <div className="mb-10">
          <Tabs defaultValue="description">
            <TabsList
              className={`border-b ${isDarkMode ? "border-gray-700" : ""} w-full justify-start rounded-none ${isDarkMode ? "bg-transparent" : ""}`}
            >
              <TabsTrigger
                value="description"
                className={`rounded-none ${
                  isDarkMode
                    ? "text-gray-300 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-purple-400 bg-transparent"
                    : ""
                }`}
              >
                Description
              </TabsTrigger>
              <TabsTrigger
                value="comments"
                className={`rounded-none ${
                  isDarkMode
                    ? "text-gray-300 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-purple-400 bg-transparent"
                    : ""
                }`}
              >
                Comments
              </TabsTrigger>
            </TabsList>
            <TabsContent
              value="description"
              className={`${isDarkMode ? "bg-gaming-dark-gray text-gray-300" : "bg-gray-100"} p-4 mt-4`}
            >
              <p>{game.longDescription}</p>
            </TabsContent>
            <TabsContent
              value="comments"
              className={`${isDarkMode ? "bg-gaming-dark-gray text-gray-300" : "bg-gray-100"} p-4 mt-4`}
            >
              <p>No comments yet.</p>
            </TabsContent>
          </Tabs>
        </div>

        {/* Recommended Games Carousel */}
        <div className="mb-10">
          <h2 className={`text-lg font-bold mb-4 ${isDarkMode ? "text-white" : ""}`}>
            RECOMMENDED GAMES YOU SHOULD PLAY
          </h2>
          <RecommendedCarousel games={recommendedGames} />
        </div>
      </main>
    </div>
  )
}
