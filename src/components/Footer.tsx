import { useApp } from '../context/AppContext'

export default function Footer() {
  const { navigate } = useApp()

  return (
    <footer style={{ background: 'linear-gradient(160deg, #2D2D2D 0%, #1a1520 100%)' }} className="text-white mt-auto">
      {/* Impact banner */}
      <div
        style={{ background: 'linear-gradient(135deg, #EFA4C4, #DCCEF8)' }}
        className="py-8 px-4"
      >
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
            Every Purchase Supports a Dream.
          </p>
          <p className="text-gray-700 mt-2 text-sm max-w-xl mx-auto">
            Together we are empowering local and specially-abled artisans while preserving traditional craftsmanship for future generations.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-bold"
                style={{ background: 'linear-gradient(135deg, #EFA4C4, #DCCEF8)' }}
              >
                CC
              </div>
              <span className="font-bold text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
                CraftConnect
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A digital marketplace where handmade meets heartfelt. Supporting artisans across India since 2026.
            </p>
            <div className="flex gap-3 mt-4">
              {['📘', '📸', '🐦', '▶️'].map((icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-sm transition-all hover:scale-110"
                  style={{ background: 'rgba(239,164,196,0.15)' }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', p: 'landing' as const },
                { label: 'About Us', p: 'about' as const },
                { label: 'Contact', p: 'about' as const },
                { label: 'Login', p: 'login' as const },
              ].map(({ label, p }) => (
                <li key={label}>
                  <button
                    onClick={() => navigate(p)}
                    className="text-gray-400 text-sm hover:text-pink-300 transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Categories</h4>
            <ul className="space-y-2">
              {['Paintings', 'Pottery', 'Jewellery', 'Textiles', 'Home Decor', 'Candles'].map(cat => (
                <li key={cat}>
                  <span className="text-gray-400 text-sm">{cat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Get in Touch</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <span className="mt-0.5">📍</span>
                <span>Bangalore, Karnataka, India</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <span>📞</span>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <span>✉️</span>
                <span>craftconnect@codemorphicx.in</span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-4">
              <p className="text-xs text-gray-500 mb-2">Subscribe for artisan stories</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-xs rounded-lg text-gray-800 bg-white outline-none"
                  style={{ border: '1px solid rgba(239,164,196,0.3)' }}
                />
                <button className="btn-primary text-xs px-3 py-2">→</button>
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
        >
          <span>© 2026 CraftConnect. All rights reserved. Made with ♥ for artisans.</span>
          <div className="flex gap-4">
            <span className="hover:text-gray-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-300 cursor-pointer">Artisan Program</span>
          </div>
        </div>
      </div>
    </footer>
  )
}