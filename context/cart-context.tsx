"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface CartItem {
  id: number
  name: string
  title: string
  price: string
  image: string
  quantity: number
}

interface CartContextType {
  cartItems: CartItem[]
  addToCart: (item: Omit<CartItem, "quantity">) => void
  removeFromCart: (id: number | string) => void
  clearCart: () => void
  getCartTotal: () => number
  getCartCount: () => number
  isInCart: (nameOrId: number | string) => boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  // Load cart from localStorage on initial render
  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart))
      } catch (error) {
        console.error("Failed to parse cart from localStorage:", error)
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems))
  }, [cartItems])

  // Check if an item is already in the cart by id or name
  const isInCart = (nameOrId: number | string) => {
    return cartItems.some(
      (item) =>
        (typeof nameOrId === "number" && item.id === nameOrId) ||
        (typeof nameOrId === "string" && item.name === nameOrId),
    )
  }

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    setCartItems((prevItems) => {
      // Check if item already exists in cart by id or name
      if (isInCart(item.id) || (item.name && isInCart(item.name))) {
        // Item already exists, don't add it again
        return prevItems
      } else {
        // Item doesn't exist, add new item with quantity 1
        return [...prevItems, { ...item, quantity: 1 }]
      }
    })
  }

  const removeFromCart = (idOrName: number | string) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) =>
          (typeof idOrName === "number" && item.id !== idOrName) ||
          (typeof idOrName === "string" && item.name !== idOrName),
      ),
    )
  }

  const clearCart = () => {
    setCartItems([])
  }

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      // Extract numeric value from price string (e.g., "$59.99" -> 59.99)
      const price = Number.parseFloat(item.price.replace(/[^0-9.]/g, ""))
      return total + price * item.quantity
    }, 0)
  }

  const getCartCount = () => {
    return cartItems.length
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        getCartTotal,
        getCartCount,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
