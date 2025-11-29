"use client"

import { useCart } from "@/context/cart-context"
import { useTheme } from "next-themes"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function CartPage() {
  const { cartItems, removeFromCart, clearCart, getCartTotal } = useCart()
  const { theme } = useTheme()
  const isDarkMode = theme === "dark"
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Check if user is logged in
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true"
    setIsLoggedIn(loggedIn)

    // If not logged in, redirect to login page
    if (!loggedIn) {
      router.push("/login-frame")
    }
  }, [router])

  // Don't render anything if not logged in (prevents flash of content before redirect)
  if (!isLoggedIn) {
    return null
  }

  return (
    <div className={`min-h-screen flex flex-col ${isDarkMode ? "bg-gaming-darkest-gray" : "bg-white"}`}>
      <main className="flex-1 container mx-auto px-4 py-6">
        <h1 className={`text-2xl font-bold mb-6 ${isDarkMode ? "text-white" : ""}`}>Your Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className={`text-center py-12 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
            <p className="mb-4">Your cart is empty</p>
            <Link href="/">
              <Button className={isDarkMode ? "bg-gaming-purple hover:bg-purple-700" : "bg-blue-500 hover:bg-blue-600"}>
                Continue Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <div
                className={`grid grid-cols-12 gap-4 py-2 font-semibold ${isDarkMode ? "text-gray-300" : "text-gray-700"} border-b ${isDarkMode ? "border-gray-700" : "border-gray-200"}`}
              >
                <div className="col-span-8">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Actions</div>
              </div>

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className={`grid grid-cols-12 gap-4 py-4 items-center border-b ${
                    isDarkMode ? "border-gray-700 text-gray-300" : "border-gray-200"
                  }`}
                >
                  <div className="col-span-8 flex items-center gap-4">
                    <div className="relative w-16 h-16">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        fill
                        className="object-cover rounded-md"
                        sizes="64px"
                      />
                    </div>
                    <Link
                      href={item.name ? `/game/${item.name}` : `/game/${item.id}`}
                      className={`hover:${isDarkMode ? "text-purple-400" : "text-blue-600"}`}
                    >
                      {item.title}
                    </Link>
                  </div>
                  <div className="col-span-2 text-center">{item.price}</div>
                  <div className="col-span-2 text-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(item.name || item.id)}
                      className={`text-red-500 hover:text-red-700 hover:bg-transparent`}
                    >
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <Button
                variant="outline"
                onClick={clearCart}
                className={isDarkMode ? "border-gray-700 text-gray-300 hover:bg-gray-800" : ""}
              >
                Clear Cart
              </Button>

              <div className={`text-xl font-bold ${isDarkMode ? "text-white" : ""}`}>
                Total: ${getCartTotal().toFixed(2)}
              </div>

              <Button className={isDarkMode ? "bg-gaming-purple hover:bg-purple-700" : "bg-blue-500 hover:bg-blue-600"}>
                Proceed to Checkout
              </Button>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
