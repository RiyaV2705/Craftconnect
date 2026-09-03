import {
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
} from 'react'
import { useApp } from '../context/AppContext'

const indianStates = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Delhi',
  'Jammu & Kashmir',
  'Ladakh',
]

const AUTH_API_URL = 'http://localhost:5000/api/auth'

const passwordRules = {
  minLength: (password: string) => password.length >= 8,
  uppercase: (password: string) => /[A-Z]/.test(password),
  lowercase: (password: string) => /[a-z]/.test(password),
  number: (password: string) => /[0-9]/.test(password),
  special: (password: string) => /[^A-Za-z0-9]/.test(password),
}

type InputGroupProps = {
  label: string
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
} & InputHTMLAttributes<HTMLInputElement>

function InputGroup({
  label,
  value,
  onChange,
  ...props
}: InputGroupProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}
      </label>

      <input
        className="input-field"
        value={value}
        onChange={onChange}
        {...props}
      />
    </div>
  )
}

export default function CreateAccountPage() {
  const { login, navigate } = useApp()

  // Role: 'customer' or 'seller'
  const [role, setRole] = useState<'customer' | 'seller'>('customer')

  // Seller Onboarding Multi-Step (1: Account/Password, 2: Shop Details, 3: Success Confirmation)
  const [sellerStep, setSellerStep] = useState<1 | 2 | 3>(1)

  // Step 1: Account / Personal details
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Step 2: Shop Details & Location
  const [shopName, setShopName] = useState('')
  const [shopDescription, setShopDescription] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('Bengaluru')
  const [district, setDistrict] = useState('Bengaluru Urban')
  const [state, setState] = useState('Karnataka')
  const [pincode, setPincode] = useState('')

  // Feedback & Loading States
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const passwordStatus = [
    {
      label: '8 characters minimum',
      valid: passwordRules.minLength(password),
    },
    {
      label: 'One uppercase letter',
      valid: passwordRules.uppercase(password),
    },
    {
      label: 'One lowercase letter',
      valid: passwordRules.lowercase(password),
    },
    {
      label: 'One number',
      valid: passwordRules.number(password),
    },
    {
      label: 'One special symbol',
      valid: passwordRules.special(password),
    },
  ]

  const validateStep1 = () => {
    if (!name.trim()) {
      setError('Full name is required.')
      return false
    }

    if (!/^\d{10}$/.test(mobile)) {
      setError('Enter a valid 10-digit mobile number.')
      return false
    }

    if (!passwordRules.minLength(password)) {
      setError('Password must be at least 8 characters.')
      return false
    }

    if (!passwordRules.uppercase(password)) {
      setError('Password must contain at least one uppercase letter.')
      return false
    }

    if (!passwordRules.lowercase(password)) {
      setError('Password must contain at least one lowercase letter.')
      return false
    }

    if (!passwordRules.number(password)) {
      setError('Password must contain at least one number.')
      return false
    }

    if (!passwordRules.special(password)) {
      setError('Password must contain at least one special character.')
      return false
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return false
    }

    setError('')
    return true
  }

  // =========================================================
  // STEP 1 -> STEP 2 (Seller)
  // =========================================================
  const handleSellerStep1Continue = () => {
    if (!validateStep1()) return
    setSellerStep(2)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // =========================================================
  // STEP 2 -> REGISTER SELLER -> SUCCESS SCREEN ("Continue to Login →")
  // =========================================================
  const handleSellerRegister = async () => {
    if (!shopName.trim()) {
      setError('Shop Name is required.')
      return
    }

    if (!address.trim()) {
      setError('Shop address is required.')
      return
    }

    if (!city.trim() || !state.trim() || !pincode.trim()) {
      setError('City, State, and Pincode are required.')
      return
    }

    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${AUTH_API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          role: 'seller',
          name: name.trim(),
          mobile: mobile.trim(),
          password: password,
          shopName: shopName.trim(),
          shopDescription: shopDescription.trim(),
          address: address.trim(),
          city: city.trim(),
          district: district.trim() || city.trim(),
          state: state.trim(),
          pincode: pincode.trim(),
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to register seller account.')
      }

      // Transition to Success Step with "Continue to Login →"
      setSuccess('Seller account created successfully.')
      setSellerStep(3)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      console.error('Seller registration error:', err)
      setError(err instanceof Error ? err.message : 'Unable to complete seller registration.')
    } finally {
      setLoading(false)
    }
  }

  // =========================================================
  // CUSTOMER REGISTRATION
  // =========================================================
  const handleCustomerSubmit = async () => {
    if (!validateStep1()) return

    if (!city.trim() || !state.trim() || !pincode.trim()) {
      setError('Please fill in your location details.')
      return
    }

    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const response = await fetch(`${AUTH_API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          role: 'customer',
          name: name.trim(),
          mobile: mobile.trim(),
          password: password,
          address: address.trim(),
          city: city.trim(),
          state: state.trim(),
          pincode: pincode.trim(),
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Account creation failed.')
      }

      localStorage.setItem('craftconnect_token', data.token)

      login({
        id: data.user.id || mobile,
        name: data.user.name,
        mobile: data.user.mobile,
        email: data.user.email || '',
        city: data.user.city,
        state: data.user.state,
        avatar: data.user.avatar || '',
        role: 'customer',
      })
    } catch (err) {
      console.error('Customer registration error:', err)
      setError(err instanceof Error ? err.message : 'Unable to create your account.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-6 page-enter"
      style={{
        background: 'linear-gradient(135deg, #FFF8F6, #F8D7E8, #DCCEF8)',
      }}
    >
      <div className="w-full max-w-xl">

        {/* Logo */}
        <button
          onClick={() => navigate('landing')}
          className="flex items-center gap-2 mb-6 mx-auto cursor-pointer"
        >
          <img
            src="/images/codemorphix-logo.jpg"
            alt="Code Morphix"
            className="w-10 h-10 rounded-full object-cover shadow-sm"
          />
          <span
            className="font-bold text-2xl text-gray-800"
            style={{
              fontFamily: 'Playfair Display, serif',
            }}
          >
            CraftConnect
          </span>
        </button>

        {/* Card Container */}
        <div
          className="glass rounded-3xl p-6 sm:p-8"
          style={{
            boxShadow: '0 20px 60px rgba(239,164,196,0.2)',
          }}
        >
          {/* Header */}
          <div className="mb-6">
            <h2
              className="text-2xl sm:text-3xl font-bold text-gray-800 mb-1"
              style={{
                fontFamily: 'Playfair Display, serif',
              }}
            >
              {role === 'seller'
                ? sellerStep === 1
                  ? 'Seller Registration'
                  : sellerStep === 2
                  ? 'Tell Us About Your Shop'
                  : 'Account Created!'
                : 'Create Your Account'}
            </h2>

            <p className="text-sm text-gray-500">
              {role === 'seller'
                ? sellerStep === 1
                  ? 'Step 1: Set up your artisan seller login credentials'
                  : sellerStep === 2
                  ? 'Step 2: Enter your physical craft shop & location details'
                  : 'Your artisan store profile has been registered.'
                : 'Join CraftConnect and discover authentic handcrafted treasures.'}
            </p>

            {/* SELLER PROGRESS INDICATOR */}
            {role === 'seller' && sellerStep < 3 && (
              <div className="mt-5 pt-4 border-t border-pink-100">
                <div className="flex items-center justify-between text-xs font-semibold text-gray-600">
                  <div className={`flex items-center gap-1.5 ${sellerStep >= 1 ? 'text-pink-600' : ''}`}>
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] text-white ${sellerStep >= 1 ? 'bg-pink-500' : 'bg-gray-300'}`}>
                      {sellerStep > 1 ? '✓' : '1'}
                    </span>
                    <span>Account</span>
                  </div>

                  <div className={`h-0.5 flex-1 mx-3 ${sellerStep >= 2 ? 'bg-pink-400' : 'bg-gray-200'}`} />

                  <div className={`flex items-center gap-1.5 ${sellerStep >= 2 ? 'text-pink-600' : ''}`}>
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] text-white ${sellerStep >= 2 ? 'bg-pink-500' : 'bg-gray-300'}`}>
                      2
                    </span>
                    <span>Shop Details</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* =========================================================
              STEP 1: ROLE SELECTION & ACCOUNT CREDENTIALS
          ========================================================= */}
          {sellerStep === 1 && (
            <div className="space-y-4">
              {/* Account Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  I want to join as *
                </label>

                <div className="grid grid-cols-2 gap-3">
                  {/* Customer */}
                  <button
                    type="button"
                    onClick={() => {
                      setRole('customer')
                      setError('')
                    }}
                    className="rounded-2xl p-4 text-left transition-all cursor-pointer"
                    style={{
                      background:
                        role === 'customer'
                          ? 'linear-gradient(135deg, #F8D7E8, #EFA4C4)'
                          : 'rgba(255,255,255,0.65)',
                      border:
                        role === 'customer'
                          ? '2px solid #EFA4C4'
                          : '1.5px solid rgba(239,164,196,0.3)',
                      boxShadow:
                        role === 'customer'
                          ? '0 8px 24px rgba(239,164,196,0.2)'
                          : 'none',
                    }}
                  >
                    <div className="text-2xl mb-1">🛍️</div>
                    <p className="font-bold text-gray-800 text-sm">Customer</p>
                    <p className="text-xs text-gray-500 mt-1">Shop handmade products</p>
                  </button>

                  {/* Seller */}
                  <button
                    type="button"
                    onClick={() => {
                      setRole('seller')
                      setError('')
                    }}
                    className="rounded-2xl p-4 text-left transition-all cursor-pointer"
                    style={{
                      background:
                        role === 'seller'
                          ? 'linear-gradient(135deg, #DCCEF8, #c5b8f2)'
                          : 'rgba(255,255,255,0.65)',
                      border:
                        role === 'seller'
                          ? '2px solid #b7a4ea'
                          : '1.5px solid rgba(220,206,248,0.5)',
                      boxShadow:
                        role === 'seller'
                          ? '0 8px 24px rgba(220,206,248,0.3)'
                          : 'none',
                    }}
                  >
                    <div className="text-2xl mb-1">🧑‍🎨</div>
                    <p className="font-bold text-gray-800 text-sm">Seller</p>
                    <p className="text-xs text-gray-500 mt-1">Sell your handmade products</p>
                  </button>
                </div>
              </div>

              {/* Personal Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <InputGroup
                  label="Full Name *"
                  id="name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Your full name"
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Mobile Number *
                  </label>
                  <div className="flex gap-2">
                    <div
                      className="flex items-center px-3 rounded-xl text-sm text-gray-600 bg-white border font-medium flex-shrink-0"
                      style={{ border: '1.5px solid rgba(239,164,196,0.4)' }}
                    >
                      🇮🇳 +91
                    </div>
                    <input
                      type="tel"
                      maxLength={10}
                      className="input-field flex-1"
                      placeholder="98765 43210"
                      value={mobile}
                      onChange={e => {
                        setMobile(e.target.value.replace(/\D/g, ''))
                        setError('')
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Password & Confirm Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Password *
                  </label>
                  <div className="relative">
                    <input
                      className="input-field pr-12"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a strong password"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-pink-500"
                      onClick={() => setShowPassword(prev => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? '🙈' : '👁'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <input
                      className="input-field pr-12"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Repeat password"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-pink-500"
                      onClick={() => setShowConfirmPassword(prev => !prev)}
                      aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    >
                      {showConfirmPassword ? '🙈' : '👁'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Password requirements */}
              <div
                className="rounded-2xl p-4"
                style={{
                  background: 'rgba(255,255,255,0.55)',
                  border: '1px solid rgba(239,164,196,0.25)',
                }}
              >
                <p className="text-xs font-semibold text-gray-700 mb-2">
                  Password requirements
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {passwordStatus.map(rule => (
                    <div
                      key={rule.label}
                      className={`text-xs ${rule.valid ? 'text-green-600' : 'text-gray-500'}`}
                    >
                      {rule.valid ? '✓' : '○'} {rule.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Customer Address Fields */}
              {role === 'customer' && (
                <div className="space-y-4 pt-2">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full" style={{ borderTop: '1px solid rgba(239,164,196,0.3)' }} />
                    </div>
                    <div className="relative flex justify-center text-xs text-gray-400 bg-transparent">
                      <span className="px-3 bg-white/60 backdrop-blur-sm rounded-full">
                        Delivery Address
                      </span>
                    </div>
                  </div>

                  <InputGroup
                    label="Full Address"
                    id="address"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    placeholder="Building / Street / Area"
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <InputGroup
                      label="City *"
                      id="city"
                      value={city}
                      onChange={e => setCity(e.target.value)}
                      placeholder="Bengaluru"
                    />

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        State *
                      </label>
                      <select
                        className="input-field select cursor-pointer"
                        value={state}
                        onChange={e => setState(e.target.value)}
                      >
                        {indianStates.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="w-1/2 pr-2">
                    <InputGroup
                      label="Pincode *"
                      id="pincode"
                      value={pincode}
                      onChange={e => setPincode(e.target.value.replace(/\D/g, ''))}
                      placeholder="560001"
                      maxLength={6}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================================================
              STEP 2: SELLER & SHOP DETAILS
          ========================================================= */}
          {role === 'seller' && sellerStep === 2 && (
            <div className="space-y-4">
              <div className="p-3 bg-pink-50/70 rounded-2xl border border-pink-100 text-xs text-gray-600 mb-4">
                👋 <strong>{name}</strong> (+91 {mobile}) — Please enter your shop and physical artisan location.
              </div>

              <InputGroup
                label="Shop / Business Name *"
                id="shopName"
                value={shopName}
                onChange={e => setShopName(e.target.value)}
                placeholder="e.g. Riya's Handmade Studio"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Shop / Business Description
                </label>
                <textarea
                  className="input-field min-h-24 resize-y"
                  placeholder="Tell buyers about your handcrafted products, craft tradition, and artisan workshop..."
                  value={shopDescription}
                  onChange={e => setShopDescription(e.target.value)}
                />
              </div>

              <div className="relative pt-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full" style={{ borderTop: '1px solid rgba(239,164,196,0.3)' }} />
                </div>
                <div className="relative flex justify-center text-xs text-gray-400 bg-transparent">
                  <span className="px-3 bg-white/70 backdrop-blur-sm rounded-full font-medium">
                    📍 Shop Physical Location
                  </span>
                </div>
              </div>

              <InputGroup
                label="Shop Full Address *"
                id="address"
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="e.g. Poornapragna Layout, Uttarahalli"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputGroup
                  label="City *"
                  id="city"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  placeholder="Bengaluru"
                />

                <InputGroup
                  label="District *"
                  id="district"
                  value={district}
                  onChange={e => setDistrict(e.target.value)}
                  placeholder="Bengaluru Urban"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    State *
                  </label>
                  <select
                    className="input-field select cursor-pointer"
                    value={state}
                    onChange={e => setState(e.target.value)}
                  >
                    {indianStates.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <InputGroup
                  label="Pincode *"
                  id="pincode"
                  value={pincode}
                  onChange={e => setPincode(e.target.value.replace(/\D/g, ''))}
                  placeholder="560061"
                  maxLength={6}
                />
              </div>
            </div>
          )}

          {/* =========================================================
              STEP 3: SELLER REGISTRATION SUCCESS -> CONTINUE TO LOGIN
          ========================================================= */}
          {role === 'seller' && sellerStep === 3 && (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto shadow-sm">
                ✓
              </div>

              <h3
                className="text-2xl font-bold text-gray-800"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Seller account created successfully!
              </h3>

              <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                Welcome to CraftConnect, <strong>{name}</strong>! Your artisan business <strong>{shopName}</strong> in {city}, {state} is registered. Please log in to access your business management dashboard.
              </p>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => navigate('login')}
                  className="btn-primary px-8 py-3.5 text-base font-bold shadow-md hover-lift cursor-pointer"
                >
                  Continue to Login →
                </button>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div
              className="mt-4 px-4 py-3 rounded-xl text-sm text-red-700"
              style={{
                background: 'rgba(255,100,100,0.1)',
                border: '1px solid rgba(255,100,100,0.2)',
              }}
            >
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && sellerStep !== 3 && (
            <div
              className="mt-4 px-4 py-3 rounded-xl text-sm text-green-700"
              style={{
                background: 'rgba(34,197,94,0.1)',
                border: '1px solid rgba(34,197,94,0.25)',
              }}
            >
              {success}
            </div>
          )}

          {/* Action Buttons for Steps 1 & 2 */}
          {sellerStep < 3 && (
            <div className="mt-6 flex items-center gap-3">
              {role === 'seller' && sellerStep === 2 && (
                <button
                  type="button"
                  onClick={() => {
                    setError('')
                    setSellerStep(1)
                  }}
                  className="btn-secondary px-5 py-3 text-sm font-semibold cursor-pointer"
                >
                  ← Back
                </button>
              )}

              <button
                type="button"
                className="btn-primary flex-1 py-3 text-sm font-bold shadow-md cursor-pointer"
                disabled={loading}
                onClick={() => {
                  if (role === 'customer') {
                    handleCustomerSubmit()
                  } else if (sellerStep === 1) {
                    handleSellerStep1Continue()
                  } else {
                    handleSellerRegister()
                  }
                }}
              >
                {loading
                  ? 'Processing…'
                  : role === 'customer'
                  ? 'Create Customer Account'
                  : sellerStep === 1
                  ? 'Continue to Shop Details →'
                  : 'Create Seller Account'}
              </button>
            </div>
          )}

          {/* Login Link */}
          {sellerStep < 3 && (
            <div
              className="text-center mt-5 pt-5"
              style={{
                borderTop: '1px solid rgba(239,164,196,0.25)',
              }}
            >
              <span className="text-sm text-gray-500">
                Already have an account?{' '}
                <button
                  type="button"
                  className="font-semibold hover:underline cursor-pointer"
                  style={{ color: '#EFA4C4' }}
                  onClick={() => navigate('login')}
                >
                  Login
                </button>
              </span>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}