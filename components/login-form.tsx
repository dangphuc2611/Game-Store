"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"

export function LoginForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { theme } = useTheme()
  const isDarkMode = theme === "dark"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      // Call your API at localhost:8080
      const response = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      // Check if the request was successful
      if (response.ok) {
        const result = await response.json()

        if (result.success) {
          // Store login state and user info in localStorage
          localStorage.setItem("isLoggedIn", "true")
          localStorage.setItem("userEmail", result.email)
          localStorage.setItem("username", result.username)

          // Redirect to home page after successful login
          router.push("/")
        } else {
          // Display the error message from the API
          setError(result.message || "Login failed")
        }
      } else {
        // Handle HTTP errors
        const errorText = await response.text()
        setError(`Login failed: ${errorText || response.statusText}`)
      }
    } catch (error) {
      console.error("Login error:", error)
      setError("Connection error. Please check if the API server is running.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className={`text-3xl font-bold ${isDarkMode ? "text-white" : ""}`}>Login to your account</h1>
        <p className={isDarkMode ? "text-gray-400" : "text-gray-500 dark:text-gray-400"}>
          Enter your email below to login to your account
        </p>
      </div>

      {error && (
        <div className={`p-3 rounded-md ${isDarkMode ? "bg-red-900/20 text-red-200" : "bg-red-50 text-red-500"}`}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email" className={isDarkMode ? "text-gray-300" : ""}>
            Email
          </Label>
          <Input
            id="email"
            placeholder="m@example.com"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={isDarkMode ? "bg-gaming-dark-gray border-gray-700 text-white" : ""}
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password" className={isDarkMode ? "text-gray-300" : ""}>
              Password
            </Label>
            <a href="#" className={`text-sm underline ${isDarkMode ? "text-purple-400 hover:text-purple-300" : ""}`}>
              Forgot password?
            </a>
          </div>
          <Input
            id="password"
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={isDarkMode ? "bg-gaming-dark-gray border-gray-700 text-white" : ""}
          />
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox id="remember" className={isDarkMode ? "border-gray-600 data-[state=checked]:bg-purple-500" : ""} />
          <Label htmlFor="remember" className={isDarkMode ? "text-gray-300" : ""}>
            Remember me
          </Label>
        </div>
        <Button
          className={`w-full ${isDarkMode ? "bg-gaming-purple hover:bg-purple-700" : ""}`}
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Logging in..." : "Login"}
        </Button>
      </form>
      <div className={`mt-4 text-center text-sm ${isDarkMode ? "text-gray-400" : ""}`}>
        Don&apos;t have an account?{" "}
        <Link href="/register" className={`underline ${isDarkMode ? "text-purple-400 hover:text-purple-300" : ""}`}>
          Sign up
        </Link>
      </div>
    </div>
  )
}
