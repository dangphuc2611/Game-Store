"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useTheme } from "next-themes"

export function RegisterForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const { theme } = useTheme()
  const isDarkMode = theme === "dark"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate registration process
    setTimeout(() => {
      setIsLoading(false)
      // Redirect to home page after registration
      router.push("/")
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-black"}`}>Create to your account</h1>
        <p className={isDarkMode ? "text-gray-400" : "text-gray-600"}>
          Enter the field below to create to your account
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="username" className={isDarkMode ? "text-gray-300" : ""}>
            Username
          </Label>
          <Input
            id="username"
            required
            className={isDarkMode ? "bg-gaming-dark-gray border-gray-700 text-white" : ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className={isDarkMode ? "text-gray-300" : ""}>
            Email
          </Label>
          <Input
            id="email"
            type="email"
            required
            className={isDarkMode ? "bg-gaming-dark-gray border-gray-700 text-white" : ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password" className={isDarkMode ? "text-gray-300" : ""}>
            Password
          </Label>
          <Input
            id="password"
            type="password"
            required
            className={isDarkMode ? "bg-gaming-dark-gray border-gray-700 text-white" : ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirmPassword" className={isDarkMode ? "text-gray-300" : ""}>
            Re-enter password
          </Label>
          <Input
            id="confirmPassword"
            type="password"
            required
            className={isDarkMode ? "bg-gaming-dark-gray border-gray-700 text-white" : ""}
          />
        </div>
        <Button
          className={`w-full ${isDarkMode ? "bg-white text-black hover:bg-gray-200" : "bg-black text-white hover:bg-gray-800"}`}
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Creating Account..." : "Create Account"}
        </Button>
      </form>
      <div className="text-center text-sm">
        Already have an account?{" "}
        <Link
          href="/login-frame"
          className={`${isDarkMode ? "text-purple-400 hover:text-purple-300" : "text-blue-600 hover:text-blue-800"}`}
        >
          Login
        </Link>
      </div>
    </div>
  )
}
