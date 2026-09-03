import { useEffect, useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import type { Product } from '../types'

const API_URL = 'http://localhost:5000/api/products'

type ApiProduct = Product & {
  _id?: string
  stock?: number
}

type TabKey =
  | 'dashboard'
  | 'products'
  | 'requests'
  | 'inventory'
  | 'buyers'
  | 'shop'
  | 'location'
  | 'profile'

export default function SellerDashboardPage() {
  const { user, navigate, logout } = useApp()

  const [activeTab, setActiveTab] = useState<TabKey>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [products, setProducts] = useState<ApiProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleteLoading, setDeleteLoading] = useState('')

  // Search & Edit state for products
  const [productSearch, setProductSearch] = useState('')
  const [editingProduct, setEditingProduct] = useState<ApiProduct | null>(null)
  const [editForm, setEditForm] = useState({
    name: '',
    price: '',
    originalPrice: '',
    inStock: true,
    description: '',
  })

  // Fetch only products belonging to the logged-in seller
  const fetchMyProducts = async () => {
    if (!user) return

    try {
      setLoading(true)
      setError('')

      const response = await fetch(API_URL)
      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to load products.')
      }

      // Filter strictly by logged-in seller's mobile or ID or shopName
      const sellerMobile = user.mobile?.trim()
      const sellerId = user.id?.trim()
      const sellerShop = user.shopName?.trim().toLowerCase()
      const sellerName = user.name?.trim().toLowerCase()

      const sellerProducts = (data.products || [])
        .map((p: ApiProduct) => ({
          ...p,
          id: p.id || p._id || '',
          stock: p.inStock ? 8 : 0,
        }))
        .filter((p: ApiProduct) => {
          if (sellerMobile && p.artisanId === sellerMobile) return true
          if (sellerId && p.artisanId === sellerId) return true
          if (sellerShop && p.shopName && p.shopName.toLowerCase() === sellerShop) return true
          if (sellerName && p.artisanName && p.artisanName.toLowerCase() === sellerName) return true
          return false
        })

      setProducts(sellerProducts)
    } catch (err) {
      console.error('Seller products error:', err)
      setError(err instanceof Error ? err.message : 'Unable to load your products.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMyProducts()
  }, [user])

  // Delete product
  const handleDelete = async (productId: string) => {
    const confirmed = window.confirm('Are you sure you want to delete this product from your shop?')
    if (!confirmed) return

    setDeleteLoading(productId)
    setError('')

    try {
      const response = await fetch(`${API_URL}/${productId}`, {
        method: 'DELETE',
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to delete product.')
      }

      setProducts(prev => prev.filter(p => p.id !== productId))
    } catch (err) {
      console.error('Delete product error:', err)
      setError(err instanceof Error ? err.message : 'Unable to delete product.')
    } finally {
      setDeleteLoading('')
    }
  }

  // Open Edit Modal
  const openEditModal = (product: ApiProduct) => {
    setEditingProduct(product)
    setEditForm({
      name: product.name,
      price: String(product.price),
      originalPrice: String(product.originalPrice || product.price),
      inStock: product.inStock,
      description: product.description || '',
    })
  }

  // Save Edit
  const handleSaveEdit = async () => {
    if (!editingProduct) return
    const price = Number(editForm.price)
    const origPrice = Number(editForm.originalPrice)

    if (!price || price <= 0) {
      alert('Please enter a valid price.')
      return
    }

    try {
      const response = await fetch(`${API_URL}/${editingProduct.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: editForm.name.trim(),
          price: price,
          originalPrice: origPrice || price,
          inStock: editForm.inStock,
          description: editForm.description.trim(),
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to update product.')
      }

      setProducts(prev =>
        prev.map(p =>
          p.id === editingProduct.id
            ? {
                ...p,
                name: editForm.name.trim(),
                price: price,
                originalPrice: origPrice || price,
                inStock: editForm.inStock,
                description: editForm.description.trim(),
              }
            : p
        )
      )

      setEditingProduct(null)
    } catch (err) {
      console.error('Update error:', err)
      alert(err instanceof Error ? err.message : 'Failed to update product.')
    }
  }

  // Toggle stock quickly
  const handleToggleStock = async (product: ApiProduct) => {
    try {
      const newStatus = !product.inStock
      const response = await fetch(`${API_URL}/${product.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inStock: newStatus }),
      })

      if (response.ok) {
        setProducts(prev =>
          prev.map(p => (p.id === product.id ? { ...p, inStock: newStatus, stock: newStatus ? 8 : 0 } : p))
        )
      }
    } catch (err) {
      console.error('Toggle stock error:', err)
    }
  }

  // Derived real metrics
  const totalProducts = products.length
  const availableProducts = products.filter(p => p.inStock).length

  // Filtered products for search in products tab
  const displayProducts = useMemo(() => {
    if (!productSearch.trim()) return products
    const q = productSearch.toLowerCase()
    return products.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )
  }, [products, productSearch])

  // Google Maps search link for the seller's shop
  const shopLocationQuery = encodeURIComponent(
    `${user?.shopName || user?.name || ''}, ${user?.address || ''}, ${user?.city || 'Bengaluru'}, Karnataka ${user?.pincode || ''}`
  )
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${shopLocationQuery}`

  if (!user || user.role !== 'seller') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-pink-50/50">
        <div className="glass rounded-3xl p-8 max-w-md text-center">
          <div className="text-4xl mb-3">🔒</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Seller Access Only</h2>
          <p className="text-sm text-gray-600 mb-6">
            Please log in with a verified artisan seller account to access the Seller Business Dashboard.
          </p>
          <button onClick={() => navigate('login')} className="btn-primary w-full py-3">
            Go to Login
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF6FA] text-gray-800">

      {/* =========================================================
          LEFT SIDEBAR (Seller Navigation)
      ========================================================= */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-72 bg-white/95 backdrop-blur-md border-r border-pink-100 flex flex-col justify-between p-5 transition-transform duration-300 shadow-sm ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="flex items-center justify-between pb-5 border-b border-pink-100 mb-6">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/codemorphix-logo.jpg"
                alt="CraftConnect"
                className="w-9 h-9 rounded-full object-cover shadow-xs"
              />
              <div>
                <span
                  className="font-bold text-lg text-gray-800 block leading-none"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  CraftConnect
                </span>
                <span className="text-[10px] font-bold text-pink-600 uppercase tracking-widest">
                  Seller Studio
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            >
              ✕
            </button>
          </div>

          {/* Seller Shop Badge */}
          <div className="p-3 bg-pink-50/80 rounded-2xl border border-pink-200/60 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pink-500 text-white font-bold flex items-center justify-center text-base shadow-xs flex-shrink-0">
              {user.shopName ? user.shopName.charAt(0).toUpperCase() : user.name.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-xs text-gray-800 truncate">
                {user.shopName || `${user.name}'s Shop`}
              </p>
              <p className="text-[11px] text-gray-500 truncate flex items-center gap-1">
                <span>📍</span> {user.city}, {user.state}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            <button
              type="button"
              onClick={() => { setActiveTab('dashboard'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-pink-500 text-white shadow-xs'
                  : 'text-gray-600 hover:bg-pink-50 hover:text-pink-600'
              }`}
            >
              <span>🏠</span> <span>Dashboard</span>
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('products'); setSidebarOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'products'
                  ? 'bg-pink-500 text-white shadow-xs'
                  : 'text-gray-600 hover:bg-pink-50 hover:text-pink-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <span>📦</span> <span>Products</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${activeTab === 'products' ? 'bg-white/25 text-white' : 'bg-pink-100 text-pink-700'}`}>
                {totalProducts}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('add-product')}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-pink-600 hover:bg-pink-50 transition-all cursor-pointer"
            >
              <span>➕</span> <span>Add Products</span>
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('requests'); setSidebarOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'requests'
                  ? 'bg-pink-500 text-white shadow-xs'
                  : 'text-gray-600 hover:bg-pink-50 hover:text-pink-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <span>🛒</span> <span>Purchase Requests</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-bold">0</span>
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('inventory'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'inventory'
                  ? 'bg-pink-500 text-white shadow-xs'
                  : 'text-gray-600 hover:bg-pink-50 hover:text-pink-600'
              }`}
            >
              <span>📊</span> <span>Inventory / Stock</span>
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('buyers'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'buyers'
                  ? 'bg-pink-500 text-white shadow-xs'
                  : 'text-gray-600 hover:bg-pink-50 hover:text-pink-600'
              }`}
            >
              <span>👥</span> <span>Buyers</span>
            </button>

            <div className="pt-3 pb-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-3">
                Storefront
              </span>
            </div>

            <button
              type="button"
              onClick={() => { setActiveTab('shop'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'shop'
                  ? 'bg-pink-500 text-white shadow-xs'
                  : 'text-gray-600 hover:bg-pink-50 hover:text-pink-600'
              }`}
            >
              <span>🏪</span> <span>My Shop</span>
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('location'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'location'
                  ? 'bg-pink-500 text-white shadow-xs'
                  : 'text-gray-600 hover:bg-pink-50 hover:text-pink-600'
              }`}
            >
              <span>📍</span> <span>Shop Location</span>
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('profile'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'profile'
                  ? 'bg-pink-500 text-white shadow-xs'
                  : 'text-gray-600 hover:bg-pink-50 hover:text-pink-600'
              }`}
            >
              <span>👤</span> <span>Profile</span>
            </button>
          </nav>
        </div>

        {/* Logout */}
        <div className="pt-4 border-t border-pink-100">
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <span>🚪</span> <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* =========================================================
          MAIN CONTENT AREA
      ========================================================= */}
      <main className="flex-1 flex flex-col min-w-0">

        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-pink-100 px-5 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-pink-200 text-gray-700 hover:bg-pink-50"
            >
              ☰
            </button>

            <div>
              <h1
                className="text-lg sm:text-xl font-bold text-gray-800"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {activeTab === 'dashboard' && 'Artisan Business Overview'}
                {activeTab === 'products' && 'Product Inventory Management'}
                {activeTab === 'requests' && 'Customer Purchase Requests'}
                {activeTab === 'inventory' && 'Stock & Availability'}
                {activeTab === 'buyers' && 'Client & Buyer Network'}
                {activeTab === 'shop' && 'Artisan Shop Settings'}
                {activeTab === 'location' && 'Physical Store Location & Map'}
                {activeTab === 'profile' && 'Artisan Seller Profile'}
              </h1>
              <p className="text-xs text-gray-500">
                {user.shopName || user.name} · {user.city}, {user.state}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('products')}
              className="btn-secondary text-xs px-3.5 py-2 hidden sm:flex items-center gap-1.5"
            >
              <span>🛍️</span> <span>Marketplace View</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('add-product')}
              className="btn-primary text-xs px-4 py-2 font-bold flex items-center gap-1.5 shadow-sm"
            >
              <span>+ Add Product</span>
            </button>
          </div>
        </header>

        {/* Dynamic Tab View Container */}
        <div className="p-5 sm:p-8 max-w-7xl w-full mx-auto space-y-8 flex-1">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-2xl flex items-center justify-between">
              <span>⚠️ {error}</span>
              <button onClick={() => setError('')} className="text-red-500 font-bold hover:underline">Dismiss</button>
            </div>
          )}

          {/* =========================================================
              TAB 1: MAIN DASHBOARD OVERVIEW
          ========================================================= */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Welcome Banner */}
              <div
                className="rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
                style={{
                  background: 'linear-gradient(135deg, #C05A90 0%, #EFA4C4 50%, #DCCEF8 100%)',
                }}
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                    🏪 Verified Karnataka Artisan Business
                  </span>
                  <h2
                    className="text-2xl sm:text-3xl font-bold mt-2 mb-1"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    Welcome, {user.name}! 👋
                  </h2>
                  <p className="text-white/90 text-sm font-medium">
                    {user.shopName ? `${user.shopName} · ` : ''}📍 {user.city}, {user.state}
                  </p>
                  <p className="text-white/80 text-xs mt-2 max-w-xl">
                    Manage your handcrafted listings, track inventory levels, and connect with customers looking for authentic Karnataka craft heritage.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => navigate('add-product')}
                    className="bg-white text-gray-800 font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs hover:bg-pink-50 transition-colors"
                  >
                    + Add New Creation
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('shop')}
                    className="bg-white/20 backdrop-blur-md text-white font-bold text-xs px-4 py-2.5 rounded-xl border border-white/30 hover:bg-white/30 transition-colors"
                  >
                    View Shop Profile
                  </button>
                </div>
              </div>

              {/* REAL STATISTIC CARDS (Each in its own separate card) */}
              <div>
                <h3
                  className="text-lg font-bold text-gray-800 mb-4"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Shop Performance & Summary
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  {/* Total Products */}
                  <div className="glass rounded-2xl p-5 border border-pink-100/70 shadow-xs flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-500">Total Products</span>
                      <span className="text-lg">📦</span>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {totalProducts}
                      </p>
                      <p className="text-[11px] text-pink-600 mt-1 font-medium">Catalog items</p>
                    </div>
                  </div>

                  {/* Available In Stock */}
                  <div className="glass rounded-2xl p-5 border border-pink-100/70 shadow-xs flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-500">Products Available</span>
                      <span className="text-lg">✅</span>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-green-600" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {availableProducts}
                      </p>
                      <p className="text-[11px] text-gray-500 mt-1 font-medium">In stock for buyers</p>
                    </div>
                  </div>

                  {/* Purchase Requests */}
                  <div className="glass rounded-2xl p-5 border border-pink-100/70 shadow-xs flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-500">Purchase Requests</span>
                      <span className="text-lg">🛒</span>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                        0
                      </p>
                      <p className="text-[11px] text-gray-400 mt-1">Active requests</p>
                    </div>
                  </div>

                  {/* Buyers Interested */}
                  <div className="glass rounded-2xl p-5 border border-pink-100/70 shadow-xs flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-500">Buyers Interested</span>
                      <span className="text-lg">👥</span>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                        0
                      </p>
                      <p className="text-[11px] text-gray-400 mt-1">Unique shoppers</p>
                    </div>
                  </div>

                  {/* Orders */}
                  <div className="glass rounded-2xl p-5 border border-pink-100/70 shadow-xs flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-500">Orders Completed</span>
                      <span className="text-lg">🛍️</span>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                        0
                      </p>
                      <p className="text-[11px] text-gray-400 mt-1">Total fulfilled</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* MY PRODUCTS SUMMARY SECTION */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3
                    className="text-xl font-bold text-gray-800"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    My Handcrafted Products ({products.length})
                  </h3>

                  <button
                    type="button"
                    onClick={() => navigate('add-product')}
                    className="btn-primary text-xs px-4 py-2 font-bold shadow-xs"
                  >
                    + Add Product
                  </button>
                </div>

                {loading ? (
                  <div className="p-12 text-center text-gray-400 glass rounded-3xl">
                    Loading your workshop creations…
                  </div>
                ) : products.length > 0 ? (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {products.slice(0, 6).map(product => (
                      <div
                        key={product.id}
                        className="glass rounded-3xl p-4 border border-pink-100 shadow-xs flex flex-col justify-between bg-white hover-lift"
                      >
                        <div>
                          <div className="relative w-full h-44 rounded-2xl overflow-hidden mb-3 bg-pink-50">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src =
                                  'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600'
                              }}
                            />
                            <span className="absolute top-2.5 right-2.5 text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-gray-800 shadow-xs">
                              ₹{product.price.toLocaleString()}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[11px] font-semibold text-pink-600 bg-pink-50 px-2 py-0.5 rounded-lg">
                              {product.category}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>
                              {product.inStock ? '● Available' : '○ Out of Stock'}
                            </span>
                          </div>

                          <h4 className="font-bold text-gray-800 text-sm leading-tight mb-1">
                            {product.name}
                          </h4>

                          <p className="text-xs text-gray-500 line-clamp-2 mb-3">
                            {product.description || 'Authentic handmade Karnataka creation.'}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
                          <button
                            type="button"
                            onClick={() => openEditModal(product)}
                            className="text-xs font-bold text-gray-700 hover:text-pink-600 bg-gray-100 hover:bg-pink-50 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                          >
                            ✏️ Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(product.id)}
                            disabled={deleteLoading === product.id}
                            className="text-xs font-bold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                          >
                            {deleteLoading === product.id ? 'Deleting…' : '🗑 Delete'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="glass rounded-3xl p-12 text-center max-w-lg mx-auto">
                    <div className="text-5xl mb-3">📦</div>
                    <h4 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                      No products listed yet
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 mb-5">
                      Start building your online artisan showcase by adding your first handmade item.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('add-product')}
                      className="btn-primary px-6 py-2.5 text-xs font-bold shadow-sm"
                    >
                      + Add Your First Product
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* =========================================================
              TAB 2: ALL PRODUCTS MANAGEMENT
          ========================================================= */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                    My Workshop Products ({products.length})
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    View, edit pricing, update stock status, and manage all your creations.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search products…"
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      className="input-field text-xs py-2 pl-8 pr-4 w-48 sm:w-60"
                    />
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs">🔍</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('add-product')}
                    className="btn-primary text-xs px-4 py-2 font-bold whitespace-nowrap shadow-sm"
                  >
                    + Add Product
                  </button>
                </div>
              </div>

              {displayProducts.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayProducts.map(product => (
                    <div
                      key={product.id}
                      className="glass rounded-3xl p-5 border border-pink-100 shadow-sm flex flex-col justify-between bg-white"
                    >
                      <div>
                        <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-3.5 bg-pink-50">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600'
                            }}
                          />
                          <span className="absolute top-2.5 right-2.5 text-xs font-extrabold px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-gray-800 shadow-xs">
                            ₹{product.price.toLocaleString()}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-semibold text-pink-600 bg-pink-50 px-2.5 py-0.5 rounded-lg">
                            {product.category}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleStock(product)}
                            className={`text-[10px] font-bold px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                              product.inStock ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'
                            }`}
                          >
                            {product.inStock ? '● In Stock' : '○ Out of Stock'}
                          </button>
                        </div>

                        <h3 className="font-bold text-gray-800 text-base leading-tight mb-1">
                          {product.name}
                        </h3>

                        <p className="text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed">
                          {product.description || 'Authentic handmade Karnataka creation.'}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-3.5 border-t border-gray-100">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          className="flex-1 text-xs font-bold text-gray-700 hover:text-pink-600 bg-gray-100 hover:bg-pink-50 py-2 rounded-xl text-center transition-colors cursor-pointer"
                        >
                          ✏️ Edit Details
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(product.id)}
                          disabled={deleteLoading === product.id}
                          className="text-xs font-bold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                        >
                          {deleteLoading === product.id ? 'Deleting…' : '🗑'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="glass rounded-3xl p-16 text-center max-w-md mx-auto">
                  <div className="text-5xl mb-3">🔎</div>
                  <h4 className="text-xl font-bold text-gray-800">No products match your search</h4>
                  <p className="text-xs text-gray-500 mt-1 mb-4">Try clearing your search query or add a new creation.</p>
                  <button onClick={() => setProductSearch('')} className="btn-secondary text-xs px-4 py-2">
                    Clear Search
                  </button>
                </div>
              )}
            </div>
          )}

          {/* =========================================================
              TAB 3: PURCHASE REQUESTS
          ========================================================= */}
          {activeTab === 'requests' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Purchase Requests
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Direct customer inquiries and custom purchase requests for your handmade products.
                </p>
              </div>

              <div className="glass rounded-3xl p-12 text-center max-w-md mx-auto border border-pink-100">
                <div className="text-5xl mb-3">🛒</div>
                <h4 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                  No purchase requests yet
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  When customers request custom bulk orders or purchase inquiries from your shop, they will appear here.
                </p>
              </div>
            </div>
          )}

          {/* =========================================================
              TAB 4: INVENTORY & STOCK AVAILABILITY
          ========================================================= */}
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Product Availability & Inventory
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Track stock units, toggle product availability, and manage out-of-stock items.
                </p>
              </div>

              <div className="glass rounded-3xl p-6 overflow-hidden shadow-xs border border-pink-100 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-pink-100 text-gray-500 uppercase tracking-wider text-[10px]">
                        <th className="pb-3 pl-2">Product Name</th>
                        <th className="pb-3">Category</th>
                        <th className="pb-3">Price</th>
                        <th className="pb-3">Stock Units</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3 text-right pr-2">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {products.length > 0 ? (
                        products.map(p => (
                          <tr key={p.id} className="hover:bg-pink-50/40">
                            <td className="py-3.5 pl-2 font-bold text-gray-800 flex items-center gap-2.5">
                              <img src={p.image} alt={p.name} className="w-8 h-8 rounded-lg object-cover" />
                              <span className="truncate max-w-xs">{p.name}</span>
                            </td>
                            <td className="py-3.5 text-gray-600">{p.category}</td>
                            <td className="py-3.5 font-semibold text-gray-800">₹{p.price.toLocaleString()}</td>
                            <td className="py-3.5 font-bold">{p.stock || (p.inStock ? 8 : 0)}</td>
                            <td className="py-3.5">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                p.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                              }`}>
                                {p.inStock ? 'Available' : 'Out of Stock'}
                              </span>
                            </td>
                            <td className="py-3.5 text-right pr-2">
                              <button
                                type="button"
                                onClick={() => handleToggleStock(p)}
                                className="text-xs font-bold text-pink-600 hover:underline cursor-pointer"
                              >
                                Toggle Stock
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-gray-400">
                            No products in inventory yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================
              TAB 5: BUYERS NETWORK
          ========================================================= */}
          {activeTab === 'buyers' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Artisan Buyers & Customers
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Customers who have purchased or contacted your workshop.
                </p>
              </div>

              <div className="glass rounded-3xl p-12 text-center max-w-md mx-auto border border-pink-100">
                <div className="text-5xl mb-3">👥</div>
                <h4 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                  No buyers yet
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  Customer purchase records and client contact details will be logged here as orders are placed.
                </p>
              </div>
            </div>
          )}

          {/* =========================================================
              TAB 6: MY SHOP DETAILS
          ========================================================= */}
          {activeTab === 'shop' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                  My Artisan Shop Profile
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Official shop details displayed across the marketplace and Artisan Locations directory.
                </p>
              </div>

              <div className="glass rounded-3xl p-7 border border-pink-200 bg-white/95 shadow-sm space-y-6">
                <div className="flex items-center gap-4 pb-5 border-b border-pink-100">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-400 to-purple-400 text-white font-bold flex items-center justify-center text-2xl shadow-sm">
                    {user.shopName ? user.shopName.charAt(0).toUpperCase() : user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {user.shopName || `${user.name}'s Handmade Studio`}
                    </h3>
                    <p className="text-xs text-gray-500">
                      Owner: <strong>{user.name}</strong> · Phone: <strong>+91 {user.mobile}</strong>
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-2xl bg-pink-50/60 border border-pink-100">
                    <span className="text-gray-500 block mb-1">📍 Physical Shop Address</span>
                    <p className="font-semibold text-gray-800">{user.address || 'Address registered with CraftConnect'}</p>
                    <p className="text-gray-600 mt-0.5">{user.city}, {user.district || user.city} (PIN: {user.pincode || '560001'})</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-pink-50/60 border border-pink-100">
                    <span className="text-gray-500 block mb-1">🏪 Craft Traditions & Specialization</span>
                    <p className="font-semibold text-gray-800">{user.shopDescription || 'Handcrafted Karnataka Heritage Art'}</p>
                    <p className="text-green-700 font-bold mt-1">✓ Verified Artisan Partner</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-3 border-t border-pink-100">
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-xs px-4 py-2.5 flex items-center gap-1.5"
                  >
                    <span>🗺️</span> <span>Open in Google Maps</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className="btn-primary text-xs px-5 py-2.5 font-bold shadow-xs"
                  >
                    Edit Shop Details
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================
              TAB 7: SHOP LOCATION & MAP
          ========================================================= */}
          {activeTab === 'location' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Artisan Shop Location & Map
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Customers can discover your physical workshop in the Artisan Locations directory and open directions.
                </p>
              </div>

              <div className="glass rounded-3xl p-6 border border-pink-200 bg-white/95 shadow-sm space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-lg text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {user.shopName || user.name}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1 flex items-center gap-1.5">
                      <span>📍</span> <span>{user.address || `${user.city}, Karnataka`}</span>
                    </p>
                    <p className="text-xs text-pink-600 font-bold mt-1">
                      📞 +91 {user.mobile}
                    </p>
                  </div>

                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-xs px-4 py-2 flex items-center gap-1 font-bold shadow-sm whitespace-nowrap"
                  >
                    <span>🗺️ Open in Google Maps</span>
                  </a>
                </div>

                <div className="p-4 bg-pink-50/80 rounded-2xl border border-pink-200/80 text-xs text-gray-700 leading-relaxed">
                  💡 <strong>Marketplace Integration:</strong> Your shop and its location are mapped to the <strong>Artisan Locations</strong> directory. Shoppers browsing physical Karnataka craft clusters can view your workshop details and click <em>"View Products"</em> to browse only your items.
                </div>
              </div>
            </div>
          )}

          {/* =========================================================
              TAB 8: PROFILE
          ========================================================= */}
          {activeTab === 'profile' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Artisan Profile & Account
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Manage your personal seller credentials and craft details.
                </p>
              </div>

              <div className="glass rounded-3xl p-7 border border-pink-200 bg-white/95 shadow-sm space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Full Name</label>
                    <input className="input-field text-xs bg-gray-50" value={user.name} disabled />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Mobile Number</label>
                    <input className="input-field text-xs bg-gray-50" value={`+91 ${user.mobile}`} disabled />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Shop / Business Name</label>
                  <input className="input-field text-xs bg-gray-50" value={user.shopName || ''} disabled />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Shop Address</label>
                  <input className="input-field text-xs bg-gray-50" value={user.address || ''} disabled />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">City</label>
                    <input className="input-field text-xs bg-gray-50" value={user.city} disabled />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">State</label>
                    <input className="input-field text-xs bg-gray-50" value={user.state} disabled />
                  </div>
                </div>

                <div className="pt-3 border-t border-pink-100 flex items-center justify-between">
                  <span className="text-xs text-gray-400">Account Type: <strong className="text-pink-600 uppercase">Artisan Seller</strong></span>
                  <button type="button" onClick={logout} className="text-xs text-red-600 font-bold hover:underline">
                    Logout
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* =========================================================
          EDIT PRODUCT MODAL
      ========================================================= */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-pink-100 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-pink-100">
              <h3 className="font-bold text-lg text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
                Edit Product
              </h3>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="text-gray-400 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Product Name</label>
              <input
                className="input-field text-xs"
                value={editForm.name}
                onChange={e => setEditForm(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Selling Price (₹)</label>
                <input
                  type="number"
                  className="input-field text-xs"
                  value={editForm.price}
                  onChange={e => setEditForm(prev => ({ ...prev, price: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Original Price (₹)</label>
                <input
                  type="number"
                  className="input-field text-xs"
                  value={editForm.originalPrice}
                  onChange={e => setEditForm(prev => ({ ...prev, originalPrice: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Availability</label>
              <select
                className="input-field select text-xs"
                value={editForm.inStock ? 'yes' : 'no'}
                onChange={e => setEditForm(prev => ({ ...prev, inStock: e.target.value === 'yes' }))}
              >
                <option value="yes">In Stock (Available)</option>
                <option value="no">Out of Stock</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
              <textarea
                className="input-field text-xs min-h-24"
                value={editForm.description}
                onChange={e => setEditForm(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="btn-secondary text-xs px-4 py-2"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                className="btn-primary text-xs px-5 py-2 font-bold"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}