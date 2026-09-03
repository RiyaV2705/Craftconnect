import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const {
    isLoggedIn,
    user,
    navigate,
    cartCount,
    wishlist,
    logout,
    page,
  } = useApp()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [search, setSearch] = useState('')

  // =========================================================
  // SPECIAL OFFERS & ARTISAN LOCATIONS PAGE HANDLERS
  // =========================================================
  const goToSpecialOffers = () => {
    setMobileOpen(false)
    setProfileOpen(false)
    navigate('special-offers')
  }

  const goToArtisanLocations = () => {
    setMobileOpen(false)
    setProfileOpen(false)
    navigate('artisan-locations')
  }

  // =========================================================
  // CONTACT BUTTON
  // =========================================================
  const goToContact = () => {
    setMobileOpen(false)
    setProfileOpen(false)

    // If already on About page, go directly to Contact section.
    if (page === 'about') {
      scrollToContact()
      return
    }

    // Go to About page first.
    navigate('about')

    // Give React time to render AboutPage.
    setTimeout(() => {
      scrollToContact()
    }, 500)
  }

  const scrollToContact = () => {
    let attempts = 0
    const maxAttempts = 30

    const tryScroll = () => {
      attempts++

      const contactSection =
        document.getElementById('contact-section')

      if (contactSection) {
        contactSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })

        return
      }

      // If the ID is not present yet, try again.
      if (attempts < maxAttempts) {
        setTimeout(tryScroll, 100)
        return
      }

      // FINAL FALLBACK:
      // If contact-section doesn't exist, scroll to the
      // bottom of the About page where the contact area is.
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth',
      })
    }

    tryScroll()
  }

  // =========================================================
  // SEARCH
  // =========================================================
  const handleSearch = () => {
    const query = search.trim()

    if (!query) {
      navigate('categories')
      setMobileOpen(false)
      return
    }

    sessionStorage.setItem(
      'craftconnect_search',
      query
    )

    navigate('categories')

    setSearch('')
    setMobileOpen(false)
    setProfileOpen(false)
  }

  const handleSearchKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      handleSearch()
    }
  }

  // =========================================================
  // NAVIGATION LINK
  // =========================================================
  const navLink = (
    label: string,
    target: Parameters<typeof navigate>[0],
    current: boolean
  ) => (
    <button
      type="button"
      key={label}
      onClick={() => {
        navigate(target)
        setMobileOpen(false)
        setProfileOpen(false)
      }}
      className={`text-sm font-medium transition-colors hover:text-pink-500 ${
        current
          ? 'text-pink-500'
          : 'text-gray-700'
      }`}
      style={{
        fontFamily: 'Poppins, sans-serif',
      }}
    >
      {label}
    </button>
  )

  // =========================================================
  // RENDER
  // =========================================================
  return (
    <nav
      className="sticky top-0 z-50 w-full"
      style={{
        background: 'rgba(255,248,246,0.95)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom:
          '1px solid rgba(239,164,196,0.25)',
        boxShadow:
          '0 2px 20px rgba(239,164,196,0.12)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-16">

          {/* =================================================
              LOGO
          ================================================= */}
          <button
            type="button"
            onClick={() => {
              navigate(
                isLoggedIn
                  ? 'dashboard'
                  : 'landing'
              )

              setProfileOpen(false)
              setMobileOpen(false)
            }}
            className="flex items-center gap-3 flex-shrink-0"
          >
            <img
              src="/images/codemorphix-logo.jpg"
              alt="CraftConnect"
              className="w-10 h-10 rounded-full object-cover"
            />

            <span
              className="font-bold text-lg hidden sm:block"
              style={{
                fontFamily:
                  'Playfair Display, serif',
                color: '#2D2D2D',
              }}
            >
              CraftConnect
            </span>
          </button>

          {/* =================================================
              SEARCH (Center / Left-center)
          ================================================= */}
          {isLoggedIn && (
            <div className="hidden md:flex flex-1 max-w-sm mx-4">
              <div className="relative w-full">
                <button
                  type="button"
                  onClick={handleSearch}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10 text-gray-400 hover:text-pink-500 transition-colors"
                  aria-label="Search"
                >
                  🔍
                </button>

                <input
                  type="text"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  onKeyDown={handleSearchKeyDown}
                  placeholder="Search handmade products..."
                  className="w-full py-2.5 pl-10 pr-12 text-xs outline-none transition-all"
                  style={{
                    borderRadius: '999px',
                    border:
                      '1px solid rgba(239,164,196,0.55)',
                    background:
                      'rgba(255,255,255,0.9)',
                    color: '#2D2D2D',
                    fontFamily:
                      'Poppins, sans-serif',
                  }}
                />

                {search.trim() && (
                  <button
                    type="button"
                    onClick={handleSearch}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white"
                    style={{
                      background: '#EFA4C4',
                    }}
                  >
                    Search
                  </button>
                )}
              </div>
            </div>
          )}

          {/* =================================================
              RIGHT SIDE NAVIGATION & ACTIONS
          ================================================= */}
          <div className="hidden md:flex items-center gap-4 lg:gap-5">

            {/* NOT LOGGED IN LINKS */}
            {!isLoggedIn && (
              <>
                {navLink(
                  'Home',
                  'landing',
                  page === 'landing'
                )}

                {navLink(
                  'About',
                  'about',
                  page === 'about'
                )}

                {navLink(
                  'Special Offers',
                  'special-offers',
                  page === 'special-offers'
                )}

                {navLink(
                  'Artisan Locations',
                  'artisan-locations',
                  page === 'artisan-locations'
                )}

                {/* CONTACT */}
                <button
                  type="button"
                  onClick={goToContact}
                  className="text-sm font-medium text-gray-700 transition-colors hover:text-pink-500 whitespace-nowrap cursor-pointer"
                  style={{
                    fontFamily:
                      'Poppins, sans-serif',
                  }}
                >
                  Contact
                </button>
              </>
            )}

            {/* LOGGED IN NAVIGATION LINKS (Cleanly placed on the right side) */}
            {isLoggedIn && (
              <>
                {navLink(
                  'Home',
                  'dashboard',
                  page === 'dashboard'
                )}

                {navLink(
                  'Categories',
                  'categories',
                  page === 'categories'
                )}

                {navLink(
                  'Special Offers',
                  'special-offers',
                  page === 'special-offers'
                )}

                {navLink(
                  'Artisan Locations',
                  'artisan-locations',
                  page === 'artisan-locations'
                )}
              </>
            )}

            {/* LOGIN & SIGN UP */}
            {!isLoggedIn && (
              <div className="flex items-center gap-2 pl-2">
                <button
                  type="button"
                  className="btn-primary text-xs px-4 py-2"
                  onClick={() => {
                    navigate('login')
                    setMobileOpen(false)
                    setProfileOpen(false)
                  }}
                >
                  Login
                </button>

                <button
                  type="button"
                  className="btn-secondary text-xs px-4 py-2"
                  onClick={() => {
                    navigate('create-account')
                    setMobileOpen(false)
                    setProfileOpen(false)
                  }}
                >
                  Sign Up
                </button>
              </div>
            )}

            {/* LOGGED IN ACTION CONTROLS */}
            {isLoggedIn && (
              <div className="flex items-center gap-2 pl-1 border-l border-pink-100">

                {/* WISHLIST */}
                <button
                  type="button"
                  onClick={() => {
                    navigate('wishlist')
                    setProfileOpen(false)
                  }}
                  className="relative p-2 rounded-full hover:bg-pink-50 transition-colors cursor-pointer"
                  title="Wishlist"
                >
                  🤍

                  {wishlist.length > 0 && (
                    <span className="cart-badge">
                      {wishlist.length}
                    </span>
                  )}
                </button>

                {/* CART */}
                <button
                  type="button"
                  onClick={() => {
                    navigate('cart')
                    setProfileOpen(false)
                  }}
                  className="relative p-2 rounded-full hover:bg-pink-50 transition-colors cursor-pointer"
                  title="Cart"
                >
                  🛒

                  {cartCount > 0 && (
                    <span className="cart-badge">
                      {cartCount}
                    </span>
                  )}
                </button>

                {/* NOTIFICATIONS */}
                <button
                  type="button"
                  className="relative p-2 rounded-full hover:bg-pink-50 transition-colors hidden sm:flex cursor-pointer"
                  title="Notifications"
                >
                  🔔
                </button>

                {/* PROFILE DROPDOWN */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setProfileOpen(!profileOpen)
                    }
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-full hover:bg-pink-50 transition-colors cursor-pointer"
                    aria-expanded={profileOpen}
                  >
                    <img
                      src={
                        user?.avatar ||
                        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format'
                      }
                      alt="Profile"
                      className="w-7 h-7 rounded-full object-cover"
                      style={{
                        border:
                          '2px solid #EFA4C4',
                      }}
                    />

                    <span className="text-xs font-semibold text-gray-700 hidden sm:block max-w-[90px] truncate">
                      {user?.name?.split(' ')[0] || 'User'}
                    </span>

                    <span className="text-gray-400 text-[10px]">
                      {profileOpen ? '▲' : '▼'}
                    </span>
                  </button>

                  {profileOpen && (
                    <div
                      className="absolute right-0 mt-2 w-52 rounded-2xl py-2 z-50"
                      style={{
                        background:
                          'rgba(255,255,255,0.97)',
                        backdropFilter:
                          'blur(20px)',
                        boxShadow:
                          '0 8px 32px rgba(239,164,196,0.25)',
                        border:
                          '1px solid rgba(239,164,196,0.25)',
                      }}
                    >

                      {/* MY PROFILE */}
                      <button
                        type="button"
                        onClick={() => {
                          navigate('profile')
                          setProfileOpen(false)
                        }}
                        className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-pink-50"
                      >
                        👤 My Profile
                      </button>

                      {/* MY ORDERS */}
                      <button
                        type="button"
                        onClick={() => {
                          navigate('profile')
                          setProfileOpen(false)
                        }}
                        className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-pink-50"
                      >
                        📦 My Orders
                      </button>

                      {/* WISHLIST */}
                      <button
                        type="button"
                        onClick={() => {
                          navigate('wishlist')
                          setProfileOpen(false)
                        }}
                        className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-pink-50"
                      >
                        🤍 Wishlist
                      </button>

                      {/* CART */}
                      <button
                        type="button"
                        onClick={() => {
                          navigate('cart')
                          setProfileOpen(false)
                        }}
                        className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-pink-50"
                      >
                        🛒 Cart
                      </button>

                      <hr
                        style={{
                          borderColor:
                            'rgba(239,164,196,0.3)',
                          margin: '5px 0',
                        }}
                      />

                      {/* LOGOUT */}
                      <button
                        type="button"
                        onClick={() => {
                          logout()
                          setProfileOpen(false)
                        }}
                        className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-50"
                      >
                        🚪 Logout
                      </button>

                    </div>
                  )}

                </div>
              </div>
            )}

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              className="md:hidden p-2 rounded-lg hover:bg-pink-50"
              onClick={() => {
                setMobileOpen(!mobileOpen)
                setProfileOpen(false)
              }}
              aria-label="Toggle menu"
            >
              {mobileOpen ? '✕' : '☰'}
            </button>

          </div>
        </div>

        {/* =================================================
            MOBILE MENU
        ================================================= */}
        {mobileOpen && (
          <div
            className="md:hidden py-4 border-t"
            style={{
              borderColor:
                'rgba(239,164,196,0.25)',
            }}
          >
            <div className="flex flex-col gap-3">

              {/* ============================================
                  LOGGED OUT MOBILE MENU
              ============================================ */}
              {!isLoggedIn ? (
                <>
                  {/* HOME */}
                  <button
                    type="button"
                    onClick={() => {
                      navigate('landing')
                      setMobileOpen(false)
                    }}
                    className="text-sm font-medium text-gray-700 text-left"
                  >
                    Home
                  </button>

                  {/* ABOUT */}
                  <button
                    type="button"
                    onClick={() => {
                      navigate('about')
                      setMobileOpen(false)
                    }}
                    className="text-sm font-medium text-gray-700 text-left"
                  >
                    About
                  </button>

                  {/* SPECIAL OFFERS */}
                  <button
                    type="button"
                    onClick={goToSpecialOffers}
                    className="text-sm font-medium text-gray-700 text-left"
                  >
                    Special Offers
                  </button>

                  {/* ARTISAN LOCATIONS */}
                  <button
                    type="button"
                    onClick={goToArtisanLocations}
                    className="text-sm font-medium text-gray-700 text-left"
                  >
                    Artisan Locations
                  </button>

                  {/* CONTACT */}
                  <button
                    type="button"
                    onClick={goToContact}
                    className="text-sm font-medium text-gray-700 text-left"
                  >
                    Contact
                  </button>

                  {/* LOGIN */}
                  <button
                    type="button"
                    onClick={() => {
                      navigate('login')
                      setMobileOpen(false)
                    }}
                    className="btn-primary text-sm py-2 text-center"
                  >
                    Login
                  </button>

                  {/* SIGN UP */}
                  <button
                    type="button"
                    onClick={() => {
                      navigate('create-account')
                      setMobileOpen(false)
                    }}
                    className="btn-primary text-sm py-2 text-center"
                  >
                    Sign Up
                  </button>
                </>
              ) : (

                /* ==========================================
                   LOGGED IN MOBILE MENU
                ========================================== */
                <>
                  {/* MOBILE SEARCH */}
                  <div className="relative w-full mb-2">
                    <input
                      type="text"
                      value={search}
                      onChange={(event) =>
                        setSearch(event.target.value)
                      }
                      onKeyDown={handleSearchKeyDown}
                      placeholder="Search handmade products..."
                      className="w-full py-3 px-4 text-sm outline-none"
                      style={{
                        borderRadius: '999px',
                        border:
                          '1px solid rgba(239,164,196,0.55)',
                        background: 'white',
                        fontFamily:
                          'Poppins, sans-serif',
                      }}
                    />
                  </div>

                  {/* HOME */}
                  <button
                    type="button"
                    onClick={() => {
                      navigate('dashboard')
                      setMobileOpen(false)
                    }}
                    className="text-sm font-medium text-gray-700 text-left"
                  >
                    Home
                  </button>

                  {/* CATEGORIES */}
                  <button
                    type="button"
                    onClick={() => {
                      navigate('categories')
                      setMobileOpen(false)
                    }}
                    className="text-sm font-medium text-gray-700 text-left"
                  >
                    Categories
                  </button>

                  {/* SPECIAL OFFERS */}
                  <button
                    type="button"
                    onClick={goToSpecialOffers}
                    className="text-sm font-medium text-gray-700 text-left"
                  >
                    Special Offers
                  </button>

                  {/* ARTISAN LOCATIONS */}
                  <button
                    type="button"
                    onClick={goToArtisanLocations}
                    className="text-sm font-medium text-gray-700 text-left"
                  >
                    Artisan Locations
                  </button>

                  {/* WISHLIST */}
                  <button
                    type="button"
                    onClick={() => {
                      navigate('wishlist')
                      setMobileOpen(false)
                    }}
                    className="text-sm font-medium text-gray-700 text-left"
                  >
                    Wishlist ({wishlist.length})
                  </button>

                  {/* CART */}
                  <button
                    type="button"
                    onClick={() => {
                      navigate('cart')
                      setMobileOpen(false)
                    }}
                    className="text-sm font-medium text-gray-700 text-left"
                  >
                    Cart ({cartCount})
                  </button>

                  {/* PROFILE */}
                  <button
                    type="button"
                    onClick={() => {
                      navigate('profile')
                      setMobileOpen(false)
                    }}
                    className="text-sm font-medium text-gray-700 text-left"
                  >
                    Profile
                  </button>

                  {/* LOGOUT */}
                  <button
                    type="button"
                    onClick={() => {
                      logout()
                      setMobileOpen(false)
                    }}
                    className="text-sm font-medium text-red-400 text-left"
                  >
                    Logout
                  </button>
                </>
              )}

            </div>
          </div>
        )}

      </div>
    </nav>
  )
}