"use client"
import Link from "next/link"
import { useTheme } from "next-themes"

export default function CategoryDropdown() {
  const { theme } = useTheme()
  const isDarkMode = theme === "dark"

  const categories = [
    { name: "Action", href: "/category/action" },
    { name: "Adventure", href: "/category/adventure" },
    { name: "RPG", href: "/category/rpg" },
    { name: "Strategy", href: "/category/strategy" },
    { name: "Horror", href: "/category/horror" },
  ]

  return (
    <div
      className={`absolute top-full left-0 mt-1 w-40 ${
        isDarkMode ? "bg-gaming-dark-gray border-gray-800" : "bg-white border"
      } border shadow-lg z-10`}
    >
      <ul>
        {categories.map((category) => (
          <li
            key={category.name}
            className={`${isDarkMode ? "border-b border-gray-800" : "border-b border-gray-100"} last:border-b-0`}
          >
            <Link
              href={category.href}
              className={`block px-4 py-2 text-sm ${
                isDarkMode ? "text-gray-300 hover:bg-gray-800 hover:text-white" : "hover:bg-gray-100"
              }`}
            >
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
