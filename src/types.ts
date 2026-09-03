export type Page =
  | 'landing'
  | 'login'
  | 'create-account'
  | 'dashboard'
  | 'seller-dashboard'
  | 'add-product'
  | 'categories'
  | 'products'
  | 'product-detail'
  | 'wishlist'
  | 'cart'
  | 'checkout'
  | 'profile'
  | 'about'
  | 'contact'
  | 'special-offers'
  | 'artisan-locations'

export type UserRole = 'customer' | 'seller' | 'admin'

export interface User {
  id?: string
  name: string
  mobile: string
  email: string
  city: string
  state: string
  district?: string
  address?: string
  pincode?: string
  shopName?: string
  shopDescription?: string
  avatar: string
  role: UserRole
}

export interface Artisan {
  id: string
  name: string
  avatar: string
  location: string
  distance: string
  specialty: string
  rating: number
  products: number
  story: string
  verified: boolean
  speciallyAbled: boolean
}

export interface ArtisanItem {
  id: string
  shopName: string
  ownerName: string
  city: string
  district: string
  category: string
  productName: string
  price: number
  originalPrice?: number
  image: string
  description: string
  handmade: boolean
  verified: boolean
  phone: string
  address: string
}

export interface Product {
  id: string
  name: string
  category: string
  artisanId: string
  artisanName: string
  artisanAvatar: string
  artisanLocation: string
  distance: string
  price: number
  originalPrice: number
  discount: number
  rating: number
  reviews: number
  image: string
  images: string[]
  description: string
  materials: string[]
  verified: boolean
  bestSelling: boolean
  handmadeCertified: boolean
  inStock: boolean
  tags: string[]
  // Karnataka Master Database Extended Fields
  productName?: string
  businessName?: string
  shopName?: string
  ownerName?: string
  city?: string
  district?: string
  state?: string
  address?: string
  phone?: string
  handmade?: boolean
  artisanMade?: boolean
  craftTradition?: string
  source?: string
  sourceVerified?: boolean
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Review {
  id: string
  user: string
  avatar: string
  rating: number
  comment: string
  date: string
}