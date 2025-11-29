"use client"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

interface SettingsDialogProps {
  isOpen: boolean
  onClose: () => void
  isLoggedIn: boolean
  onLogin: () => void
  onLogout: () => void
}

export default function SettingsDialog({ isOpen, onClose, isLoggedIn, onLogin, onLogout }: SettingsDialogProps) {
  const { theme, setTheme } = useTheme()
  const isDarkMode = theme === "dark"
  const [userEmail, setUserEmail] = useState("")
  const [username, setUsername] = useState("")

  useEffect(() => {
    if (isLoggedIn) {
      const email = localStorage.getItem("userEmail")
      const storedUsername = localStorage.getItem("username")

      if (email) {
        setUserEmail(email)
      }

      if (storedUsername) {
        setUsername(storedUsername)
      }
    }
  }, [isLoggedIn, isOpen])

  const handleThemeToggle = () => {
    setTheme(isDarkMode ? "light" : "dark")
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`sm:max-w-md ${isDarkMode ? "bg-gaming-darkest-gray border-gray-800" : "bg-white"}`}>
        <DialogHeader>
          <DialogTitle className={isDarkMode ? "text-white" : ""}>
            {isLoggedIn ? "General Setting" : "Guest Setting"}
          </DialogTitle>
        </DialogHeader>
        <div className={isDarkMode ? "bg-gaming-dark-gray p-6 rounded" : "bg-gray-200 p-6 rounded"}>
          {isLoggedIn && (
            <div className="mb-4">
              <p className={`font-medium mb-2 ${isDarkMode ? "text-gray-300" : ""}`}>Username: {username}</p>
              <p className={`font-medium mb-2 ${isDarkMode ? "text-gray-300" : ""}`}>Email: {userEmail}</p>
            </div>
          )}

          <div className="flex items-center justify-between mb-4">
            <p className={`font-medium ${isDarkMode ? "text-gray-300" : ""}`}>Change dark/light mode</p>
            <Switch checked={isDarkMode} onCheckedChange={handleThemeToggle} />
          </div>

          {isLoggedIn ? (
            <Button
              variant="outline"
              className={`w-full mt-4 ${isDarkMode ? "border-gray-700 text-gray-300 hover:text-white hover:bg-gray-800" : ""}`}
              onClick={onLogout}
            >
              Log out
            </Button>
          ) : (
            <Button
              variant="outline"
              className={`w-full mt-4 ${isDarkMode ? "border-gray-700 text-gray-300 hover:text-white hover:bg-gray-800" : ""}`}
              onClick={onLogin}
            >
              Sign in
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
