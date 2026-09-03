import { useApp } from '../context/AppContext'
import { categories } from '../data/mockData'

export default function CategoriesPage() {
  const { navigate, setSelectedCategory } = useApp()

  const handleSelect = (cat: string) => {
    setSelectedCategory(cat)
    navigate('products')
  }

  return (
    <div className="page-enter">
      {/* Header */}
      <section
        className="py-12 px-4 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #F8D7E8, #DCCEF8)' }}
      >
        <div
          className="absolute right-10 top-0 w-40 h-40 opacity-20 blob"
          style={{ background: '#EFA4C4' }}
        />
        <h1
          className="text-4xl font-bold text-gray-800 relative z-10"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Shop by Category
        </h1>
        <p className="text-gray-600 mt-2 relative z-10">
          Discover authentic handcrafted products across {categories.length} curated categories.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {categories.map(c => (
            <button
              key={c.name}
              onClick={() => handleSelect(c.name)}
              className="group glass rounded-3xl overflow-hidden hover-lift text-left"
            >
              <div
                className="relative overflow-hidden"
                style={{ height: '160px', background: '#F8D7E8' }}
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(45,45,45,0.5) 0%, transparent 60%)',
                  }}
                />
                <div className="absolute bottom-3 left-3">
                  <span className="text-white text-xs font-medium bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
                    {c.count} products
                  </span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{c.icon}</span>
                  <h3
                    className="font-bold text-gray-800 group-hover:text-pink-500 transition-colors"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {c.name}
                  </h3>
                </div>
                <p className="text-xs text-gray-500 mt-1">{c.count}+ handmade items</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
