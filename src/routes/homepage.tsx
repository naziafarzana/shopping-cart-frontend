import { Button } from "#/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useEffect, useState } from "react";
import { useCart } from "#/context/CartContext";
import type { Product } from '#/types/products'
import { API_URL } from "#/lib/api";




// interface DataModel {
//   id: number
//   title: string
//   price: number
//   image: string
//   category: string
//   rating: { rate: number; count: number }
//   [key: string]: any
// }




export const Route = createFileRoute("/homepage")({
  component: Homepage,
});



function Homepage() {
  
  // const [products, setProducts] = useState<DataModel[]>([])
  const [products, setProducts] = useState<Product[]>([])

  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const [quantities, setQuantities] = useState<Record<number, number>>({})

  const [toast, setToast] = useState<string | null>(null)

const { addToCart } = useCart()





  useEffect(() => {
    const fetchData = async () => {
      try {
        // const response = await fetch("https://fakestoreapi.com/products");

        // const response = await fetch(
  // "http://localhost:5000/products"
// );
const response = await fetch(`${API_URL}/products`);

        const json = await response.json();
        setProducts(json.data || json);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchData();
  }, []);





  const shortCategory = (category: string) => category.split(/['\s]/)[0]

  
  // const categories = Array.from(new Set(products.map((p) => p.category)))


  const categories = Array.from(
  new Set(
    products
      .map((p) => p.category)
      .filter((cat): cat is string => cat !== null)
  )
)


  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory)



  const handleQuantityChange = (id: number, value: number) => {
    setQuantities((prev) => ({ ...prev, [id]: value }))
  }



  // const handleAddToCart = (item: DataModel) => {
  const handleAddToCart = async (item: Product) => {
    const qty = quantities[item.id] || 1
    try {
    await addToCart(item.id, qty)


      setToast(`Added ${qty} × ${item.title.slice(0, 20)}... to cart`)
    } catch (error) {
      setToast('Failed to add to cart')
    }
    
    setTimeout(() => setToast(null), 2500)
  }








  return (
    <div className="max-w-6xl mx-auto px-6 py-10 bg-gray-50 min-h-screen relative">
      {toast && (
        <div className="fixed top-6 right-6 bg-black text-white text-sm px-4 py-3 rounded-lg shadow-lg z-50">
          {toast}
        </div>
      )}


  <Link
  to="/cart"
  className="ml-4 text-sm font-medium text-black underline underline-offset-2"
>
  View Cart
</Link>


      <div className="flex items-center gap-6 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Shopping-Maniac</h1>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="ml-auto border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {shortCategory(cat)}
            </option>
          ))}
        </select>
      </div>



      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((item) => {
          const fakeOriginalPrice = item.price * 1.2
          return (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden relative">


              <span className="absolute top-4 right-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full z-10">
                {shortCategory(item.category || 'Uncategorized')}
              </span>


              <div className="h-56 flex items-center justify-center bg-white p-6">
                <img src={item.image || '/placeholder.jpg'} alt={item.title} className="h-full object-contain" />
              </div>


              <div className="p-5 bg-gray-50">
                <p className="text-sm font-semibold text-gray-900 line-clamp-1 mb-2">{item.title}</p>


                <div className="flex items-center justify-between mb-3">


                  <div className="flex items-baseline gap-2">


                    <span className="text-xs text-gray-400 line-through">${fakeOriginalPrice.toFixed(0)}</span>


                    <span className="text-lg font-bold">${item.price.toFixed(0)}</span>
                  </div>


                  <span className="flex items-center gap-1 bg-white border border-gray-200 text-xs font-medium px-2 py-1 rounded-full">
                    ⭐ {item.rate ?? '—'}
                  </span>
                </div>


                <div className="flex items-center gap-2">


                  <input
                    type="number"
                    min={1}
                    value={quantities[item.id] || 1}
                    onChange={(e) => handleQuantityChange(item.id, Math.max(1, Number(e.target.value)))}
                    className="w-16 border border-gray-300 rounded-lg px-2 py-3 text-sm text-center"
                  />


                  <div className="flex-1">
                    <Button label="Add to Cart" aria-label="Add to Cart" variant="cart" fullWidth onClick={() => handleAddToCart(item)} />
                  </div>



                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}