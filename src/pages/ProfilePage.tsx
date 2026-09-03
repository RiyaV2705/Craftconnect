import { useState } from 'react'
import { useApp } from '../context/AppContext'

const menuItems = [
  { icon: '📦', label: 'My Orders', badge: '3' },
  { icon: '🤍', label: 'Wishlist', badge: '' },
  { icon: '🛒', label: 'My Cart', badge: '' },
  { icon: '💳', label: 'Payment Methods', badge: '' },
  { icon: '🔔', label: 'Notifications', badge: '5' },
  { icon: '⭐', label: 'My Reviews', badge: '' },
  { icon: '👁️', label: 'Recently Viewed', badge: '' },
  { icon: '📍', label: 'Track Orders', badge: '' },
  { icon: '⚙️', label: 'Settings', badge: '' },
  { icon: '❓', label: 'Help & Support', badge: '' },
]

const recentOrders = [
  {
    id: 'CC8A2F',
    product: 'Serenity Soy Candle',
    date: '22 Jul 2026',
    status: 'Delivered',
    amount: 650,
  },
  {
    id: 'CC5K1R',
    product: 'Silver Filigree Earrings',
    date: '14 Jul 2026',
    status: 'Shipped',
    amount: 1750,
  },
  {
    id: 'CC3P7N',
    product: 'Moon & Bloom Vase Set',
    date: '5 Jul 2026',
    status: 'Delivered',
    amount: 1450,
  },
]

const statusColor = (s: string) => {
  if (s === 'Delivered') {
    return {
      color: '#16a34a',
      bg: 'rgba(22,163,74,0.1)',
    }
  }

  if (s === 'Shipped') {
    return {
      color: '#2563eb',
      bg: 'rgba(37,99,235,0.1)',
    }
  }

  return {
    color: '#d97706',
    bg: 'rgba(217,119,6,0.1)',
  }
}

export default function ProfilePage() {
  const { user, logout, navigate, wishlist, cartCount } = useApp()

  const [activeSection, setActiveSection] = useState('overview')
  const [editingProfile, setEditingProfile] = useState(false)

  if (!user) return null

  const handleMenuClick = (label: string) => {
    switch (label) {
      case 'Wishlist':
        navigate('wishlist')
        break

      case 'My Cart':
        navigate('cart')
        break

      case 'My Orders':
        setActiveSection('orders')
        break

      case 'Payment Methods':
        setActiveSection('payments')
        break

      case 'Notifications':
        setActiveSection('notifications')
        break

      case 'My Reviews':
        setActiveSection('reviews')
        break

      case 'Recently Viewed':
        setActiveSection('recently-viewed')
        break

      case 'Track Orders':
        setActiveSection('tracking')
        break

      case 'Settings':
        setActiveSection('settings')
        break

      case 'Help & Support':
        setActiveSection('support')
        break

      default:
        setActiveSection('overview')
    }
  }

  const renderOrderCard = (
    order: {
      id: string
      product: string
      date: string
      status: string
      amount: number
    },
  ) => {
    const sc = statusColor(order.status)

    return (
      <div
        key={order.id}
        className="flex items-center justify-between p-4 rounded-xl"
        style={{ background: 'rgba(248,215,232,0.3)' }}
      >
        <div>
          <p className="text-sm font-semibold text-gray-800">
            {order.product}
          </p>

          <p className="text-xs text-gray-500 mt-1">
            #{order.id} · {order.date}
          </p>
        </div>

        <div className="text-right">
          <span
            className="text-xs font-semibold px-2 py-1 rounded-full"
            style={{
              background: sc.bg,
              color: sc.color,
            }}
          >
            {order.status}
          </span>

          <p className="text-sm font-bold text-gray-800 mt-2">
            ₹{order.amount.toLocaleString()}
          </p>
        </div>
      </div>
    )
  }

  const renderSectionContent = () => {
    if (activeSection === 'orders') {
      return (
        <div className="glass rounded-3xl p-6">
          <h2
            className="font-bold text-gray-800 mb-2 text-xl"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            📦 My Orders
          </h2>

          <p className="text-sm text-gray-500 mb-5">
            View your recent orders and their current status.
          </p>

          <div className="space-y-3">
            {recentOrders.map(renderOrderCard)}
          </div>
        </div>
      )
    }

    if (activeSection === 'payments') {
      return (
        <div className="glass rounded-3xl p-6">
          <h2
            className="font-bold text-gray-800 mb-2 text-xl"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            💳 Payment Methods
          </h2>

          <p className="text-sm text-gray-500 mb-5">
            Manage your saved payment methods.
          </p>

          <div
            className="p-5 rounded-2xl"
            style={{ background: 'rgba(248,215,232,0.3)' }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-800">
                  💳 No saved payment methods
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  Your payment details will be securely handled during checkout.
                </p>
              </div>

              <button
                className="btn-secondary text-sm px-4 py-2"
                onClick={() => navigate('checkout')}
              >
                Add at Checkout
              </button>
            </div>
          </div>
        </div>
      )
    }

    if (activeSection === 'notifications') {
      return (
        <div className="glass rounded-3xl p-6">
          <h2
            className="font-bold text-gray-800 mb-2 text-xl"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            🔔 Notifications
          </h2>

          <p className="text-sm text-gray-500 mb-5">
            Your latest CraftConnect notifications.
          </p>

          <div className="space-y-3">
            {[
              {
                icon: '📦',
                title: 'Order update',
                text: 'Your Silver Filigree Earrings have been shipped.',
              },
              {
                icon: '🎉',
                title: 'Special offer',
                text: 'New handmade products are available to explore.',
              },
              {
                icon: '❤️',
                title: 'Wishlist update',
                text: 'Some products in your wishlist are still available.',
              },
            ].map((notification, index) => (
              <div
                key={index}
                className="p-4 rounded-xl"
                style={{ background: 'rgba(248,215,232,0.3)' }}
              >
                <p className="font-semibold text-sm text-gray-800">
                  {notification.icon} {notification.title}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {notification.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (activeSection === 'reviews') {
      return (
        <div className="glass rounded-3xl p-6">
          <h2
            className="font-bold text-gray-800 mb-2 text-xl"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            ⭐ My Reviews
          </h2>

          <p className="text-sm text-gray-500 mb-5">
            Products you have reviewed.
          </p>

          <div
            className="p-5 rounded-2xl"
            style={{ background: 'rgba(248,215,232,0.3)' }}
          >
            <p className="font-semibold text-gray-800">
              ⭐ No reviews added yet
            </p>

            <p className="text-xs text-gray-500 mt-1">
              After receiving an order, you can share your experience with the
              artisan and product.
            </p>
          </div>
        </div>
      )
    }

    if (activeSection === 'recently-viewed') {
      return (
        <div className="glass rounded-3xl p-6">
          <h2
            className="font-bold text-gray-800 mb-2 text-xl"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            👁️ Recently Viewed
          </h2>

          <p className="text-sm text-gray-500 mb-5">
            Products you recently explored will appear here.
          </p>

          <div
            className="p-5 rounded-2xl"
            style={{ background: 'rgba(248,215,232,0.3)' }}
          >
            <p className="font-semibold text-gray-800">
              👁️ Your recently viewed products
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Keep exploring CraftConnect to build your recently viewed list.
            </p>

            <button
              className="btn-secondary text-sm px-4 py-2 mt-4"
              onClick={() => navigate('landing')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )
    }

    if (activeSection === 'tracking') {
      return (
        <div className="glass rounded-3xl p-6">
          <h2
            className="font-bold text-gray-800 mb-2 text-xl"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            📍 Track Orders
          </h2>

          <p className="text-sm text-gray-500 mb-5">
            Check the current status of your orders.
          </p>

          <div className="space-y-3">
            {recentOrders.map(order => (
              <div
                key={order.id}
                className="p-4 rounded-xl"
                style={{ background: 'rgba(248,215,232,0.3)' }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm text-gray-800">
                      {order.product}
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Order #{order.id}
                    </p>
                  </div>

                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      background: statusColor(order.status).bg,
                      color: statusColor(order.status).color,
                    }}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width:
                          order.status === 'Delivered'
                            ? '100%'
                            : order.status === 'Shipped'
                              ? '65%'
                              : '30%',
                        background:
                          'linear-gradient(90deg, #EFA4C4, #DCCEF8)',
                      }}
                    />
                  </div>

                  <p className="text-xs text-gray-500 mt-2">
                    {order.status === 'Delivered'
                      ? 'Order delivered successfully.'
                      : 'Your order is currently on its way.'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (activeSection === 'settings') {
      return (
        <div className="glass rounded-3xl p-6">
          <h2
            className="font-bold text-gray-800 mb-2 text-xl"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            ⚙️ Settings
          </h2>

          <p className="text-sm text-gray-500 mb-5">
            Manage your CraftConnect account preferences.
          </p>

          <div className="space-y-3">
            <button
              className="w-full text-left p-4 rounded-xl hover:bg-pink-50 transition-colors"
              style={{ background: 'rgba(248,215,232,0.3)' }}
              onClick={() => setEditingProfile(true)}
            >
              <p className="font-semibold text-sm text-gray-800">
                👤 Account Information
              </p>

              <p className="text-xs text-gray-500 mt-1">
                View and update your profile information.
              </p>
            </button>

            <button
              className="w-full text-left p-4 rounded-xl hover:bg-pink-50 transition-colors"
              style={{ background: 'rgba(248,215,232,0.3)' }}
              onClick={() => setActiveSection('notifications')}
            >
              <p className="font-semibold text-sm text-gray-800">
                🔔 Notification Preferences
              </p>

              <p className="text-xs text-gray-500 mt-1">
                View your latest account notifications.
              </p>
            </button>

            <button
              className="w-full text-left p-4 rounded-xl hover:bg-red-50 transition-colors"
              style={{ background: 'rgba(248,215,232,0.3)' }}
              onClick={logout}
            >
              <p className="font-semibold text-sm text-red-500">
                🚪 Logout
              </p>

              <p className="text-xs text-gray-500 mt-1">
                Sign out of your CraftConnect account.
              </p>
            </button>
          </div>
        </div>
      )
    }

    if (activeSection === 'support') {
      return (
        <div className="glass rounded-3xl p-6">
          <h2
            className="font-bold text-gray-800 mb-2 text-xl"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            ❓ Help & Support
          </h2>

          <p className="text-sm text-gray-500 mb-5">
            Need help with your CraftConnect experience?
          </p>

          <div className="space-y-3">
            <div
              className="p-4 rounded-xl"
              style={{ background: 'rgba(248,215,232,0.3)' }}
            >
              <p className="font-semibold text-sm text-gray-800">
                📦 Order Support
              </p>

              <p className="text-xs text-gray-500 mt-1">
                For delivery, order status, or product-related questions.
              </p>
            </div>

            <div
              className="p-4 rounded-xl"
              style={{ background: 'rgba(248,215,232,0.3)' }}
            >
              <p className="font-semibold text-sm text-gray-800">
                💬 Customer Support
              </p>

              <p className="text-xs text-gray-500 mt-1">
                Our support section can be connected to your backend contact
                system later.
              </p>
            </div>
          </div>
        </div>
      )
    }

    return (
      <>
        {/* Profile details */}
        <div className="glass rounded-3xl p-6">
          <h2
            className="font-bold text-gray-800 mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Personal Information
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                label: 'Full Name',
                value: user.name,
                icon: '👤',
              },
              {
                label: 'Mobile Number',
                value: '+91 ' + user.mobile,
                icon: '📞',
              },
              {
                label: 'Email',
                value: user.email || 'Not added',
                icon: '✉️',
              },
              {
                label: 'City',
                value: user.city,
                icon: '🏙️',
              },
              {
                label: 'State',
                value: user.state,
                icon: '📍',
              },
            ].map(field => (
              <div
                key={field.label}
                className="p-3 rounded-xl"
                style={{ background: 'rgba(248,215,232,0.3)' }}
              >
                <p className="text-xs text-gray-500 mb-0.5">
                  {field.icon} {field.label}
                </p>

                <p className="text-sm font-semibold text-gray-800">
                  {field.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="glass rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2
              className="font-bold text-gray-800"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Recent Orders
            </h2>

            <button
              className="text-sm font-semibold"
              style={{ color: '#EFA4C4' }}
              onClick={() => setActiveSection('orders')}
            >
              View All →
            </button>
          </div>

          <div className="space-y-3">
            {recentOrders.map(renderOrderCard)}
          </div>
        </div>

        {/* Artisan support banner */}
        <div
          className="rounded-3xl p-6 text-center"
          style={{
            background: 'linear-gradient(135deg, #EFA4C4, #DCCEF8)',
          }}
        >
          <p className="text-2xl mb-2">🙏</p>

          <h3
            className="font-bold text-gray-800 mb-1"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Supporting Local Artisans
          </h3>

          <p className="text-gray-700 text-sm">
            Your purchases have directly supported 6 artisan families this
            month. Thank you!
          </p>
        </div>
      </>
    )
  }

  return (
    <div className="page-enter">
      {/* Header */}
      <section
        className="py-8 px-4 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #F8D7E8, #DCCEF8)',
        }}
      >
        <div
          className="absolute right-0 top-0 w-48 h-48 opacity-20 blob"
          style={{ background: '#EFA4C4' }}
        />

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-5 relative z-10">
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-20 h-20 rounded-2xl object-cover"
              style={{
                border: '3px solid white',
                boxShadow: '0 8px 24px rgba(239,164,196,0.3)',
              }}
            />

            <button
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-xs"
              style={{
                background:
                  'linear-gradient(135deg, #EFA4C4, #DCCEF8)',
                border: '2px solid white',
              }}
              onClick={() => setEditingProfile(true)}
              title="Edit profile"
            >
              ✏️
            </button>
          </div>

          <div>
            <h1
              className="text-2xl font-bold text-gray-800"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {user.name}
            </h1>

            <p className="text-gray-600 text-sm">
              📞 +91 {user.mobile}
            </p>

            <p className="text-gray-500 text-xs mt-0.5">
              📍 {user.city}, {user.state}
            </p>
          </div>

          <div className="sm:ml-auto flex gap-3">
            <button
              className="btn-secondary text-sm px-4 py-2"
              onClick={() => setEditingProfile(true)}
            >
              Edit Profile
            </button>

            <button
              className="text-sm text-red-400 hover:text-red-600 font-medium transition-colors"
              onClick={logout}
            >
              Logout
            </button>
          </div>
        </div>
      </section>

      {/* Edit Profile Modal */}
      {editingProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/30">
          <div className="glass rounded-3xl p-6 w-full max-w-md bg-white">
            <div className="flex items-center justify-between mb-5">
              <h2
                className="text-xl font-bold text-gray-800"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Edit Profile
              </h2>

              <button
                className="text-gray-500 hover:text-gray-800 text-xl"
                onClick={() => setEditingProfile(false)}
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div
                className="p-4 rounded-xl"
                style={{ background: 'rgba(248,215,232,0.3)' }}
              >
                <p className="text-xs text-gray-500">Full Name</p>
                <p className="font-semibold text-gray-800">
                  {user.name}
                </p>
              </div>

              <div
                className="p-4 rounded-xl"
                style={{ background: 'rgba(248,215,232,0.3)' }}
              >
                <p className="text-xs text-gray-500">Mobile Number</p>
                <p className="font-semibold text-gray-800">
                  +91 {user.mobile}
                </p>
              </div>

              <div
                className="p-4 rounded-xl"
                style={{ background: 'rgba(248,215,232,0.3)' }}
              >
                <p className="text-xs text-gray-500">Email</p>
                <p className="font-semibold text-gray-800">
                  {user.email || 'Not added'}
                </p>
              </div>

              <div
                className="p-4 rounded-xl"
                style={{ background: 'rgba(248,215,232,0.3)' }}
              >
                <p className="text-xs text-gray-500">Location</p>
                <p className="font-semibold text-gray-800">
                  {user.city}, {user.state}
                </p>
              </div>
            </div>

            <button
              className="w-full mt-5 btn-secondary py-2.5"
              onClick={() => setEditingProfile(false)}
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Stats */}
      <div
        className="py-4 px-4"
        style={{
          background: 'rgba(248,215,232,0.3)',
          borderBottom: '1px solid rgba(239,164,196,0.2)',
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 gap-4 max-w-sm">
            {[
              {
                label: 'Orders',
                value: recentOrders.length.toString(),
                icon: '📦',
              },
              {
                label: 'Wishlist',
                value: wishlist.length.toString(),
                icon: '🤍',
              },
              {
                label: 'In Cart',
                value: cartCount.toString(),
                icon: '🛒',
              },
            ].map(stat => (
              <button
                key={stat.label}
                className="text-center rounded-xl hover:bg-white/50 transition-colors p-2"
                onClick={() => {
                  if (stat.label === 'Orders') {
                    setActiveSection('orders')
                  }

                  if (stat.label === 'Wishlist') {
                    navigate('wishlist')
                  }

                  if (stat.label === 'In Cart') {
                    navigate('cart')
                  }
                }}
              >
                <div className="text-xl mb-1">{stat.icon}</div>

                <div className="font-bold text-gray-800 text-lg">
                  {stat.value}
                </div>

                <div className="text-xs text-gray-500">
                  {stat.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="space-y-3">
            <div className="glass rounded-2xl p-4">
              <h3
                className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wider"
                style={{ color: '#EFA4C4' }}
              >
                Account
              </h3>

              {menuItems.map(item => {
                const isActive =
                  (item.label === 'My Orders' &&
                    activeSection === 'orders') ||
                  (item.label === 'Payment Methods' &&
                    activeSection === 'payments') ||
                  (item.label === 'Notifications' &&
                    activeSection === 'notifications') ||
                  (item.label === 'My Reviews' &&
                    activeSection === 'reviews') ||
                  (item.label === 'Recently Viewed' &&
                    activeSection === 'recently-viewed') ||
                  (item.label === 'Track Orders' &&
                    activeSection === 'tracking') ||
                  (item.label === 'Settings' &&
                    activeSection === 'settings') ||
                  (item.label === 'Help & Support' &&
                    activeSection === 'support')

                return (
                  <button
                    key={item.label}
                    onClick={() => handleMenuClick(item.label)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-gray-700 hover:bg-pink-50 transition-colors"
                    style={
                      isActive
                        ? {
                            background: 'rgba(239,164,196,0.15)',
                            color: '#d96f9d',
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-center gap-3">
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-xs text-white font-bold"
                        style={{
                          background:
                            'linear-gradient(135deg, #EFA4C4, #e085ae)',
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                )
              })}

              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-50 transition-colors mt-2"
                style={{
                  borderTop: '1px solid rgba(239,164,196,0.2)',
                }}
              >
                <span>🚪</span>
                <span>Logout</span>
              </button>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {renderSectionContent()}
          </div>
        </div>
      </div>
    </div>
  )
}