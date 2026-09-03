import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react'

import type {
  Page,
  User,
  Product,
  CartItem,
  UserRole,
} from '../types'

interface AppContextType {
  page: Page
  navigate: (p: Page) => void

  isLoggedIn: boolean
  user: User | null
  userRole: UserRole | null

  isCustomer: boolean
  isSeller: boolean
  isAdmin: boolean

  login: (u: User) => void
  logout: () => void

  cart: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (id: string) => void
  updateQty: (id: string, qty: number) => void
  cartCount: number

  wishlist: Product[]
  toggleWishlist: (product: Product) => void
  isWishlisted: (id: string) => boolean

  selectedCategory: string | null
  setSelectedCategory: (c: string | null) => void

  selectedBusiness: string | null
  setSelectedBusiness: (b: string | null) => void

  selectedProduct: Product | null
  setSelectedProduct: (p: Product | null) => void

  orderPlaced: boolean
  setOrderPlaced: (v: boolean) => void

  orderId: string

  contactRequested: boolean
  goToContact: () => void
  clearContactRequest: () => void
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({
  children,
}: {
  children: ReactNode
}) {
  const [page, setPage] = useState<Page>('landing')

  const [isLoggedIn, setIsLoggedIn] =
    useState<boolean>(false)

  const [user, setUser] =
    useState<User | null>(null)

  const [cart, setCart] =
    useState<CartItem[]>([])

  const [wishlist, setWishlist] =
    useState<Product[]>([])

  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(null)

  const [selectedBusiness, setSelectedBusiness] =
    useState<string | null>(null)

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null)

  const [orderPlaced, setOrderPlaced] =
    useState<boolean>(false)

  const [contactRequested, setContactRequested] =
    useState<boolean>(false)

  const [orderId] = useState<string>(
    'CC' +
      Math.random()
        .toString(36)
        .substring(2, 8)
        .toUpperCase()
  )

  const navigate = (p: Page) => {
    setPage(p)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const goToContact = () => {
    setContactRequested(true)
    setPage('about')
  }

  const clearContactRequest = () => {
    setContactRequested(false)
  }

  const login = (u: User) => {
    setUser(u)
    setIsLoggedIn(true)

    setSelectedCategory(null)
    setSelectedProduct(null)
    setContactRequested(false)

    if (u.role === 'seller') {
      navigate('seller-dashboard')
      return
    }

    if (u.role === 'admin') {
      navigate('admin-dashboard' as Page)
      return
    }

    navigate('dashboard')
  }

  const logout = () => {
    setUser(null)
    setIsLoggedIn(false)

    setCart([])
    setWishlist([])

    setSelectedCategory(null)
    setSelectedProduct(null)
    setOrderPlaced(false)
    setContactRequested(false)

    navigate('landing')
  }

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id
      )

      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      }

      return [
        ...prev,
        {
          product,
          quantity: 1,
        },
      ]
    })
  }

  const removeFromCart = (id: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => item.product.id !== id
      )
    )
  }

  const updateQty = (
    id: string,
    qty: number
  ) => {
    if (qty <= 0) {
      removeFromCart(id)
      return
    }

    setCart((prev) =>
      prev.map((item) =>
        item.product.id === id
          ? {
              ...item,
              quantity: qty,
            }
          : item
      )
    )
  }

  const toggleWishlist = (
    product: Product
  ) => {
    setWishlist((prev) => {
      const exists = prev.some(
        (item) => item.id === product.id
      )

      if (exists) {
        return prev.filter(
          (item) => item.id !== product.id
        )
      }

      return [...prev, product]
    })
  }

  const isWishlisted = (id: string) => {
    return wishlist.some(
      (product) => product.id === id
    )
  }

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  const userRole = user?.role ?? null

  const isCustomer =
    userRole === 'customer'

  const isSeller =
    userRole === 'seller'

  const isAdmin =
    userRole === 'admin'

  return (
    <AppContext.Provider
      value={{
        page,
        navigate,

        isLoggedIn,

        user,
        userRole,

        isCustomer,
        isSeller,
        isAdmin,

        login,
        logout,

        cart,
        addToCart,
        removeFromCart,
        updateQty,
        cartCount,

        wishlist,
        toggleWishlist,
        isWishlisted,

        selectedCategory,
        setSelectedCategory,

        selectedBusiness,
        setSelectedBusiness,

        selectedProduct,
        setSelectedProduct,

        orderPlaced,
        setOrderPlaced,

        orderId,

        contactRequested,
        goToContact,
        clearContactRequest,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)

  if (!ctx) {
    throw new Error(
      'useApp must be used within AppProvider'
    )
  }

  return ctx
}