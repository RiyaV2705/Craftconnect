import { useApp } from '../context/AppContext'

const offers = [
  {
    title: 'First Order Discount',
    subtitle: 'Get 15% off your first purchase on handcrafted Karnataka creations',
    code: 'CRAFT15',
    discount: '15% OFF',
    minOrder: 'No minimum order',
    bg: 'linear-gradient(135deg, #EFA4C4, #e085ae)',
    emoji: '🎁',
    description: 'Welcome discount for new members supporting local artisan communities across Karnataka.',
    validTill: 'Valid all year',
  },
  {
    title: 'Free Delivery',
    subtitle: 'On all orders above ₹999 anywhere across India',
    code: 'FREEDEL',
    discount: 'FREE SHIPPING',
    minOrder: 'Min. Order ₹999',
    bg: 'linear-gradient(135deg, #DCCEF8, #c5b8f2)',
    emoji: '🚚',
    description: 'Safe packaging and doorstep delivery directly from verified artisan clusters.',
    validTill: 'Active deal',
  },
  {
    title: 'Artisan Special',
    subtitle: '20% off specially-abled artisan products & NGO collective creations',
    code: 'ABLED20',
    discount: '20% OFF',
    minOrder: 'On certified products',
    bg: 'linear-gradient(135deg, #F8D7E8, #EFA4C4)',
    emoji: '♿',
    description: 'Direct support initiative empowering specially-abled artisans and inclusive craft foundations.',
    validTill: 'Permanent initiative',
  },
]

export default function SpecialOffersPage() {
  const { navigate, setSelectedCategory, setSelectedBusiness } = useApp()

  const handleBrowseOffers = () => {
    setSelectedCategory(null)
    setSelectedBusiness(null)
    navigate('products')
  }

  return (
    <div className="page-enter min-h-screen">
      {/* Hero Header */}
      <section
        className="relative py-12 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #FFF8F6 0%, #F8D7E8 50%, #DCCEF8 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-3xl">🔥</span>
              <span className="text-xs font-bold text-pink-700 uppercase tracking-widest bg-pink-100 px-3 py-1 rounded-full border border-pink-200">
                CraftConnect Vouchers
              </span>
            </div>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Exclusive Special Offers
            </h1>
            <p className="text-gray-600 mt-2 max-w-xl text-base">
              Apply these authentic coupon codes at checkout to enjoy discounts while directly supporting Karnataka's heritage artisans.
            </p>
          </div>

          <button
            type="button"
            onClick={handleBrowseOffers}
            className="btn-primary text-sm px-6 py-3 shadow-md hover-lift"
          >
            Explore Marketplace →
          </button>
        </div>
      </section>

      {/* Offers Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {offers.map(offer => (
            <div
              key={offer.code}
              className="rounded-3xl p-7 text-white hover-lift relative overflow-hidden shadow-sm flex flex-col justify-between"
              style={{ background: offer.bg }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-4xl">{offer.emoji}</span>
                  <span className="text-xs font-extrabold bg-white/30 backdrop-blur-md px-3 py-1 rounded-full tracking-wider">
                    {offer.discount}
                  </span>
                </div>

                <h3
                  className="font-bold text-2xl mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {offer.title}
                </h3>

                <p className="text-white/95 text-sm font-medium mb-3 leading-snug">
                  {offer.subtitle}
                </p>

                <p className="text-white/80 text-xs leading-relaxed mb-6">
                  {offer.description}
                </p>
              </div>

              <div className="pt-5 border-t border-white/20">
                <div className="flex items-center justify-between mb-3 text-xs text-white/90">
                  <span>{offer.minOrder}</span>
                  <span>{offer.validTill}</span>
                </div>

                <div className="flex items-center justify-between bg-white/20 backdrop-blur-md p-2.5 rounded-2xl border border-white/30">
                  <span className="text-xs text-white/80 font-medium pl-1">Promo Code:</span>
                  <div className="bg-white text-gray-800 px-3.5 py-1.5 rounded-xl font-bold text-sm tracking-wider shadow-xs select-all">
                    {offer.code}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="mt-12 glass rounded-3xl p-8 text-center max-w-3xl mx-auto border border-pink-100">
          <h3
            className="text-xl font-bold text-gray-800 mb-2"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            How to use these offers?
          </h3>
          <p className="text-sm text-gray-600 mb-5 leading-relaxed">
            Copy any promo code above and paste it during checkout in your shopping cart. 100% of the discount is sponsored by CraftConnect so that our artisans always receive their full, fair compensation.
          </p>
          <button
            type="button"
            onClick={handleBrowseOffers}
            className="btn-secondary text-sm px-6 py-2.5"
          >
            Start Shopping Now
          </button>
        </div>
      </div>
    </div>
  )
}
