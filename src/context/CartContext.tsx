import type { ReactNode } from 'react';
import React, { createContext, useContext, useState, useEffect } from 'react'
import { API_BASE_URL } from '#/lib/api'



// interface CartItem {
//   productId: number
//   quantity: number
//   [key: string]: any
// }


interface CartItem {
  id: number
  productId: number
  quantity: number
}



interface BackendCartItem {
  id: number
  cartId: number
  productId: number
  quantity: number
}


interface CartContextType {
  cartItems: CartItem[]
  addToCart: (productId: number, quantity: number) => void
  increaseQuantity: (productId: number) => void
  decreaseQuantity: (productId: number) => void
  deleteItem: (productId: number) => void
  checkout: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)




export function CartProvider({ children }: { children: ReactNode }) {


  const [cartItems, setCartItems] = useState<CartItem[]>([])


  useEffect(() => {
  const fetchCart = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/cart`)

      if (!response.ok) {
        throw new Error("Failed to fetch cart")
      }

      const data = await response.json()

      setCartItems(
        data.cartItems.map((item: BackendCartItem) => ({
          id: item.id,
          productId: item.productId,
          quantity: item.quantity,
        }))
      )
    } catch (error) {
      console.error("Failed to fetch cart:", error)
    }
  }

  fetchCart()
}, [])



  // const addToCart = async (productId: number, quantity: number) => {
  //   setCartItems((prev) => {

  //     const existing = prev.find((item) => item.productId === productId)
  //     if (existing) {
        
  //       return prev.map((item) =>
  //         item.productId === productId
  //           ? { ...item, quantity: item.quantity + quantity }
  //           : item
  //       )
  //     }
  //     return [...prev, { productId, quantity }]
  //   })
  // }





  // const increaseQuantity = (productId: number) => {
  //   setCartItems((prev) =>
  //     prev.map((item) =>
  //       item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
  //     )
  //   )
  // }
const addToCart = async (productId: number, quantity: number) => {
  const response = await fetch(
    `${API_BASE_URL}/cart/items`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
        quantity,
      }),
    }
  )

  if (!response.ok) {
    throw new Error("Failed to add item to cart")
  }

  const newItem = await response.json()

  setCartItems((prev) => {
    const existing = prev.find(
      (item) => item.productId === productId
    )

    if (existing) {
      return prev.map((item) =>
        item.id === newItem.id
          ? {
              ...item,
              quantity: newItem.quantity,
            }
          : item
      )
    }

    return [...prev, newItem]
  })
}




  const increaseQuantity = async (productId: number) => {
  const item = cartItems.find((item) => item.productId === productId)
  if (!item) return

  const response = await fetch(
    `${API_BASE_URL}/cart/items/${item.id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        quantity: item.quantity + 1,
      }),
    }
  )

  if (!response.ok) {
    throw new Error("Failed to increase quantity")
  }

  const updatedItem = await response.json()

  setCartItems((prev) =>
    prev.map((item) =>
      item.id === updatedItem.id
        ? { ...item, quantity: updatedItem.quantity }
        : item
    )
  )
}



  // const decreaseQuantity = (productId: number) => {
  //   setCartItems((prev) =>
  //     prev.map((item) =>
  //       item.productId === productId
  //         ? { ...item, quantity: Math.max(1, item.quantity - 1) }
  //         : item
  //     )
  //   )
  // }
  const decreaseQuantity = async (productId: number) => {
  const item = cartItems.find((item) => item.productId === productId)
  if (!item) return

  const newQuantity = Math.max(1, item.quantity - 1)

  const response = await fetch(
    `${API_BASE_URL}/cart/items/${item.id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        quantity: newQuantity,
      }),
    }
  )

  if (!response.ok) {
    throw new Error("Failed to decrease quantity")
  }

  const updatedItem = await response.json()

  setCartItems((prev) =>
    prev.map((item) =>
      item.id === updatedItem.id
        ? { ...item, quantity: updatedItem.quantity }
        : item
    )
  )
}




  // const deleteItem = (productId: number) => {
  //   setCartItems((prev) => prev.filter((item) => item.productId !== productId))
  // }
const deleteItem = async (productId: number) => {
  const item = cartItems.find((item) => item.productId === productId)
  if (!item) return

  const response = await fetch(
    `${API_BASE_URL}/cart/items/${item.id}`,
    {
      method: "DELETE",
    }
  )

  if (!response.ok) {
    throw new Error("Failed to delete cart item")
  }

  setCartItems((prev) =>
    prev.filter((cartItem) => cartItem.id !== item.id)
  )
}


  // const checkout = () => {
  //   setCartItems([])
  // }
const checkout = async () => {
  const response = await fetch(
    `${API_BASE_URL}/cart/checkout`,
    {
      method: "POST",
    }
  )

  if (!response.ok) {
    throw new Error("Checkout failed")
  }

  setCartItems([])
}


  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, increaseQuantity, decreaseQuantity, deleteItem, checkout }}
    >
      {children}
    </CartContext.Provider>
  )
}



export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}