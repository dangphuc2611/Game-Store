"use client"

import { useTheme } from "next-themes"
import Link from "next/link"

export default function Footer() {
  const { theme } = useTheme()
  const isDarkMode = theme === "dark"

  return (
    <footer
      className={`${isDarkMode ? "bg-gaming-darkest-gray border-gray-800" : "bg-white border-gray-200"} border-t py-8`}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Copyright */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? "text-white" : "text-gray-800"}`}>About Us</h3>
            <p className={`text-sm ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
              <span className="mr-1">©</span>
              Copyright 2025 LouerG. All rights reserved.
            </p>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? "text-white" : "text-gray-800"}`}>Contact</h3>
            <ul className={`text-sm ${isDarkMode ? "text-gray-300" : "text-gray-600"} space-y-2`}>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Email: contact@louerg.com</li>
            </ul>
          </div>

          {/* Categories */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? "text-white" : "text-gray-800"}`}>Categories</h3>
            <ul className={`text-sm ${isDarkMode ? "text-gray-300" : "text-gray-600"} space-y-2`}>
              <li>
                <Link href="/category/action" className={`hover:${isDarkMode ? "text-purple-400" : "text-blue-600"}`}>
                  Action
                </Link>
              </li>
              <li>
                <Link
                  href="/category/adventure"
                  className={`hover:${isDarkMode ? "text-purple-400" : "text-blue-600"}`}
                >
                  Adventure
                </Link>
              </li>
              <li>
                <Link href="/category/rpg" className={`hover:${isDarkMode ? "text-purple-400" : "text-blue-600"}`}>
                  RPG
                </Link>
              </li>
              <li>
                <Link href="/category/strategy" className={`hover:${isDarkMode ? "text-purple-400" : "text-blue-600"}`}>
                  Strategy
                </Link>
              </li>
              <li>
                <Link href="/category/horror" className={`hover:${isDarkMode ? "text-purple-400" : "text-blue-600"}`}>
                  Horror
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
