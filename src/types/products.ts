// export interface Product {
//   id: number
//   title: string
//   price: number
//   image: string
//   category: string
//   rating: { rate: number; count: number }
// }



export interface Product {
  id: number
  title: string
  price: number
  image: string | null
  category: string | null
  rate: number | null
  count: number | null
}