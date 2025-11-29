"use client"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import RecommendedCarousel from "@/components/recommended-carousel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTheme } from "next-themes"
import { useCart } from "@/context/cart-context"
import { useState, useEffect } from "react"
import { ShoppingCart, Check, LogIn, ShoppingBag } from "lucide-react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"

// Game data for this specific game
const gameData = {
  id: 1,
  name: "blackmythwukong", // This should match the folder name
  title: "Black Myth: Wukong",
  price: "$59.99",
  priceUsd: "$59.99",
  description:
    "Black Myth: Wukong is an action RPG rooted in Chinese mythology. Play as the Destined One and embark on a journey to discover the truth behind legends in this gorgeous game with challenging combat.",
  longDescription:
    "Black Myth: Wukong is an action RPG rooted in Chinese mythology. Play as the Destined One and embark on a journey to discover the truth behind legends in this gorgeous game with challenging combat. The game features stunning visuals, intense boss battles, and a rich world inspired by Journey to the West.",
  category: "Action RPG",
  status: "Available",
  image: "/placeholder.svg?height=300&width=300",
  screenshots: [
    "/placeholder.svg?height=80&width=80",
    "/placeholder.svg?height=80&width=80",
    "/placeholder.svg?height=80&width=80",
    "/placeholder.svg?height=80&width=80",
  ],
}

// Mock recommended games data
const recommendedGames = [
  { id: 1, title: "Recommended Game 1", image: "/placeholder.svg?height=150&width=240" },
  { id: 2, title: "Recommended Game 2", image: "/placeholder.svg?height=150&width=240" },
  { id: 3, title: "Recommended Game 3", image: "/placeholder.svg?height=150&width=240" },
]

export default function BlackMythWukongPage() {
  const { theme } = useTheme()
  const isDarkMode = theme === "dark"
  const { addToCart, isInCart } = useCart()
  const [addedToCart, setAddedToCart] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  // Extract game name from pathname
  const gameName = pathname.split("/").pop() || ""

  // Check if this game is already in the cart
  const gameInCart = isInCart(gameName)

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

    // If already in cart, don't add again
    if (gameInCart) {
      return
    }

    // Otherwise, add to cart as normal
    addToCart({
      id: gameData.id,
      name: gameData.name,
      title: gameData.title,
      price: gameData.price,
      image: gameData.image,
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
                src={gameData.image || "/placeholder.svg"}
                alt={gameData.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {gameData.screenshots.map((screenshot, index) => (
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
              {gameData.title}
            </h1>
            <p className={`text-lg font-bold mb-4 ${isDarkMode ? "text-white" : ""}`}>{gameData.price}</p>
            <p className={`mb-6 ${isDarkMode ? "text-gray-300" : ""}`}>{gameData.description}</p>
            <div className="mb-4">
              <p className={isDarkMode ? "text-gray-300" : ""}>
                <span className={`font-semibold ${isDarkMode ? "text-purple-400" : ""}`}>Category:</span>{" "}
                {gameData.category}
              </p>
              <p className={isDarkMode ? "text-gray-300" : ""}>
                <span className={`font-semibold ${isDarkMode ? "text-purple-400" : ""}`}>Status:</span>{" "}
                {gameData.status}
              </p>
            </div>
            <div className="flex gap-4">
              {!isLoggedIn ? (
                <Button
                  className="bg-gray-500 hover:bg-gray-600 text-white flex items-center gap-2"
                  onClick={handleAddToCart}
                >
                  <LogIn className="h-4 w-4" />
                  SIGN IN TO BUY
                </Button>
              ) : gameInCart ? (
                <Link href="/cart">
                  <Button className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2">
                    <ShoppingBag className="h-4 w-4" />
                    VIEW IN CART
                  </Button>
                </Link>
              ) : (
                <Button
                  className="bg-red-500 hover:bg-red-600 text-white flex items-center gap-2"
                  onClick={handleAddToCart}
                  disabled={addedToCart}
                >
                  {addedToCart ? (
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
              )}
              {isLoggedIn && !gameInCart && (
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
              <p>{gameData.longDescription}</p>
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
