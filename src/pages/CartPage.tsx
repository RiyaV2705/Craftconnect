import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { products } from '../data/mockData'
import ProductCard from '../components/ProductCard'

export default function CartPage() {
  const { cart, updateQty, removeFromCart, navigate } = useApp()
  const [coupon, setCoupon] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [couponError, setCouponError] = useState('')

  const subtotal = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const gst = Math.round(subtotal * 0.18)
  const delivery = subtotal >= 999 ? 0 : 79
  const discount = couponApplied ? Math.round(subtotal * 0.15) : 0
  const total = subtotal + gst + delivery - discount

  const handleCoupon = () => {
    if (coupon.toUpperCase() === 'CRAFT15') {
      setCouponApplied(true)
      setCouponError('')
    } else {
      setCouponError('Invalid coupon code. Try CRAFT15')
      setCouponApplied(false)
    }
  }

  const recommended = products.filter(p => !cart.find(c => c.product.id === p.id)).slice(0, 4)

  if (cart.length === 0) {
    return (
      <div className="page-enter">
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-4xl mb-6"
            style={{ background: 'linear-gradient(135deg, #F8D7E8, #DCCEF8)' }}
          >
            🛒
          </div>
          <h2
            className="text-3xl font-bold text-gray-800 mb-2 text-center"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Your Cart is Empty
          </h2>
          <p className="text-gray-500 mb-6 text-center max-w-xs">
            Add products to your cart and support amazing artisans.
          </p>
          <button className="btn-primary px-8 py-3" onClick={() => navigate('categories')}>
            Start Shopping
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
            Shopping Cart 🛒
          </h1>
          <p className="text-gray-600 mt-1">{cart.length} item{cart.length !== 1 ? 's' : ''} in your cart</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div key={item.product.id} className="glass rounded-2xl p-4 flex gap-4">
                {/* Image */}
                <div
                  className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0"
                  style={{ background: '#F8D7E8' }}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover cursor-pointer"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3
                    className="font-semibold text-gray-800 text-sm line-clamp-2 mb-1"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {item.product.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">{item.product.artisanName} · {item.product.artisanLocation}</p>

                  <div className="flex items-center justify-between flex-wrap gap-3">
                    {/* Qty */}
                    <div
                      className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
                      style={{ background: 'rgba(248,215,232,0.5)', border: '1px solid rgba(239,164,196,0.3)' }}
                    >
                      <button
                        onClick={() => updateQty(item.product.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center font-bold text-gray-700 hover:bg-pink-200 transition-colors text-sm"
                      >
                        −
                      </button>
                      <span className="font-bold text-gray-800 text-sm w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.product.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center font-bold text-gray-700 hover:bg-pink-200 transition-colors text-sm"
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-800">₹{(item.product.price * item.quantity).toLocaleString()}</span>
                      {item.quantity > 1 && (
                        <span className="text-xs text-gray-400">₹{item.product.price.toLocaleString()} each</span>
                      )}
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-xs text-red-400 hover:text-red-600 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <button
              className="btn-secondary text-sm px-5 py-2"
              onClick={() => navigate('categories')}
            >
              ← Continue Shopping
            </button>
          </div>

          {/* Order summary */}
          <div className="space-y-4">
            {/* Coupon */}
            <div className="glass rounded-2xl p-5">
              <h3
                className="font-bold text-gray-800 mb-3"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Coupon Code
              </h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  className="input-field text-sm py-2 flex-1"
                  placeholder="Enter code (try CRAFT15)"
                  value={coupon}
                  onChange={e => setCoupon(e.target.value.toUpperCase())}
                  disabled={couponApplied}
                />
                <button
                  className={couponApplied ? 'btn-lavender text-sm px-3' : 'btn-primary text-sm px-3'}
                  style={{ borderRadius: '12px' }}
                  onClick={handleCoupon}
                  disabled={couponApplied}
                >
                  {couponApplied ? '✓' : 'Apply'}
                </button>
              </div>
              {couponApplied && (
                <p className="text-xs text-green-600 mt-1.5">🎉 15% discount applied!</p>
              )}
              {couponError && (
                <p className="text-xs text-red-500 mt-1.5">{couponError}</p>
              )}
            </div>

            {/* Summary */}
            <div className="glass rounded-2xl p-5">
              <h3
                className="font-bold text-gray-800 mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Order Summary
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cart.length} items)</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GST (18%)</span>
                  <span>₹{gst.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charges</span>
                  <span className={delivery === 0 ? 'text-green-600 font-medium' : ''}>
                    {delivery === 0 ? 'FREE' : `₹${delivery}`}
                  </span>
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-green-600">
                    <span>Coupon Discount (15%)</span>
                    <span>−₹{discount.toLocaleString()}</span>
                  </div>
                )}
                {delivery === 0 && (
                  <p className="text-xs text-green-600 bg-green-50 rounded-lg px-2 py-1">
                    ✓ You qualify for free delivery!
                  </p>
                )}
                <div
                  className="flex justify-between font-bold text-base pt-3"
                  style={{ borderTop: '1px solid rgba(239,164,196,0.3)' }}
                >
                  <span>Grand Total</span>
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #EFA4C4, #c05a90)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    ₹{total.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                className="btn-primary w-full py-3 mt-5"
                onClick={() => navigate('checkout')}
              >
                Proceed to Checkout →
              </button>
              <p className="text-xs text-gray-400 text-center mt-2">
                🔒 Secure checkout powered by CraftConnect
              </p>
            </div>
          </div>
        </div>

        {/* Recommended */}
        {recommended.length > 0 && (
          <section className="mt-12">
            <h2
              className="text-2xl font-bold text-gray-800 mb-5"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Frequently Bought Together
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
