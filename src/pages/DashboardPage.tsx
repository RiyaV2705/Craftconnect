import { useApp } from '../context/AppContext'
import { products, categories } from '../data/mockData'
import ProductCard from '../components/ProductCard'

export default function DashboardPage() {
  const {
    navigate,
    setSelectedCategory,
    user,
  } = useApp()

  const trending = products
    .filter(p => p.bestSelling)
    .slice(0, 4)

  const recommended = products.slice(0, 4)

  const handleCategory = (cat: string) => {
    setSelectedCategory(cat)
    navigate('products')
  }

  return (
    <div className="page-enter">

      {/* Welcome banner */}
      <section
        className="relative py-8 px-4 overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #F8D7E8 0%, #DCCEF8 100%)',
        }}
      >
        <div
          className="absolute right-[-5%] top-[-30%] w-64 h-64 opacity-20 blob"
          style={{ background: '#EFA4C4' }}
        />

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1
              className="text-2xl sm:text-3xl font-bold text-gray-800"
              style={{
                fontFamily: 'Playfair Display, serif',
              }}
            >
              Welcome back, {user?.name?.split(' ')[0] || 'Shopper'}! 👋
            </h1>

            <p className="text-gray-600 mt-1">
              Discover authentic handmade crafts from Karnataka artisan clusters.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              className="btn-primary text-sm px-5 py-2"
              onClick={() => navigate('categories')}
            >
              Browse All Categories
            </button>

            <button
              className="btn-secondary text-sm px-5 py-2"
              onClick={() => navigate('add-product')}
            >
              🛍️ Sell a Product
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">

        {/* 1. SHOP BY CATEGORY (Full width, clean grid) */}
        <section id="shop-by-category">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2
                className="text-2xl font-bold text-gray-800"
                style={{
                  fontFamily: 'Playfair Display, serif',
                }}
              >
                Shop by Category
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Browse {categories.length} handcrafted categories with authentic artisan products
              </p>
            </div>

            <button
              className="text-sm font-medium hover:underline flex-shrink-0"
              style={{ color: '#EFA4C4' }}
              onClick={() => navigate('categories')}
            >
              View All →
            </button>
          </div>

          {/* Grid of All 16 Categories */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
            {categories.map(category => (
              <button
                key={category.name}
                onClick={() => handleCategory(category.name)}
                className="glass rounded-2xl p-2.5 flex flex-col items-center gap-2 hover-lift group text-center border border-pink-100/60 hover:border-pink-300 transition-all cursor-pointer"
              >
                <div
                  className="w-full h-20 rounded-xl overflow-hidden relative shadow-sm"
                  style={{ background: '#F8D7E8' }}
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <span className="absolute bottom-1.5 left-1.5 bg-black/50 backdrop-blur-xs text-white text-[10px] font-medium px-1.5 py-0.5 rounded-full">
                    {category.count} items
                  </span>
                </div>

                <div className="w-full px-0.5">
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-xs">{category.icon}</span>
                    <span className="text-xs font-semibold text-gray-800 group-hover:text-pink-600 transition-colors line-clamp-1">
                      {category.name}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 2. Trending Products */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2
              className="text-2xl font-bold text-gray-800"
              style={{
                fontFamily: 'Playfair Display, serif',
              }}
            >
              🏆 Trending Products
            </h2>

            <button
              className="text-sm font-medium hover:underline"
              style={{ color: '#EFA4C4' }}
              onClick={() => navigate('categories')}
            >
              See All →
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trending.map(product => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </section>

        {/* 3. Recommended Products */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2
              className="text-2xl font-bold text-gray-800"
              style={{
                fontFamily: 'Playfair Display, serif',
              }}
            >
              ✨ Recommended for You
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recommended.map(product => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </section>

        {/* 4. Explore Collection CTA */}
        <section
          className="rounded-3xl p-8 text-center"
          style={{
            background:
              'linear-gradient(135deg, #EFA4C4, #DCCEF8)',
          }}
        >
          <h2
            className="text-2xl font-bold text-gray-800 mb-2"
            style={{
              fontFamily: 'Playfair Display, serif',
            }}
          >
            Explore the Full Collection
          </h2>

          <p className="text-gray-700 mb-5">
            Over {products.length} unique handmade products from Karnataka artisan clusters.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              className="btn-primary px-8 py-3"
              style={{
                background:
                  'linear-gradient(135deg, #2D2D2D, #1a1520)',
              }}
              onClick={() => navigate('categories')}
            >
              Browse All Categories
            </button>

            <button
              className="btn-secondary px-8 py-3"
              onClick={() => navigate('add-product')}
            >
              🛍️ Start Selling
            </button>
          </div>
        </section>

      </div>
    </div>
  )
}