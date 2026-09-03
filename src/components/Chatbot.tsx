import { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { products, categories } from '../data/mockData'
import type { Product } from '../types'

interface Message {
  id: string
  sender: 'user' | 'bot'
  text: string
  products?: Product[]
  suggestions?: { label: string; action: () => void }[]
  timestamp: string
}

export default function Chatbot() {
  const {
    navigate,
    setSelectedCategory,
    setSelectedProduct,
    setSelectedBusiness,
    user,
    cart,
  } = useApp()

  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [lastShownProducts, setLastShownProducts] = useState<Product[]>([])

  const messagesEndRef = useRef<HTMLDivElement>(null)

  const initialMessages: Message[] = [
    {
      id: 'welcome-1',
      sender: 'bot',
      text: `Hello${user?.name ? ` ${user.name.split(' ')[0]}` : ''}! 👋 I'm your CraftConnect Assistant. I can help you find authentic handmade creations, discover Karnataka artisan workshops, track orders, or assist with seller onboarding.`,
      suggestions: [
        { label: '🎨 Show Paintings', action: () => handleSendPreset('Show me paintings') },
        { label: '🏺 Show Pottery', action: () => handleSendPreset('Show me pottery') },
        { label: '📍 Artisan Locations', action: () => handleSendPreset('Where are artisans located?') },
        { label: '🧑‍🎨 Become a Seller', action: () => handleSendPreset('How do I become a seller?') },
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]

  const [messages, setMessages] = useState<Message[]>(initialMessages)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
    }
  }, [messages, isOpen, isTyping])

  const handleSendPreset = (text: string) => {
    processUserInput(text)
  }

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return

    setInput('')
    processUserInput(trimmed)
  }

  const processUserInput = (userText: string) => {
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages(prev => [...prev, userMsg])
    setIsTyping(true)

    setTimeout(() => {
      const botResponse = generateBotResponse(userText)
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 600)
  }

  const generateBotResponse = (query: string): Message => {
    const q = query.toLowerCase().trim()
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

    // -------------------------------------------------------------
    // 1. CHEAPEST / PRICE FOLLOW-UP (CHAT MEMORY)
    // -------------------------------------------------------------
    if (
      (q.includes('cheapest') || q.includes('lowest price') || q.includes('most affordable')) &&
      lastShownProducts.length > 0
    ) {
      const sorted = [...lastShownProducts].sort((a, b) => a.price - b.price)
      const cheapest = sorted[0]

      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `The most affordable item among those shown is "${cheapest.name}" by ${cheapest.artisanName} for ₹${cheapest.price.toLocaleString('en-IN')}.`,
        products: [cheapest],
        timestamp: time,
      }
    }

    // -------------------------------------------------------------
    // 2. CATEGORY / PRODUCT MATCHING
    // -------------------------------------------------------------
    const matchedCategory = categories.find(cat => {
      const name = cat.name.toLowerCase()
      const singular = name.endsWith('s') ? name.slice(0, -1) : name
      return (
        q.includes(name) ||
        q.includes(singular) ||
        (name === 'paintings' && (q.includes('painting') || q.includes('art') || q.includes('canvas'))) ||
        (name === 'pottery' && (q.includes('pot') || q.includes('clay') || q.includes('vase') || q.includes('terracotta'))) ||
        (name === 'candles' && (q.includes('candle') || q.includes('wax') || q.includes('aroma'))) ||
        (name === 'jewellery' && (q.includes('jewelry') || q.includes('jewel') || q.includes('earring') || q.includes('necklace') || q.includes('silver'))) ||
        (name === 'wooden crafts' && (q.includes('wood') || q.includes('wooden') || q.includes('sandalwood') || q.includes('rosewood'))) ||
        (name === 'embroidery' && (q.includes('kasuti') || q.includes('thread') || q.includes('stitch'))) ||
        (name === 'handmade bags' && (q.includes('bag') || q.includes('tote') || q.includes('jute')))
      )
    })

    if (matchedCategory) {
      const matchedProducts = products
        .filter(p => p.category.toLowerCase() === matchedCategory.name.toLowerCase() && p.inStock)
        .slice(0, 3)

      setLastShownProducts(matchedProducts)

      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `Here are some authentic handcrafted ${matchedCategory.name} from verified Karnataka artisan clusters:`,
        products: matchedProducts,
        suggestions: [
          {
            label: `🛍️ View all ${matchedCategory.name}`,
            action: () => {
              setSelectedCategory(matchedCategory.name)
              setSelectedBusiness(null)
              navigate('products')
              setIsOpen(false)
            },
          },
          { label: '🏷️ Special Offers', action: () => { navigate('special-offers'); setIsOpen(false); } },
        ],
        timestamp: time,
      }
    }

    // -------------------------------------------------------------
    // 3. PRODUCT / WHAT PRODUCTS DO YOU HAVE
    // -------------------------------------------------------------
    if (
      q.includes('what products') ||
      q.includes('show products') ||
      q.includes('all products') ||
      q.includes('catalog') ||
      q.includes('items')
    ) {
      const featured = products.filter(p => p.bestSelling && p.inStock).slice(0, 3)
      setLastShownProducts(featured)

      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `CraftConnect showcases over 750+ GI-certified and handmade craft creations across 16 categories including Mysore Paintings, Channapatna Wooden Toys, Bidriware, Studio Pottery, Terracotta, Kasuti Embroidery, and Handlooms. Here are a few top picks:`,
        products: featured,
        suggestions: [
          { label: '🎨 Explore Categories', action: () => { navigate('categories'); setIsOpen(false); } },
          { label: '🛍️ Browse Marketplace', action: () => { navigate('products'); setIsOpen(false); } },
        ],
        timestamp: time,
      }
    }

    // -------------------------------------------------------------
    // 4. STOCK & AVAILABILITY
    // -------------------------------------------------------------
    if (q.includes('stock') || q.includes('available') || q.includes('in stock') || q.includes('availability')) {
      const sampleInStock = products.filter(p => p.inStock).slice(0, 3)
      setLastShownProducts(sampleInStock)

      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `Over 99% of our products (750+ items) are currently in stock and ready to be shipped directly from artisan workshops across Karnataka!`,
        products: sampleInStock,
        suggestions: [
          { label: '🛍️ Browse In-Stock Items', action: () => { navigate('products'); setIsOpen(false); } },
        ],
        timestamp: time,
      }
    }

    // -------------------------------------------------------------
    // 5. ARTISAN LOCATIONS / STORES / WORKSHOPS / MAPS
    // -------------------------------------------------------------
    if (
      q.includes('artisan') ||
      q.includes('location') ||
      q.includes('where') ||
      q.includes('store') ||
      q.includes('shop') ||
      q.includes('map') ||
      q.includes('google map') ||
      q.includes('cauvery') ||
      q.includes('channapatna') ||
      q.includes('mysuru')
    ) {
      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `CraftConnect maps 55+ physical artisan workshops, state emporiums (like Cauvery Handicrafts), and GI cooperatives across Bengaluru, Mysuru, Channapatna, Bidar, Kinhal, Dharwad, and Sirsi. You can view addresses, call verified phone numbers, and open directions in Google Maps.`,
        suggestions: [
          {
            label: '📍 Open Artisan Locations Directory',
            action: () => {
              navigate('artisan-locations')
              setIsOpen(false)
            },
          },
          {
            label: '🏛️ Cauvery Handicrafts Mysuru on Maps',
            action: () => {
              window.open(
                'https://www.google.com/maps/search/?api=1&query=Cauvery+Handicrafts+Emporium+Sayyaji+Rao+Road+Mysuru',
                '_blank'
              )
            },
          },
        ],
        timestamp: time,
      }
    }

    // -------------------------------------------------------------
    // 6. HOW TO BUY / CART / CHECKOUT / ORDER PLACEMENT
    // -------------------------------------------------------------
    if (
      q.includes('buy') ||
      q.includes('order') ||
      q.includes('cart') ||
      q.includes('checkout') ||
      q.includes('purchase') ||
      q.includes('how do i add') ||
      q.includes('how to place')
    ) {
      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `Shopping on CraftConnect is simple:
1. Browse products and click **View Product** for craft stories & specifications.
2. Click **Add to Cart** or **Buy Now**.
3. Open your **Cart** to apply promo codes (like \`CRAFT15\` or \`FREEDEL\`).
4. Click **Proceed to Checkout** to enter your delivery address and complete your payment.`,
        suggestions: [
          { label: `🛒 View Cart (${cart.length} items)`, action: () => { navigate('cart'); setIsOpen(false); } },
          { label: '🏷️ View Special Offers', action: () => { navigate('special-offers'); setIsOpen(false); } },
          { label: '🛍️ Start Shopping', action: () => { navigate('products'); setIsOpen(false); } },
        ],
        timestamp: time,
      }
    }

    // -------------------------------------------------------------
    // 7. TRACK ORDER / MY ORDERS
    // -------------------------------------------------------------
    if (q.includes('my order') || q.includes('track') || q.includes('where is my order') || q.includes('order status')) {
      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: user
          ? `You can view all your orders, tracking timelines, and download PDF invoices in your Profile section under "My Orders".`
          : `Please log in to your customer account to view your past purchases and track active deliveries.`,
        suggestions: [
          {
            label: user ? '📦 View My Orders' : '🔑 Login to View Orders',
            action: () => {
              navigate(user ? 'profile' : 'login')
              setIsOpen(false)
            },
          },
        ],
        timestamp: time,
      }
    }

    // -------------------------------------------------------------
    // 8. BECOME A SELLER / ADD PRODUCTS / SELLER DASHBOARD
    // -------------------------------------------------------------
    if (
      q.includes('seller') ||
      q.includes('sell') ||
      q.includes('artisan account') ||
      q.includes('add product') ||
      q.includes('vendor') ||
      q.includes('register as seller')
    ) {
      if (user?.role === 'seller') {
        return {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `You are logged in as a verified Artisan Seller! You can manage your products, adjust pricing and inventory, and list new handcrafted items directly from your Seller Studio.`,
          suggestions: [
            { label: '📊 Open Seller Dashboard', action: () => { navigate('seller-dashboard'); setIsOpen(false); } },
            { label: '➕ Add a New Product', action: () => { navigate('add-product'); setIsOpen(false); } },
          ],
          timestamp: time,
        }
      }

      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `To become a seller on CraftConnect:
1. Click **Sign Up** and choose **Seller**.
2. Enter your credentials and shop details (Shop Name, Craft Tradition, Physical Address).
3. Complete registration and log in to access your **Seller Studio Dashboard** to add and manage your products!`,
        suggestions: [
          { label: '🧑‍🎨 Join as a Seller', action: () => { navigate('create-account'); setIsOpen(false); } },
          { label: '🔑 Seller Login', action: () => { navigate('login'); setIsOpen(false); } },
        ],
        timestamp: time,
      }
    }

    // -------------------------------------------------------------
    // 9. WHAT IS CRAFTCONNECT / ABOUT
    // -------------------------------------------------------------
    if (q.includes('what is craftconnect') || q.includes('about') || q.includes('who are you') || q.includes('mission')) {
      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `CraftConnect is a dedicated e-commerce marketplace empowering local and specially-abled artisans across Karnataka. We bridge the gap between traditional craft clusters (Channapatna toys, Mysore painting, Bidriware, Ilkal weaves) and conscious consumers worldwide with zero middleman exploitation.`,
        suggestions: [
          { label: '📖 Read About Us', action: () => { navigate('about'); setIsOpen(false); } },
          { label: '🎨 Explore Categories', action: () => { navigate('categories'); setIsOpen(false); } },
        ],
        timestamp: time,
      }
    }

    // -------------------------------------------------------------
    // 10. DEFAULT HELPFUL FALLBACK
    // -------------------------------------------------------------
    return {
      id: `bot-${Date.now()}`,
      sender: 'bot',
      text: `I'm here to help you navigate CraftConnect! You can ask me to find specific crafts (like "paintings", "pottery", "jewellery"), locate artisan workshops, check coupon discounts, or guide you through seller registration.`,
      suggestions: [
        { label: '🎨 Browse Categories', action: () => { navigate('categories'); setIsOpen(false); } },
        { label: '📍 Artisan Locations', action: () => { navigate('artisan-locations'); setIsOpen(false); } },
        { label: '🏷️ Special Offers', action: () => { navigate('special-offers'); setIsOpen(false); } },
      ],
      timestamp: time,
    }
  }

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product)
    navigate('product-detail')
    setIsOpen(false)
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 font-sans">

      {/* Floating Chat Trigger Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-[#C05A90] to-[#EFA4C4] text-white shadow-xl flex items-center justify-center text-2xl hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-white cursor-pointer group"
          title="Chat with CraftConnect Assistant"
          aria-label="Open support chat"
        >
          <span className="group-hover:rotate-12 transition-transform">💬</span>
          {/* Pulsing indicator */}
          <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-500 border-2 border-white" />
          </span>
        </button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div
          className="w-[92vw] sm:w-[380px] max-w-[400px] h-[540px] max-h-[82vh] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-pink-200/80 animate-fadeIn"
          style={{
            boxShadow: '0 20px 50px rgba(192, 90, 144, 0.25)',
          }}
        >
          {/* Header */}
          <div
            className="p-4 text-white flex items-center justify-between shadow-sm relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #C05A90 0%, #EFA4C4 100%)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-lg border border-white/30">
                🤖
              </div>
              <div>
                <h3 className="font-bold text-sm leading-tight flex items-center gap-1.5">
                  CraftConnect Assistant 🤝
                </h3>
                <p className="text-[11px] text-white/90">How can I help you today?</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-sm text-white transition-colors cursor-pointer"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#FAF6FA]/80">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-[#C05A90] to-[#EFA4C4] text-white rounded-br-none shadow-xs'
                      : 'bg-white text-gray-800 rounded-bl-none shadow-xs border border-pink-100'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>

                {/* Product Recommendations Grid */}
                {msg.products && msg.products.length > 0 && (
                  <div className="mt-2 w-full space-y-2">
                    {msg.products.map(prod => (
                      <div
                        key={prod.id}
                        className="bg-white rounded-xl p-2.5 border border-pink-100 shadow-xs flex items-center justify-between gap-2.5 hover:border-pink-300 transition-colors"
                      >
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-11 h-11 rounded-lg object-cover bg-pink-50 flex-shrink-0"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600'
                          }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-gray-800 truncate">{prod.name}</p>
                          <p className="text-[10px] text-gray-500 truncate">{prod.artisanName}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs font-bold text-pink-700">₹{prod.price.toLocaleString('en-IN')}</span>
                            <span className={`text-[9px] font-semibold px-1.5 py-0.2 rounded-full ${
                              prod.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>
                              {prod.inStock ? 'In Stock' : 'Out of Stock'}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleProductClick(prod)}
                          className="btn-primary text-[10px] px-2.5 py-1.5 rounded-lg whitespace-nowrap font-bold shadow-xs cursor-pointer"
                        >
                          View Product →
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quick Action Suggestions */}
                {msg.suggestions && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.suggestions.map((sug, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={sug.action}
                        className="text-[11px] font-semibold bg-white hover:bg-pink-50 text-pink-700 border border-pink-200 px-2.5 py-1 rounded-full shadow-xs transition-colors cursor-pointer"
                      >
                        {sug.label}
                      </button>
                    ))}
                  </div>
                )}

                <span className="text-[9px] text-gray-400 mt-1 px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-1.5 bg-white px-3 py-2 rounded-2xl rounded-bl-none w-fit border border-pink-100 shadow-xs">
                <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-pink-600 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Category / Navigation Shortcuts */}
          <div className="px-3 py-2 bg-white border-t border-pink-100 flex items-center gap-1.5 overflow-x-auto text-[11px] font-medium no-scrollbar">
            <button
              type="button"
              onClick={() => { navigate('products'); setIsOpen(false); }}
              className="bg-pink-50 text-pink-700 px-2.5 py-1 rounded-lg hover:bg-pink-100 whitespace-nowrap cursor-pointer transition-colors"
            >
              🛍️ Browse Products
            </button>
            <button
              type="button"
              onClick={() => { navigate('categories'); setIsOpen(false); }}
              className="bg-pink-50 text-pink-700 px-2.5 py-1 rounded-lg hover:bg-pink-100 whitespace-nowrap cursor-pointer transition-colors"
            >
              🎨 Categories
            </button>
            <button
              type="button"
              onClick={() => { navigate('artisan-locations'); setIsOpen(false); }}
              className="bg-pink-50 text-pink-700 px-2.5 py-1 rounded-lg hover:bg-pink-100 whitespace-nowrap cursor-pointer transition-colors"
            >
              📍 Locations
            </button>
            <button
              type="button"
              onClick={() => { navigate('cart'); setIsOpen(false); }}
              className="bg-pink-50 text-pink-700 px-2.5 py-1 rounded-lg hover:bg-pink-100 whitespace-nowrap cursor-pointer transition-colors"
            >
              🛒 My Cart
            </button>
          </div>

          {/* Chat Input */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-white border-t border-pink-100 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask me anything about CraftConnect..."
              className="flex-1 input-field text-xs py-2 px-3 focus:ring-1 focus:ring-pink-300"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="w-8 h-8 rounded-full bg-gradient-to-r from-[#C05A90] to-[#EFA4C4] text-white flex items-center justify-center text-sm shadow-xs disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 cursor-pointer flex-shrink-0"
              aria-label="Send message"
            >
              ➤
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
