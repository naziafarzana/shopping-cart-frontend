import { Button } from '#/components/ui/button'
import { createFileRoute } from '@tanstack/react-router'
import React, { useState, useEffect } from 'react'
import { useCart } from '#/context/CartContext'
import type { Product } from '#/types/products'
import { API_URL } from "#/lib/api";


// interface DataModel {
//   id: number
//   [key: string]: any
// }


export const Route = createFileRoute('/cart')({ component: Cart })



function Cart() {
  const { cartItems, increaseQuantity, decreaseQuantity, deleteItem, checkout } = useCart()
  // const [products, setProducts] = useState<DataModel[]>([])
  const [products, setProducts] = useState<Product[]>([])

  const [toast, setToast] = useState<string | null>(null)



  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const cartResponse = await fetch('https://fakestoreapi.com/carts/1')
  //       const cartJson = await cartResponse.json()
  //       setCartItems(cartJson.products || [])

  //       const productResponse = await fetch('https://fakestoreapi.com/products')
  //       const productJson = await productResponse.json()
  //       setProducts(productJson.data || productJson)
  //     } catch (error) {
  //       console.error('Error fetching cart:', error)
  //     }
  //   }
  //   fetchData()
  // }, [])



  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // const response = await fetch('https://fakestoreapi.com/products')

//         const response = await fetch(
//   'http://localhost:5000/products'
// )

        const response = await fetch(`${API_URL}/products`)
        const json = await response.json()
        
        // setProducts(json.data || json)
        setProducts(json)
      } catch (error) {
        console.error('Error fetching products:', error)
      }
    }
    fetchProducts()
  }, [])





  // type CartItemWithDetails = DataModel & { product?: DataModel }

  // type CartItemWithDetails = (typeof cartItems)[number] & { product?: DataModel }
  type CartItemWithDetails = (typeof cartItems)[number] & { product?: Product }




  const cartWithDetails: CartItemWithDetails[] = cartItems.map((item) => {
    const product = products.find((p) => p.id === item.productId)
    return { ...item, product }
  })

  const total = cartWithDetails.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  )

  // const handleIncrease = (productId: number) => {
  //   setCartItems((prev) =>
  //     prev.map((item) =>
  //       item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
  //     )
  //   )
  // }

  // const handleDecrease = (productId: number) => {
  //   setCartItems((prev) =>
  //     prev.map((item) =>
  //       item.productId === productId
  //         ? { ...item, quantity: Math.max(1, item.quantity - 1) }
  //         : item
  //     )
  //   )
  // }

  // const handleDelete = (productId: number) => {
  //   setCartItems((prev) => prev.filter((item) => item.productId !== productId))
  // }

  // const handleCheckout = () => {
  //   setCartItems([])
  //   setToast('Order placed! 🎉')
  //   setTimeout(() => setToast(null), 2500)
  // }


const handleCheckout = () => {
    checkout()
    setToast('Order placed! 🎉')
    setTimeout(() => setToast(null), 2500)
  }




  return (
    <div className="max-w-3xl mx-auto px-6 py-10 relative">
      {toast && (
        <div className="fixed top-6 right-6 bg-black text-white text-sm px-4 py-3 rounded-lg shadow-lg z-50">
          {toast}
        </div>
      )}
      <h1 className="text-3xl font-semibold tracking-tight mb-8">Your Cart</h1>

      {cartWithDetails.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cartWithDetails.map((item) =>
            item.product ? (
              <div key={item.productId} className="flex items-center justify-between border-b border-gray-200 pb-4">
                <div className="flex items-center gap-4">
                  <img src={item.product.image || '/placeholder.jpg'} alt={item.product.title} className="w-16 h-16 object-contain" />
                  <div>
                    <p className="text-sm font-medium line-clamp-1">{item.product.title}</p>
                    <p className="text-xs text-gray-500">Category: {item.product.category}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Button label="−" aria-label="Decrease quantity" variant="icon" onClick={() => decreaseQuantity(item.productId)} />
                      <span className="text-sm w-6 text-center">{item.quantity}</span>
                      <Button label="+" aria-label="Increase quantity" variant="icon" onClick={() => increaseQuantity(item.productId)} />
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-medium block mb-2">${(item.product.price * item.quantity).toFixed(2)}</span>
                  <Button label="Delete" aria-label="Delete" variant="danger" onClick={() => deleteItem(item.productId)} />
                </div>
              </div>
            ) : null
          )}
          <div className="flex items-center justify-between pt-6">
            <span className="text-lg font-semibold">Total: ${total.toFixed(2)}</span>
            <Button label="Checkout" aria-label="Checkout" onClick={handleCheckout} />
          </div>
        </div>
      )}
    </div>
  )
}