import type { Product } from '../types'
import { useApp } from '../context/AppContext'

interface Props {
  product: Product
  compact?: boolean
}

export default function ProductCard({ product, compact }: Props) {
  const { addToCart, toggleWishlist, isWishlisted, navigate, setSelectedProduct, isLoggedIn } = useApp()
  const wishlisted = isWishlisted(product.id)

  const handleView = () => {
    setSelectedProduct(product)
    navigate('product-detail')
  }

  const handleCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!isLoggedIn) { navigate('login'); return }
    addToCart(product)
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!isLoggedIn) { navigate('login'); return }
    toggleWishlist(product)
  }

  const discountedPct = product.discount ? `-${product.discount}%` : null

  return (
    <div
      className="glass rounded-2xl overflow-hidden hover-lift cursor-pointer group"
      onClick={handleView}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: compact ? '160px' : '220px', background: '#F8D7E8' }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            // High-quality fallback image for craft products
            e.currentTarget.src = 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=900&h=600&fit=crop&auto=format'
          }}
        />
        {/* Discount badge */}
        {discountedPct && (
          <span
            className="absolute top-3 left-3 text-white text-xs font-bold px-2 py-1 rounded-lg"
            style={{ background: 'linear-gradient(135deg, #EFA4C4, #e085ae)' }}
          >
            {discountedPct}
          </span>
        )}
        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
          style={{
            background: wishlisted ? 'linear-gradient(135deg, #EFA4C4, #e085ae)' : 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <span className="text-sm">{wishlisted ? '❤️' : '🤍'}</span>
        </button>
        {/* Handmade badge */}
        {product.handmadeCertified && (
          <div
            className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs text-white"
            style={{ background: 'rgba(45,45,45,0.7)', backdropFilter: 'blur(8px)' }}
          >
            <span>✋</span>
            <span>Handmade</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Artisan */}
        <div className="flex items-center gap-2 mb-2">
          <div className="w-5 h-5 rounded-full overflow-hidden flex-shrink-0 bg-pink-200 flex items-center justify-center text-[10px] font-bold text-pink-700">
            {product.artisanAvatar ? (
              <img
                src={product.artisanAvatar}
                alt={product.artisanName}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
            ) : (
              product.artisanName.charAt(0)
            )}
          </div>
          <span className="text-xs text-gray-500 truncate font-medium">{product.artisanName}</span>
          {product.verified && (
            <span className="badge-verified ml-auto">✓ Verified</span>
          )}
        </div>

        {/* Name */}
        <h3
          className="font-semibold text-gray-800 text-sm leading-snug mb-1 line-clamp-2"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          {product.name}
        </h3>

        {/* Location */}
        <p className="text-xs text-gray-400 mb-2">📍 {product.artisanLocation} · {product.distance}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <span className="stars">{'★'.repeat(Math.round(product.rating))}</span>
          <span className="text-xs font-semibold text-gray-700">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="font-bold text-gray-800 text-base">₹{product.price.toLocaleString()}</span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
          )}
        </div>

        {/* Actions */}
        {!compact && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCart}
              className="flex-1 btn-secondary text-xs py-2"
              style={{ borderRadius: '10px' }}
            >
              Add to Cart
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                if (!isLoggedIn) {
                  navigate('login')
                  return
                }
                addToCart(product)
                navigate('cart')
              }}
              className="flex-1 btn-primary text-xs py-2"
              style={{ borderRadius: '10px' }}
            >
              Buy Now
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
