"use client"
import { GalleryVerticalEnd } from "lucide-react"
import { LoginForm } from "@/components/login-form"
import { useTheme } from "next-themes"

export default function LoginPage() {
  const { theme } = useTheme()
  const isDarkMode = theme === "dark"

  return (
    <div className={`grid min-h-svh lg:grid-cols-2 ${isDarkMode ? "bg-gaming-darkest-gray" : "bg-white"}`}>
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="/" className={`flex items-center gap-2 font-medium ${isDarkMode ? "text-white" : ""}`}>
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <GalleryVerticalEnd className="size-4" />
            </div>
            LOGO
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>
      <div className={`relative hidden ${isDarkMode ? "bg-gray-700" : "bg-gray-100"} lg:block`}>
        <img
          src="/placeholder.svg"
          alt="Image"
          className={`absolute inset-0 h-full w-full object-cover ${isDarkMode ? "dark:brightness-[0.2] dark:grayscale" : ""}`}
        />
      </div>
    </div>
  )
}
