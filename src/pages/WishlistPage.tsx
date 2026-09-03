import { useApp } from '../context/AppContext'
import { products } from '../data/mockData'
import ProductCard from '../components/ProductCard'

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart, navigate, setSelectedProduct } = useApp()

  const recommended = products.filter(p => !wishlist.find(w => w.id === p.id)).slice(0, 4)

  if (wishlist.length === 0) {
    return (
      <div className="page-enter">
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-4xl mb-6"
            style={{ background: 'linear-gradient(135deg, #F8D7E8, #DCCEF8)' }}
          >
            🤍
          </div>
          <h2
            className="text-3xl font-bold text-gray-800 mb-2 text-center"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Your Wishlist is Empty
          </h2>
          <p className="text-gray-500 mb-6 text-center max-w-xs">
            Save products you love — tap the heart on any product to add it here.
          </p>
          <button className="btn-primary px-8 py-3" onClick={() => navigate('categories')}>
            Discover Products
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page-enter">
      {/* Header */}
      <section
        className="py-8 px-4"
        style={{ background: 'linear-gradient(135deg, #F8D7E8, #DCCEF8)' }}
      >
        <div className="max-w-7xl mx-auto">
          <h1
            className="text-3xl font-bold text-gray-800"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            My Wishlist ❤️
          </h1>
          <p className="text-gray-600 mt-1">{wishlist.length} saved product{wishlist.length !== 1 ? 's' : ''}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Wishlist grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {wishlist.map(p => (
            <div key={p.id} className="relative group">
              <div
                className="glass rounded-3xl overflow-hidden hover-lift cursor-pointer"
                onClick={() => { setSelectedProduct(p); navigate('product-detail') }}
              >
                <div className="relative overflow-hidden" style={{ height: '200px', background: '#F8D7E8' }}>
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleWishlist(p) }}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)' }}
                    title="Remove from wishlist"
                  >
                    ❤️
                  </button>
                </div>
                <div className="p-4">
                  <h3
                    className="font-semibold text-gray-800 text-sm line-clamp-2 mb-1"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {p.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">{p.artisanName}</p>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-bold text-gray-800">₹{p.price.toLocaleString()}</span>
                    {p.originalPrice > p.price && (
                      <span className="text-xs text-gray-400 line-through">₹{p.originalPrice.toLocaleString()}</span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); addToCart(p); navigate('cart') }}
                      className="flex-1 btn-primary text-xs py-2"
                      style={{ borderRadius: '10px' }}
                    >
                      Move to Cart
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(p) }}
                      className="btn-secondary text-xs py-2 px-3"
                      style={{ borderRadius: '10px' }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recommended */}
        {recommended.length > 0 && (
          <section>
            <h2
              className="text-2xl font-bold text-gray-800 mb-5"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              You Might Also Love ✨
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {recommended.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
