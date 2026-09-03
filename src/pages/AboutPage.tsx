import { useApp } from '../context/AppContext'

export default function AboutPage() {
  const { navigate } = useApp()

  // Start Shopping -> Login page
  // From Login page, existing users can log in
  // and new users can click Create Account.
  const handleStartShopping = () => {
    navigate('login')
  }

  // Become an Artisan -> Create Account directly
  const handleBecomeArtisan = () => {
    navigate('create-account')
  }

  return (
    <main className="min-h-screen bg-[#fff8f6] text-[#202030]">

      {/* HERO */}
      <section
        className="w-full px-6 py-24 text-center"
        style={{
          background:
            'linear-gradient(135deg, #efa4c4 0%, #e8d0f4 100%)',
        }}
      >
        <div className="mx-auto max-w-5xl">

          <h1
            className="mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(42px, 6vw, 72px)',
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            Join the Craft Revolution
          </h1>

          <p
            className="mx-auto mb-12 max-w-4xl"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 'clamp(20px, 2.5vw, 28px)',
              lineHeight: 1.5,
            }}
          >
            Every purchase is a vote for authentic craftsmanship and the
            artisan behind it.
          </p>

          <div className="flex flex-wrap justify-center gap-6">

            {/* START SHOPPING */}
            <button
              type="button"
              onClick={handleStartShopping}
              style={{
                background:
                  'linear-gradient(135deg, rgb(45, 45, 45), rgb(26, 21, 32))',
                color: 'white',
                border: 'none',
                borderRadius: '14px',
                padding: '16px 40px',
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: '18px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              Start Shopping
            </button>

            {/* BECOME AN ARTISAN */}
            <button
              type="button"
              onClick={handleBecomeArtisan}
              style={{
                background: 'rgba(255, 255, 255, 0.6)',
                border: '1.5px solid rgb(45, 45, 45)',
                color: 'rgb(45, 45, 45)',
                borderRadius: '14px',
                padding: '16px 40px',
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: '18px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              Become an Artisan
            </button>

          </div>
        </div>
      </section>

      {/* MISSION / VISION */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">

          {/* MISSION */}
          <div
            className="rounded-3xl bg-white p-10"
            style={{
              border: '1px solid #f3d5e4',
              boxShadow: '0 15px 40px rgba(220, 150, 185, 0.12)',
            }}
          >
            <div
              className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl text-4xl"
              style={{
                background:
                  'linear-gradient(135deg, #efa4c4, #dcc7f5)',
              }}
            >
              🎯
            </div>

            <h2
              className="mb-5"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '36px',
                fontWeight: 700,
              }}
            >
              Our Mission
            </h2>

            <p
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: '17px',
                lineHeight: 1.8,
                color: '#687085',
              }}
            >
              CraftConnect exists to create meaningful opportunities for
              artisans by connecting their handmade creations with people
              who value authentic craftsmanship. We believe every handmade
              product carries the skill, effort, culture, and story of the
              person who created it.
            </p>
          </div>

          {/* VISION */}
          <div
            className="rounded-3xl bg-white p-10"
            style={{
              border: '1px solid #f3d5e4',
              boxShadow: '0 15px 40px rgba(220, 150, 185, 0.12)',
            }}
          >
            <div
              className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl text-4xl"
              style={{
                background:
                  'linear-gradient(135deg, #d8c5f5, #efa4c4)',
              }}
            >
              🔭
            </div>

            <h2
              className="mb-5"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '36px',
                fontWeight: 700,
              }}
            >
              Our Vision
            </h2>

            <p
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: '17px',
                lineHeight: 1.8,
                color: '#687085',
              }}
            >
              We envision a world where artisans can build sustainable
              livelihoods through their creativity, traditional skills are
              preserved for future generations, and customers can discover
              unique handmade products while knowing the story behind them.
            </p>
          </div>

        </div>
      </section>

      {/* VALUES */}
      <section
        className="px-6 py-24"
        style={{
          background:
            'linear-gradient(135deg, #f7d5e5 0%, #e5d3f2 100%)',
        }}
      >
        <div className="mx-auto max-w-7xl text-center">

          <h2
            className="mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(36px, 5vw, 52px)',
              fontWeight: 700,
            }}
          >
            What We Believe In
          </h2>

          <p
            className="mx-auto mb-14 max-w-3xl"
            style={{
              fontFamily: "'Poppins', sans-serif",
              color: '#394055',
              fontSize: '18px',
              lineHeight: 1.7,
            }}
          >
            CraftConnect is built around people, creativity, tradition,
            and the belief that handmade work deserves to be seen and valued.
          </p>

          <div className="grid gap-8 md:grid-cols-3">

            {/* VALUE 1 */}
            <div
              className="rounded-3xl bg-white p-8"
              style={{
                boxShadow: '0 15px 35px rgba(0,0,0,0.08)',
              }}
            >
              <div className="mb-5 text-5xl">❤️</div>

              <h3
                className="mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '28px',
                  fontWeight: 700,
                }}
              >
                Artisan First
              </h3>

              <p
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: '#687085',
                  lineHeight: 1.7,
                }}
              >
                We put artisans and their stories at the heart of the
                marketplace.
              </p>
            </div>

            {/* VALUE 2 */}
            <div
              className="rounded-3xl bg-white p-8"
              style={{
                boxShadow: '0 15px 35px rgba(0,0,0,0.08)',
              }}
            >
              <div className="mb-5 text-5xl">🧵</div>

              <h3
                className="mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '28px',
                  fontWeight: 700,
                }}
              >
                Authentic Craft
              </h3>

              <p
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: '#687085',
                  lineHeight: 1.7,
                }}
              >
                We celebrate genuine handmade products and traditional
                craftsmanship.
              </p>
            </div>

            {/* VALUE 3 */}
            <div
              className="rounded-3xl bg-white p-8"
              style={{
                boxShadow: '0 15px 35px rgba(0,0,0,0.08)',
              }}
            >
              <div className="mb-5 text-5xl">🌱</div>

              <h3
                className="mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '28px',
                  fontWeight: 700,
                }}
              >
                Sustainable Future
              </h3>

              <p
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: '#687085',
                  lineHeight: 1.7,
                }}
              >
                We want craftsmanship and artisan livelihoods to thrive
                for generations.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FROM HANDS TO HOMES */}
      <section
        className="px-6 py-24"
        style={{
          background:
            'linear-gradient(135deg, #fff8f6 0%, #f1e4f8 100%)',
        }}
      >
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-16 max-w-4xl text-center">

            <p
              className="mb-4"
              style={{
                fontFamily: "'Poppins', sans-serif",
                color: '#c85d91',
                fontSize: '15px',
                fontWeight: 700,
                letterSpacing: '3px',
                textTransform: 'uppercase',
              }}
            >
              The Journey of a Craft
            </p>

            <h2
              className="mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(38px, 5vw, 58px)',
                fontWeight: 700,
                lineHeight: 1.15,
              }}
            >
              From Hands
              <span style={{ color: '#df82ad' }}> → </span>
              To Homes
            </h2>

            <p
              style={{
                fontFamily: "'Poppins', sans-serif",
                color: '#687085',
                fontSize: '18px',
                lineHeight: 1.8,
              }}
            >
              Every handmade creation has a journey. CraftConnect brings
              together the people, traditions and stories that make each
              creation meaningful.
            </p>

          </div>

          {/* JOURNEY CARDS */}
          <div className="grid gap-6 md:grid-cols-4">

            {/* STEP 1 */}
            <div
              className="relative rounded-3xl bg-white p-8"
              style={{
                border: '1px solid #f1d7e5',
                boxShadow: '0 15px 35px rgba(220, 150, 185, 0.12)',
              }}
            >
              <div
                className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl"
                style={{
                  background: '#f8dcec',
                }}
              >
                💡
              </div>

              <p
                className="mb-3"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: '#df82ad',
                  fontSize: '14px',
                  fontWeight: 700,
                  letterSpacing: '1px',
                }}
              >
                01
              </p>

              <h3
                className="mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '27px',
                  fontWeight: 700,
                }}
              >
                The Idea
              </h3>

              <p
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: '#687085',
                  lineHeight: 1.7,
                }}
              >
                A craft begins with an idea inspired by culture, nature,
                imagination and the maker's own creativity.
              </p>
            </div>

            {/* STEP 2 */}
            <div
              className="relative rounded-3xl bg-white p-8"
              style={{
                border: '1px solid #e2d6f1',
                boxShadow: '0 15px 35px rgba(190, 160, 220, 0.12)',
              }}
            >
              <div
                className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl"
                style={{
                  background: '#e5d8f7',
                }}
              >
                👐
              </div>

              <p
                className="mb-3"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: '#a17ac5',
                  fontSize: '14px',
                  fontWeight: 700,
                  letterSpacing: '1px',
                }}
              >
                02
              </p>

              <h3
                className="mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '27px',
                  fontWeight: 700,
                }}
              >
                The Making
              </h3>

              <p
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: '#687085',
                  lineHeight: 1.7,
                }}
              >
                Traditional techniques, patience and countless hours turn
                an idea into something carefully made by hand.
              </p>
            </div>

            {/* STEP 3 */}
            <div
              className="relative rounded-3xl bg-white p-8"
              style={{
                border: '1px solid #f1d7e5',
                boxShadow: '0 15px 35px rgba(220, 150, 185, 0.12)',
              }}
            >
              <div
                className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl"
                style={{
                  background: '#f8dcec',
                }}
              >
                🤝
              </div>

              <p
                className="mb-3"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: '#df82ad',
                  fontSize: '14px',
                  fontWeight: 700,
                  letterSpacing: '1px',
                }}
              >
                03
              </p>

              <h3
                className="mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '27px',
                  fontWeight: 700,
                }}
              >
                The Connection
              </h3>

              <p
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: '#687085',
                  lineHeight: 1.7,
                }}
              >
                CraftConnect gives makers a digital space to showcase
                their work and connect with people beyond local markets.
              </p>
            </div>

            {/* STEP 4 */}
            <div
              className="relative rounded-3xl bg-white p-8"
              style={{
                border: '1px solid #e2d6f1',
                boxShadow: '0 15px 35px rgba(190, 160, 220, 0.12)',
              }}
            >
              <div
                className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl"
                style={{
                  background: '#e5d8f7',
                }}
              >
                🏡
              </div>

              <p
                className="mb-3"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: '#a17ac5',
                  fontSize: '14px',
                  fontWeight: 700,
                  letterSpacing: '1px',
                }}
              >
                04
              </p>

              <h3
                className="mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '27px',
                  fontWeight: 700,
                }}
              >
                The New Home
              </h3>

              <p
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: '#687085',
                  lineHeight: 1.7,
                }}
              >
                A customer discovers the craft, gives it a place in their
                home and becomes part of its story.
              </p>
            </div>

          </div>

          {/* CLOSING MESSAGE */}
          <div
            className="mx-auto mt-12 max-w-5xl rounded-3xl p-8 text-center md:p-10"
            style={{
              background:
                'linear-gradient(135deg, #f7d9e8 0%, #e7daf5 100%)',
              border: '1px solid #ead1e6',
            }}
          >
            <div className="mb-4 text-4xl">✨</div>

            <h3
              className="mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(26px, 4vw, 36px)',
                fontWeight: 700,
              }}
            >
              A handmade product carries more than its purpose.
            </h3>

            <p
              style={{
                fontFamily: "'Poppins', sans-serif",
                color: '#687085',
                fontSize: '17px',
                lineHeight: 1.8,
              }}
            >
              It carries the maker's skill, creativity, culture and time —
              turning an everyday object into something with a story.
            </p>
          </div>

        </div>
      </section>

    </main>
  )
}