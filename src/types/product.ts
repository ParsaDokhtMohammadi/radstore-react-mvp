export interface Product {
  id: string
  slug: string
  name: string
  description: string
  category: string
  subcategory: string
  brand: string
  price: number
  salePrice: number | null
  images: string[]
  colors: { name: string; hex: string }[]
  sizes: string[]
  variants: { size: string; color: string; stock: number }[]
  rating: number
  reviewCount: number
  specs: Record<string, string>
  featured: boolean
  bestSeller: boolean
  newArrival: boolean
}
