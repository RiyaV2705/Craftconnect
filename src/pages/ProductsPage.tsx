import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'
import { products, categories } from '../data/mockData'
import ProductCard from '../components/ProductCard'

const categoryNames = categories.map(category => category.name)

export default function ProductsPage() {
  const {
    navigate,
    selectedCategory,
    setSelectedCategory,
    selectedBusiness,
    setSelectedBusiness,
  } = useApp()

  const [search, setSearch] = useState('')
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(5000)
  const [minRating, setMinRating] = useState(0)
  const [certifiedOnly, setCertifiedOnly] = useState(false)
  const [sortBy, setSortBy] = useState('featured')

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase()

    const result = products.filter(product => {
      const businessMatches =
        !selectedBusiness ||
        (product.shopName && product.shopName.toLowerCase() === selectedBusiness.toLowerCase()) ||
        (product.businessName && product.businessName.toLowerCase() === selectedBusiness.toLowerCase()) ||
        (product.artisanName && product.artisanName.toLowerCase() === selectedBusiness.toLowerCase()) ||
        (product.source && product.source.toLowerCase() === selectedBusiness.toLowerCase())

      const categoryMatches =
        !selectedCategory ||
        product.category.toLowerCase() === selectedCategory.toLowerCase()

      const searchMatches =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.artisanName.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query))

      const priceMatches =
        product.price >= minPrice && product.price <= maxPrice

      const ratingMatches = product.rating >= minRating

      const certificationMatches =
        !certifiedOnly || product.handmadeCertified

      return (
        businessMatches &&
        categoryMatches &&
        searchMatches &&
        priceMatches &&
        ratingMatches &&
        certificationMatches
      )
    })

    result.sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'price-high') return b.price - a.price
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'newest') return b.id.localeCompare(a.id)
      return Number(b.bestSelling) - Number(a.bestSelling)
    })

    return result
  }, [
    search,
    minPrice,
    maxPrice,
    minRating,
    certifiedOnly,
    sortBy,
    selectedCategory,
    selectedBusiness,
  ])

  const selectedCount = selectedCategory
    ? categories.find(
        category =>
          category.name.toLowerCase() ===
          selectedCategory.toLowerCase()
      )?.count ?? filteredProducts.length
    : products.length

  const clearFilters = () => {
    setSearch('')
    setMinPrice(0)
    setMaxPrice(5000)
    setMinRating(0)
    setCertifiedOnly(false)
    setSortBy('featured')
    setSelectedBusiness(null)
  }

  const chooseCategory = (category: string | null) => {
    setSelectedCategory(category)
  }

  const pageTitle = selectedBusiness
    ? `${selectedBusiness} – Products`
    : selectedCategory || 'All Products'

  return (
    <div className="page-enter min-h-screen">
      {/* Header */}
      <section
        className="px-4 sm:px-6 lg:px-8 py-8"
        style={{
          background:
            'linear-gradient(135deg, #F8D7E8 0%, #DCCEF8 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-5">
            <button
              type="button"
              onClick={() => {
                setSelectedBusiness(null)
                setSelectedCategory(null)
                navigate('categories')
              }}
              className="hover:text-pink-500"
            >
              Categories
            </button>
            {selectedBusiness && (
              <>
                <span>›</span>
                <button
                  type="button"
                  onClick={() => navigate('artisan-locations')}
                  className="hover:text-pink-500"
                >
                  Artisan Locations
                </button>
              </>
            )}
            <span>›</span>
            <span className="font-semibold text-gray-800">
              {pageTitle}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div>
              <div className="flex items-center gap-3">
                <h1
                  className="text-3xl sm:text-4xl font-bold text-gray-800"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {pageTitle}
                </h1>
                {selectedBusiness && (
                  <button
                    type="button"
                    onClick={() => setSelectedBusiness(null)}
                    className="text-xs bg-white text-gray-600 hover:text-pink-600 px-3 py-1 rounded-full border border-pink-200 shadow-xs cursor-pointer"
                  >
                    Clear Store Filter ✕
                  </button>
                )}
              </div>
              <p className="text-gray-600 mt-2">
                Showing {filteredProducts.length.toLocaleString()} {selectedBusiness ? `products from ${selectedBusiness}` : 'handmade products'}
                {selectedCategory
                  ? ` · ${selectedCount.toLocaleString()} in this category`
                  : ''}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => chooseCategory(null)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  !selectedCategory
                    ? 'text-white'
                    : 'bg-white text-gray-700'
                }`}
                style={
                  !selectedCategory
                    ? { background: '#EFA4C4' }
                    : undefined
                }
              >
                All
              </button>

              {categoryNames.map(category => (
                <button
                  key={category}
                  type="button"
                  onClick={() => chooseCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    selectedCategory === category
                      ? 'text-white'
                      : 'bg-white text-gray-700'
                  }`}
                  style={
                    selectedCategory === category
                      ? { background: '#EFA4C4' }
                      : undefined
                  }
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-[300px_1fr] gap-8">
          {/* Filters */}
          <aside className="glass rounded-3xl p-6 h-fit lg:sticky lg:top-24">
            <div className="flex items-center justify-between mb-6">
              <h2
                className="text-2xl font-bold text-gray-800"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Filters
              </h2>
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-semibold text-pink-500 hover:underline"
              >
                Clear
              </button>
            </div>

            <label className="block text-xs font-bold tracking-wide text-gray-500 mb-2">
              SEARCH
            </label>
            <input
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Product or artisan name..."
              className="input-field w-full mb-6"
            />

            <label className="block text-xs font-bold tracking-wide text-gray-500 mb-2">
              PRICE RANGE
            </label>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <input
                type="number"
                min={0}
                value={minPrice}
                onChange={event =>
                  setMinPrice(Math.max(0, Number(event.target.value)))
                }
                className="input-field"
                placeholder="Min"
              />
              <input
                type="number"
                min={0}
                value={maxPrice}
                onChange={event =>
                  setMaxPrice(Math.max(0, Number(event.target.value)))
                }
                className="input-field"
                placeholder="Max"
              />
            </div>

            <div className="flex justify-between text-xs text-gray-400 mb-6">
              <span>₹0</span>
              <span>₹5,000+</span>
            </div>

            <label className="block text-xs font-bold tracking-wide text-gray-500 mb-2">
              MIN RATING
            </label>

            <div className="flex flex-wrap gap-2 mb-6">
              {[0, 4, 4.5, 4.8].map(rating => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setMinRating(rating)}
                  className={`px-3 py-2 rounded-full text-xs font-semibold ${
                    minRating === rating
                      ? 'text-white'
                      : 'bg-white text-gray-600 border border-pink-100'
                  }`}
                  style={
                    minRating === rating
                      ? { background: '#EFA4C4' }
                      : undefined
                  }
                >
                  {rating === 0 ? 'All' : `⭐ ${rating}+`}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-3 text-sm text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={certifiedOnly}
                onChange={event => setCertifiedOnly(event.target.checked)}
              />
              Handmade certified only
            </label>
          </aside>

          {/* Products */}
          <main>
            <div className="flex items-center justify-between gap-4 mb-5">
              <p className="text-sm text-gray-500">
                Showing{' '}
                <span className="font-semibold text-gray-800">
                  {filteredProducts.length.toLocaleString()}
                </span>{' '}
                handmade products
              </p>

              <select
                value={sortBy}
                onChange={event => setSortBy(event.target.value)}
                className="px-4 py-2 rounded-xl border border-pink-100 bg-white text-sm text-gray-700 outline-none"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="rating">Highest rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            ) : (
              <div className="glass rounded-3xl p-16 text-center">
                <div className="text-5xl mb-4">🔎</div>
                <h2
                  className="text-2xl font-bold text-gray-800"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {selectedBusiness
                    ? `No products available from ${selectedBusiness} yet.`
                    : 'No products found'}
                </h2>
                <p className="text-gray-500 mt-2">
                  {selectedBusiness
                    ? 'Explore other verified Karnataka artisan stores or browse all products.'
                    : 'Try adjusting your search or filters.'}
                </p>
                <div className="flex justify-center gap-3 mt-5">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="btn-primary px-6 py-2"
                  >
                    {selectedBusiness ? 'Explore All Products' : 'Reset Filters'}
                  </button>
                  {selectedBusiness && (
                    <button
                      type="button"
                      onClick={() => navigate('artisan-locations')}
                      className="btn-secondary px-6 py-2"
                    >
                      Back to Locations
                    </button>
                  )}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}