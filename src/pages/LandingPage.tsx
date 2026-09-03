import { useApp } from '../context/AppContext'
import { reviews } from '../data/mockData'

const stats = [
  { value: '12,400+', label: 'Artisans Empowered', icon: '🧑‍🎨' },
  { value: '3,80,000+', label: 'Products Sold', icon: '📦' },
  { value: '₹8.2 Cr', label: 'Revenue Generated', icon: '💰' },
  { value: '94%', label: 'Specially-Abled Support', icon: '♿' },
]

const missionPoints = [
  {
    icon: '🤝',
    title: 'Direct Artisan Support',
    desc: 'Every purchase goes directly to the artisan. No middlemen. Fair wages, dignified livelihoods.',
  },
  {
    icon: '🌿',
    title: 'Sustainable Practices',
    desc: 'We champion eco-friendly materials, natural dyes, and sustainable packaging across our platform.',
  },
  {
    icon: '♿',
    title: 'Specially-Abled Inclusion',
    desc: 'Over 4,000 specially-abled artisans have found their market through CraftConnect. Ability meets art.',
  },
  {
    icon: '🏺',
    title: 'Preserving Heritage',
    desc: 'We document and promote 200+ traditional crafts that risk disappearing without community support.',
  },
]

export default function LandingPage() {
  const { navigate } = useApp()

  const scrollToMission = () => {
    const missionSection = document.getElementById('mission-section')

    if (missionSection) {
      missionSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }

  return (
    <div className="page-enter w-full overflow-x-hidden">

      {/* =========================================================
          HERO SECTION
      ========================================================= */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #FFF8F6 0%, #F8D7E8 45%, #DCCEF8 100%)',
        }}
      >
        <div
          className="absolute top-[-10%] right-[-8%] w-96 h-96 opacity-30 blob pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, #EFA4C4, #DCCEF8)',
          }}
        />

        <div
          className="absolute bottom-[-5%] left-[-5%] w-80 h-80 opacity-20 blob pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, #DCCEF8, #EFA4C4)',
          }}
        />

        <div
          className="absolute top-1/3 left-1/4 w-48 h-48 opacity-10 blob pointer-events-none"
          style={{
            background: '#EFA4C4',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full py-20">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">

            {/* HERO TEXT */}
            <div className="relative z-10 min-w-0">

              <div
                className="inline-flex max-w-full items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
                style={{
                  background: 'rgba(239,164,196,0.2)',
                  color: '#c05a90',
                  border: '1px solid rgba(239,164,196,0.4)',
                }}
              >
                <span>✨</span>
                <span>Empowering artisans across India</span>
              </div>

              <h1
                className="text-5xl md:text-6xl xl:text-7xl font-bold leading-tight mb-6 text-gray-800 break-words"
                style={{
                  fontFamily: 'Playfair Display, serif',
                }}
              >
                Every Handmade

                <span
                  className="block"
                  style={{
                    background:
                      'linear-gradient(135deg, #EFA4C4, #c05a90)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Product Changes
                </span>

                a Life.
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-xl">
                Support talented local and specially-abled artisans by
                purchasing authentic handcrafted products and helping them
                build sustainable livelihoods.
              </p>

              <div className="flex flex-wrap gap-4">

                {/* EXPLORE OUR MISSION */}
                <button
                  type="button"
                  onClick={scrollToMission}
                  className="btn-primary text-base px-8 py-3"
                >
                  Explore Our Mission
                </button>

                <button
                  type="button"
                  onClick={() => navigate('login')}
                  className="btn-secondary text-base px-8 py-3"
                >
                  Login to Shop
                </button>

              </div>

              {/* Trust text - no dummy artisan images */}
              <div className="flex items-center gap-4 mt-8">

                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                  style={{
                    background:
                      'linear-gradient(135deg, #EFA4C4, #DCCEF8)',
                  }}
                >
                  ❤️
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-700">
                    Supporting local craftsmanship
                  </p>

                  <div className="flex items-center gap-1">
                    <span className="stars text-xs">
                      ★★★★★
                    </span>

                    <span className="text-xs text-gray-500">
                      Trusted by our community
                    </span>
                  </div>
                </div>

              </div>

            </div>

            {/* HERO IMAGE GRID */}
            <div className="relative hidden lg:grid grid-cols-2 gap-4 h-[520px] min-w-0">

              <div className="flex flex-col gap-4 min-w-0">

                <div
                  className="rounded-3xl overflow-hidden flex-1 glass min-h-0"
                  style={{
                    background: '#F8D7E8',
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&h=280&fit=crop&auto=format"
                    alt="Traditional pottery"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className="rounded-3xl overflow-hidden h-40 glass"
                  style={{
                    background: '#DCCEF8',
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&h=200&fit=crop&auto=format"
                    alt="Handcrafted jewellery"
                    className="w-full h-full object-cover"
                  />
                </div>

              </div>

              <div className="flex flex-col gap-4 mt-8 min-w-0">

                <div
                  className="rounded-3xl overflow-hidden h-40 glass"
                  style={{
                    background: '#EFA4C4',
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1606722590583-6951b5ea92ad?w=400&h=200&fit=crop&auto=format"
                    alt="Traditional textile weaving"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className="rounded-3xl overflow-hidden flex-1 glass min-h-0"
                  style={{
                    background: '#F8D7E8',
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&h=280&fit=crop&auto=format"
                    alt="Traditional art"
                    className="w-full h-full object-cover"
                  />
                </div>

              </div>

              {/* Floating purchase card */}
              <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 glass rounded-2xl px-5 py-3 flex items-center gap-3"
                style={{
                  minWidth: '220px',
                  maxWidth: '90%',
                }}
              >

                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{
                    background:
                      'linear-gradient(135deg, #EFA4C4, #DCCEF8)',
                  }}
                >
                  🛍️
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Today's purchases
                  </p>

                  <p className="text-sm font-bold text-gray-800">
                    247 orders placed
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =========================================================
          STATS SECTION
      ========================================================= */}
      <section
        className="w-full py-16 px-5 sm:px-6 lg:px-8"
        style={{
          background: '#FFF8F6',
        }}
      >
        <div className="w-full max-w-7xl mx-auto">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

            {stats.map((s) => (
              <div
                key={s.label}
                className="glass rounded-2xl p-6 text-center hover-lift min-w-0"
              >

                <div className="text-3xl mb-2">
                  {s.icon}
                </div>

                <div
                  className="text-3xl font-bold mb-1"
                  style={{
                    fontFamily: 'Playfair Display, serif',
                    background:
                      'linear-gradient(135deg, #EFA4C4, #c05a90)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {s.value}
                </div>

                <p className="text-sm text-gray-500">
                  {s.label}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>


      {/* =========================================================
          OUR MISSION SECTION
      ========================================================= */}
      <section
        id="mission-section"
        className="w-full py-20 px-5 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <div className="w-full max-w-7xl mx-auto">

          <div className="text-center mb-12">

            <span
              className="text-sm font-semibold uppercase tracking-widest"
              style={{
                color: '#EFA4C4',
              }}
            >
              Why We Exist
            </span>

            <h2
              className="text-4xl md:text-5xl font-bold text-gray-800 mt-2"
              style={{
                fontFamily: 'Playfair Display, serif',
              }}
            >
              Our Mission
            </h2>

            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              CraftConnect was born from a simple truth: remarkable artisans
              exist everywhere, but markets don't always reach them.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {missionPoints.map((m) => (
              <div
                key={m.title}
                className="glass rounded-2xl p-6 hover-lift min-w-0"
              >

                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4"
                  style={{
                    background:
                      'linear-gradient(135deg, #F8D7E8, #DCCEF8)',
                  }}
                >
                  {m.icon}
                </div>

                <h3
                  className="font-bold text-gray-800 mb-2"
                  style={{
                    fontFamily: 'Playfair Display, serif',
                  }}
                >
                  {m.title}
                </h3>

                <p className="text-sm text-gray-500 leading-relaxed">
                  {m.desc}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>


      {/* =========================================================
          PRESERVING TRADITION
          THIS SECTION STAYS — IT REPLACES THE OLD ARTISAN SECTION.
      ========================================================= */}
      <section
        className="w-full py-20 px-5 sm:px-6 lg:px-8 overflow-hidden"
        style={{
          background:
            'linear-gradient(160deg, #FFF8F6 0%, #F8D7E8 55%, #DCCEF8 100%)',
        }}
      >
        <div className="w-full max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">

            {/* LEFT CONTENT */}
            <div className="min-w-0 w-full">

              <span
                className="text-sm font-semibold uppercase tracking-widest"
                style={{
                  color: '#C05A90',
                }}
              >
                Crafts With a Story
              </span>

              <h2
                className="text-4xl md:text-5xl lg:text-5xl font-bold text-gray-800 mt-3 mb-5 leading-tight break-words"
                style={{
                  fontFamily: 'Playfair Display, serif',
                }}
              >
                Preserving Tradition,

                <span
                  className="block"
                  style={{
                    background:
                      'linear-gradient(135deg, #EFA4C4, #c05a90)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  One Creation at a Time.
                </span>
              </h2>

              <p className="text-gray-600 leading-relaxed text-lg mb-6 max-w-xl">
                Every handmade creation carries a story. CraftConnect helps
                keep India's rich traditional crafts alive by connecting
                skilled artisans with people who value authentic,
                handcrafted products.
              </p>

              <p className="text-gray-600 leading-relaxed mb-8 max-w-xl">
                From traditional pottery and weaving to wood carving and
                embroidery, every purchase helps preserve generations of
                knowledge while giving artisans a platform to share their
                skills with a wider audience.
              </p>

            </div>


            {/* RIGHT FEATURE CARDS */}
            <div className="relative min-w-0 w-full">

              <div
                className="w-full rounded-[2rem] p-5 sm:p-7 lg:p-8 glass"
                style={{
                  background: 'rgba(255,255,255,0.62)',
                  boxShadow: '0 20px 60px rgba(192,90,144,0.12)',
                }}
              >

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {/* CARD 1 */}
                  <div
                    className="rounded-3xl p-5 sm:p-6 min-w-0"
                    style={{
                      background:
                        'linear-gradient(135deg, #F8D7E8, #FCEAF2)',
                    }}
                  >

                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4"
                      style={{
                        background: 'rgba(255,255,255,0.75)',
                      }}
                    >
                      🏺
                    </div>

                    <h3
                      className="font-bold text-gray-800 mb-2"
                      style={{
                        fontFamily: 'Playfair Display, serif',
                      }}
                    >
                      Traditional Techniques
                    </h3>

                    <p className="text-sm text-gray-500 leading-relaxed">
                      Time-honoured methods passed from one generation to
                      another.
                    </p>

                  </div>


                  {/* CARD 2 */}
                  <div
                    className="rounded-3xl p-5 sm:p-6 min-w-0"
                    style={{
                      background:
                        'linear-gradient(135deg, #DCCEF8, #EEE8FC)',
                    }}
                  >

                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4"
                      style={{
                        background: 'rgba(255,255,255,0.75)',
                      }}
                    >
                      🧵
                    </div>

                    <h3
                      className="font-bold text-gray-800 mb-2"
                      style={{
                        fontFamily: 'Playfair Display, serif',
                      }}
                    >
                      Generational Skills
                    </h3>

                    <p className="text-sm text-gray-500 leading-relaxed">
                      Celebrating knowledge and craftsmanship built over
                      generations.
                    </p>

                  </div>


                  {/* CARD 3 */}
                  <div
                    className="rounded-3xl p-5 sm:p-6 min-w-0"
                    style={{
                      background:
                        'linear-gradient(135deg, #FCEAF2, #F8D7E8)',
                    }}
                  >

                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4"
                      style={{
                        background: 'rgba(255,255,255,0.75)',
                      }}
                    >
                      🌿
                    </div>

                    <h3
                      className="font-bold text-gray-800 mb-2"
                      style={{
                        fontFamily: 'Playfair Display, serif',
                      }}
                    >
                      Sustainable Craft
                    </h3>

                    <p className="text-sm text-gray-500 leading-relaxed">
                      Supporting handmade practices that value materials,
                      people and the environment.
                    </p>

                  </div>


                  {/* CARD 4 */}
                  <div
                    className="rounded-3xl p-5 sm:p-6 min-w-0"
                    style={{
                      background:
                        'linear-gradient(135deg, #EEE8FC, #DCCEF8)',
                    }}
                  >

                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4"
                      style={{
                        background: 'rgba(255,255,255,0.75)',
                      }}
                    >
                      ❤️
                    </div>

                    <h3
                      className="font-bold text-gray-800 mb-2"
                      style={{
                        fontFamily: 'Playfair Display, serif',
                      }}
                    >
                      Every Purchase Matters
                    </h3>

                    <p className="text-sm text-gray-500 leading-relaxed">
                      Each purchase contributes to keeping local
                      craftsmanship visible and valued.
                    </p>

                  </div>

                </div>


                {/* QUOTE */}
                <div
                  className="mt-5 rounded-2xl px-5 py-4 flex items-center gap-4"
                  style={{
                    background: 'rgba(255,255,255,0.72)',
                    border: '1px solid rgba(239,164,196,0.25)',
                  }}
                >

                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{
                      background:
                        'linear-gradient(135deg, #EFA4C4, #DCCEF8)',
                    }}
                  >
                    ✨
                  </div>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    <span className="font-semibold text-gray-800">
                      Handmade is more than a product.
                    </span>{' '}
                    It is culture, skill and a story worth preserving.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =========================================================
          TESTIMONIALS
      ========================================================= */}
      <section className="w-full py-20 px-5 sm:px-6 lg:px-8">

        <div className="w-full max-w-7xl mx-auto">

          <div className="text-center mb-12">

            <span
              className="text-sm font-semibold uppercase tracking-widest"
              style={{
                color: '#EFA4C4',
              }}
            >
              What Our Community Says
            </span>

            <h2
              className="text-4xl md:text-5xl font-bold text-gray-800 mt-2"
              style={{
                fontFamily: 'Playfair Display, serif',
              }}
            >
              Customer Testimonials
            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {reviews.map((r) => (
              <div
                key={r.id}
                className="glass rounded-3xl p-6 hover-lift relative min-w-0"
              >

                <div
                  className="absolute top-4 right-6 text-5xl opacity-10 font-bold"
                  style={{
                    fontFamily: 'Playfair Display, serif',
                    color: '#EFA4C4',
                  }}
                >
                  "
                </div>

                <div className="flex items-center gap-3 mb-4">

                  <img
                    src={r.avatar}
                    alt={r.user}
                    className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                    style={{
                      border: '2px solid #EFA4C4',
                    }}
                  />

                  <div className="min-w-0">

                    <p className="font-semibold text-gray-800 text-sm">
                      {r.user}
                    </p>

                    <div className="flex items-center gap-1">

                      <span className="stars text-xs">
                        {'★'.repeat(r.rating)}
                      </span>

                      <span className="text-xs text-gray-400">
                        {r.date}
                      </span>

                    </div>

                  </div>

                </div>

                <p className="text-sm text-gray-600 leading-relaxed italic">
                  "{r.comment}"
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================= */}
      <section
        className="w-full py-20 px-5 sm:px-6 lg:px-8 text-center overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #EFA4C4, #DCCEF8)',
        }}
      >

        <div className="w-full max-w-2xl mx-auto">

          <h2
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
            style={{
              fontFamily: 'Playfair Display, serif',
            }}
          >
            Join the Craft Revolution
          </h2>

          <p className="text-gray-700 mb-8 text-lg">
            Every purchase is a vote for authentic craftsmanship and the
            artisan behind it.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">

            <button
              type="button"
              onClick={() => navigate('login')}
              className="btn-primary text-base px-8 py-3"
              style={{
                background:
                  'linear-gradient(135deg, #2D2D2D, #1a1520)',
                color: '#fff',
              }}
            >
              Start Shopping
            </button>


            {/* ONLY CHANGE MADE:
                Become an Artisan now opens Create Account
                instead of Login.
            */}
            <button
              type="button"
              onClick={() => navigate('create-account')}
              className="btn-secondary text-base px-8 py-3"
              style={{
                background: 'rgba(255,255,255,0.6)',
                borderColor: '#2D2D2D',
                color: '#2D2D2D',
              }}
            >
              Become an Artisan
            </button>

          </div>

        </div>

      </section>

    </div>
  )
}