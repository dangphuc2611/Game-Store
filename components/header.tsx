"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import CategoryDropdown from "./category-dropdown"
import SettingsDialog from "./settings-dialog"
import { useTheme } from "next-themes"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/context/cart-context"

export default function Header() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState("")
  const { getCartCount } = useCart()

  const { theme } = useTheme()
  const isDarkMode = theme === "dark"

  // Check if user is logged in on component mount and when localStorage changes
  useEffect(() => {
    const checkLoginStatus = () => {
      const loggedIn = localStorage.getItem("isLoggedIn") === "true"
      const userEmail = localStorage.getItem("userEmail")

      setIsLoggedIn(loggedIn)
      if (userEmail) {
        // Extract username from email (everything before @)
        const name = userEmail.split("@")[0].toUpperCase()
        setUsername(name)
      }
    }

    // Check on mount
    checkLoginStatus()

    // Listen for storage events (in case login state changes in another tab)
    window.addEventListener("storage", checkLoginStatus)

    return () => {
      window.removeEventListener("storage", checkLoginStatus)
    }
  }, [])

  const handleLogin = () => {
    // Navigate to login page
    router.push("/login-frame")
    setIsSettingsOpen(false)
  }

  const handleLogout = () => {
    // Clear login state
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("username")
    setIsLoggedIn(false)
    setUsername("")
    setIsSettingsOpen(false)
  }

  const handleSignInClick = () => {
    if (!isLoggedIn) {
      // Navigate to login page
      router.push("/login-frame")
    } else {
      // Open settings if already logged in
      setIsSettingsOpen(true)
    }
  }

  const cartCount = getCartCount()

  return (
    <header className={`${isDarkMode ? "bg-gaming-darkest-gray border-gray-800" : "bg-white"} border-b w-100vw`}>
      <div>
        <div className="flex justify-between items-center h-16 container">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className={`font-bold text-xl ${isDarkMode ? "text-white" : ""}`}>
              LOURG
            </Link>
          </div>
          <input
            type="text"
            className={`ml-4 w-64 h-6 ${isDarkMode ? "bg-gray-700 text-white" : "bg-gray-200"} rounded w-[50vw] h-7`}
          ></input>
          {/* Sign In and Cart */}
          <div className="flex items-center space-x-4">
            {/* Only show cart icon when logged in */}
            {isLoggedIn && (
              <Link href="/cart" className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className={isDarkMode ? "text-gray-300 hover:text-white" : "text-gray-600"}
                >
                  <ShoppingCart className="h-5 w-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Button>
              </Link>
            )}
            <Button
              variant="ghost"
              className={isDarkMode ? "text-gray-300 hover:text-white" : "text-gray-600"}
              onClick={handleSignInClick}
            >
              {isLoggedIn ? username || "SIGNED IN" : "SIGN IN"}
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className={`flex border-t ${isDarkMode ? "border-gray-800" : ""} py-2`}>
          <ul className="container flex space-x-8 justify-around">
            <li>
              <Link
                href="/"
                className={`text-sm font-medium ${isDarkMode ? "text-purple-400 hover:text-purple-300" : "hover:text-blue-500"}`}
              >
                HOME
              </Link>
            </li>
            <li className="relative">
              <button
                className={`text-sm font-medium ${isDarkMode ? "text-gray-300 hover:text-white" : "hover:text-blue-500"}`}
                onClick={() => setIsOpen(!isOpen)}
              >
                CATEGORIES
              </button>
              {isOpen && <CategoryDropdown />}
            </li>
            <li>
              <Link
                href="/contact"
                className={`text-sm font-medium ${isDarkMode ? "text-gray-300 hover:text-white" : "hover:text-blue-500"}`}
              >
                CONTACT US
              </Link>
            </li>
            <li>
              <button
                className={`text-sm font-medium ${isDarkMode ? "text-gray-300 hover:text-white" : "hover:text-blue-500"}`}
                onClick={() => setIsSettingsOpen(true)}
              >
                SETTING
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Settings Dialog */}
      <SettingsDialog
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        isLoggedIn={isLoggedIn}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
    </header>
  )
}
