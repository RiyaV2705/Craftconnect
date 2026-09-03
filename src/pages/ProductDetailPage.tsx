import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { artisans, products, reviews } from '../data/mockData'
import ProductCard from '../components/ProductCard'

export default function ProductDetailPage() {
  const {
    selectedProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    navigate,
  } = useApp()

  const [qty, setQty] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [tab, setTab] = useState<'description' | 'materials' | 'story'>(
    'description'
  )

  if (!selectedProduct) {
    navigate('categories')
    return null
  }

  const product =
    products.find(item => item.id === selectedProduct.id) ||
    selectedProduct

  const artisan = artisans.find(item => item.id === product.artisanId)
  const wishlisted = isWishlisted(product.id)

  const related = products
    .filter(
      item =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 4)

  const [addedNotice, setAddedNotice] = useState(false)

  const handleAddToCartOnly = () => {
    for (let i = 0; i < qty; i += 1) {
      addToCart(product)
    }
    setAddedNotice(true)
    setTimeout(() => setAddedNotice(false), 3000)
  }

  const handleBuyNow = () => {
    for (let i = 0; i < qty; i += 1) {
      addToCart(product)
    }
    navigate('cart')
  }

  return (
    <div className="page-enter">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="hover:text-pink-500"
          >
            Home
          </button>
          <span>›</span>
          <button
            type="button"
            onClick={() => navigate('products')}
            className="hover:text-pink-500"
          >
            {product.category}
          </button>
          <span>›</span>
          <span className="text-gray-700 font-medium truncate">
            {product.name}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Gallery */}
          <div>
            <div
              className="rounded-3xl overflow-hidden relative"
              style={{
                height: '500px',
                background: '#F8D7E8',
              }}
            >
              <img
                src={
                  product.images?.[activeImage] ||
                  product.image
                }
                alt={product.name}
                className="w-full h-full object-cover"
              />

              {product.discount > 0 && (
                <span
                  className="absolute top-5 left-5 px-4 py-2 rounded-full text-white font-bold"
                  style={{
                    background:
                      'linear-gradient(135deg, #EFA4C4, #e085ae)',
                  }}
                >
                  -{product.discount}%
                </span>
              )}

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className="absolute top-5 right-5 w-12 h-12 rounded-full flex items-center justify-center bg-white/90 text-xl shadow"
                aria-label={
                  wishlisted
                    ? 'Remove from wishlist'
                    : 'Add to wishlist'
                }
              >
                {wishlisted ? '❤️' : '🤍'}
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3 mt-3">
              {(product.images?.length
                ? product.images
                : [product.image]
              ).slice(0, 4).map((image, index) => (
                <button
                  type="button"
                  key={`${image}-${index}`}
                  onClick={() => setActiveImage(index)}
                  className={`h-24 rounded-2xl overflow-hidden border-2 ${
                    activeImage === index
                      ? 'border-pink-400'
                      : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product information */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              {product.verified && (
                <span className="badge-verified">
                  ✓ Verified artisan
                </span>
              )}
              {product.handmadeCertified && (
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-pink-50 text-pink-600">
                  Handmade certified
                </span>
              )}
            </div>

            <h1
              className="text-4xl font-bold text-gray-800"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mt-4">
              <span className="text-lg font-semibold text-gray-700">
                ⭐ {product.rating}
              </span>
              <span className="text-gray-400">
                ({product.reviews} reviews)
              </span>
            </div>

            <div className="flex items-end gap-3 mt-6">
              <span className="text-3xl font-bold text-gray-900">
                ₹{product.price.toLocaleString('en-IN')}
              </span>

              {product.originalPrice > product.price && (
                <span className="text-lg text-gray-400 line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p className="text-gray-600 leading-7 mt-6">
              {product.description}
            </p>

            {/* Artisan */}
            {artisan && (
              <div className="glass rounded-2xl p-4 mt-6">
                <div className="flex items-center gap-3">
                  <img
                    src={artisan.avatar}
                    alt={artisan.name}
                    className="w-14 h-14 rounded-2xl object-cover"
                  />

                  <div>
                    <div className="flex items-center gap-2">
                      <h3
                        className="font-bold text-gray-800"
                        style={{
                          fontFamily: 'Playfair Display, serif',
                        }}
                      >
                        {artisan.name}
                      </h3>
                      {artisan.verified && (
                        <span className="badge-verified">✓</span>
                      )}
                    </div>

                    <p className="text-sm text-gray-500">
                      {artisan.specialty}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      📍 {artisan.location}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center justify-between mt-7">
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-2">
                  Quantity
                </p>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setQty(value => Math.max(1, value - 1))
                    }
                    className="w-9 h-9 rounded-full bg-white border border-pink-100 font-bold"
                  >
                    −
                  </button>

                  <span className="font-bold w-8 text-center">
                    {qty}
                  </span>

                  <button
                    type="button"
                    onClick={() => setQty(value => value + 1)}
                    className="w-9 h-9 rounded-full bg-white border border-pink-100 font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <span
                className={`text-sm ${
                  product.inStock
                    ? 'text-green-600'
                    : 'text-red-500'
                }`}
              >
                {product.inStock
                  ? '✓ In stock'
                  : 'Out of stock'}
              </span>
            </div>

            {/* CTA */}
            <div className="space-y-3 mt-6">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleAddToCartOnly}
                  disabled={!product.inStock}
                  className="flex-1 btn-secondary py-3 disabled:opacity-50 cursor-pointer"
                >
                  🛒 Add to Cart
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  className="flex-1 btn-primary py-3 disabled:opacity-50 cursor-pointer"
                >
                  Buy Now
                </button>
              </div>

              {addedNotice && (
                <div className="p-3 bg-green-50 border border-green-200 text-green-700 text-xs rounded-xl flex items-center justify-between animate-fadeIn">
                  <span>✓ Added to cart successfully!</span>
                  <button
                    onClick={() => navigate('cart')}
                    className="font-bold underline hover:text-green-800"
                  >
                    View Cart →
                  </button>
                </div>
              )}
            </div>

            <div
              className="rounded-2xl p-4 mt-5 space-y-2 text-sm text-gray-600"
              style={{ background: 'rgba(220,206,248,0.2)' }}
            >
              <p>🚚 Free delivery on orders above ₹999</p>
              <p>🔄 7-day returns on eligible items</p>
              <p>✋ 100% handmade marketplace listing</p>
            </div>

            {/* Detail tabs */}
            <div className="mt-8">
              <div className="flex gap-6 border-b border-pink-100">
                {(['description', 'materials', 'story'] as const).map(
                  item => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setTab(item)}
                      className={`pb-3 text-sm font-semibold capitalize ${
                        tab === item
                          ? 'text-pink-500 border-b-2 border-pink-400'
                          : 'text-gray-500'
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>

              <div className="py-5 text-gray-600 leading-7">
                {tab === 'description' && (
                  <p>{product.description}</p>
                )}

                {tab === 'materials' && (
                  <ul className="list-disc pl-5 space-y-1">
                    {product.materials.map(material => (
                      <li key={material}>{material}</li>
                    ))}
                  </ul>
                )}

                {tab === 'story' && (
                  <p>
                    {artisan?.story ||
                      'This product is made in a small batch by an independent CraftConnect artisan.'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section className="mt-16">
          <h2
            className="text-3xl font-bold text-gray-800 mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Customer Reviews
          </h2>

          <div className="grid md:grid-cols-3 gap-5">
            {reviews.map(review => (
              <div
                key={review.id}
                className="glass rounded-3xl p-6"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={review.avatar}
                    alt={review.user}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">
                      {review.user}
                    </p>
                    <p className="text-xs text-gray-400">
                      {review.date}
                    </p>
                  </div>
                </div>

                <p className="text-sm mt-4 text-gray-600">
                  {'⭐'.repeat(review.rating)}
                </p>
                <p className="text-sm text-gray-600 mt-2 leading-6">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <h2
                className="text-3xl font-bold text-gray-800"
                style={{
                  fontFamily: 'Playfair Display, serif',
                }}
              >
                More from {product.category}
              </h2>

              <button
                type="button"
                onClick={() => navigate('products')}
                className="text-sm font-semibold text-pink-500 hover:underline"
              >
                View all →
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map(item => (
                <ProductCard
                  key={item.id}
                  product={item}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}