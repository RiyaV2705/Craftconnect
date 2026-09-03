import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { useApp } from '../context/AppContext'
import type { User } from '../types'

type Step =
  | 'login'
  | 'forgot-mobile'
  | 'forgot-otp'
  | 'forgot-password'

const API_URL = 'http://localhost:5000/api/auth'

const passwordRules = {
  minLength: (password: string) => password.length >= 8,
  uppercase: (password: string) => /[A-Z]/.test(password),
  lowercase: (password: string) => /[a-z]/.test(password),
  number: (password: string) => /[0-9]/.test(password),
  special: (password: string) => /[^A-Za-z0-9]/.test(password),
}

export default function LoginPage() {
  const { login, navigate } = useApp()

  const [step, setStep] = useState<Step>('login')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [password, setPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [generatedOtp, setGeneratedOtp] = useState('')
  const [showOtpPopup, setShowOtpPopup] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const clearMessages = () => {
    setError('')
    setSuccess('')
  }

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return

    const next = [...otp]
    next[index] = value.slice(-1)
    setOtp(next)

    if (value && index < 5) {
      document
        .getElementById(`login-otp-${index + 1}`)
        ?.focus()
    }
  }

  const handleOtpKey = (
    index: number,
    event: KeyboardEvent
  ) => {
    if (
      event.key === 'Backspace' &&
      !otp[index] &&
      index > 0
    ) {
      document
        .getElementById(`login-otp-${index - 1}`)
        ?.focus()
    }
  }

  const sendOtp = async (
    purpose: 'login' | 'forgot-password' = 'forgot-password'
  ) => {
    if (!/^\d{10}$/.test(phone)) {
      setError('Please enter a valid 10-digit mobile number.')
      setSuccess('')
      return
    }

    clearMessages()
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/send-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mobile: phone,
          purpose,
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send OTP.')
      }

      // The backend generates the OTP. In development it returns the
      // same OTP so the existing popup can display it.
      setGeneratedOtp(String(data.otp || ''))
      setOtp(['', '', '', '', '', ''])
      setShowOtpPopup(true)
      setStep('forgot-otp')

      setSuccess('OTP generated successfully.')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to send OTP.'
      )
    } finally {
      setLoading(false)
    }
  }

  const verifyOtp = async (
    purpose: 'login' | 'forgot-password' = 'forgot-password'
  ) => {
    const enteredOtp = otp.join('')

    if (!/^\d{6}$/.test(enteredOtp)) {
      setError('Please enter the 6-digit OTP.')
      setSuccess('')
      return
    }

    clearMessages()
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/verify-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mobile: phone,
          otp: enteredOtp,
          purpose,
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'OTP verification failed.')
      }

      setShowOtpPopup(false)
      setGeneratedOtp('')

      setNewPassword('')
      setConfirmPassword('')
      setStep('forgot-password')

      setSuccess('OTP verified successfully.')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'OTP verification failed.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async () => {
    if (!/^\d{10}$/.test(phone)) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    if (!password) {
      setError('Please enter your password.')
      return
    }

    if (!passwordRules.minLength(password)) {
      setError('Password must be at least 8 characters.')
      return
    }

    if (!passwordRules.uppercase(password)) {
      setError(
        'Password must contain at least one uppercase letter.'
      )
      return
    }

    if (!passwordRules.lowercase(password)) {
      setError(
        'Password must contain at least one lowercase letter.'
      )
      return
    }

    if (!passwordRules.number(password)) {
      setError(
        'Password must contain at least one number.'
      )
      return
    }

    if (!passwordRules.special(password)) {
      setError(
        'Password must contain at least one special character.'
      )
      return
    }

    clearMessages()
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mobile: phone,
          password,
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Login failed.'
        )
      }

      localStorage.setItem(
        'craftconnect_token',
        data.token
      )

      const backendRole = data.user.role

      const frontendRole: User['role'] =
        backendRole === 'seller' || backendRole === 'artisan'
          ? 'seller'
          : backendRole === 'admin'
            ? 'admin'
            : 'customer'

      const user: User = {
        id: data.user.id || data.user.mobile,
        name: data.user.name,
        mobile: data.user.mobile,
        email: data.user.email || '',
        city: data.user.city,
        state: data.user.state,
        district: data.user.district || '',
        address: data.user.address || '',
        pincode: data.user.pincode || '',
        shopName: data.user.shopName || '',
        shopDescription: data.user.shopDescription || '',
        avatar: data.user.avatar || '',
        role: frontendRole,
      }

      login(user)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to log in.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleResetPassword = async () => {
    if (!passwordRules.minLength(newPassword)) {
      setError('Password must be at least 8 characters.')
      return
    }

    if (!passwordRules.uppercase(newPassword)) {
      setError(
        'Password must contain at least one uppercase letter.'
      )
      return
    }

    if (!passwordRules.lowercase(newPassword)) {
      setError(
        'Password must contain at least one lowercase letter.'
      )
      return
    }

    if (!passwordRules.number(newPassword)) {
      setError(
        'Password must contain at least one number.'
      )
      return
    }

    if (!passwordRules.special(newPassword)) {
      setError(
        'Password must contain at least one special character.'
      )
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    clearMessages()
    setLoading(true)

    try {
      const response = await fetch(
        `${API_URL}/reset-password`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            mobile: phone,
            newPassword,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Password reset failed.'
        )
      }

      setSuccess(
        'Password reset successfully. You can now log in.'
      )

      setPassword('')
      setOtp(['', '', '', '', '', ''])
      setNewPassword('')
      setConfirmPassword('')

      setTimeout(() => {
        setStep('login')
        setSuccess(
          'Password reset successfully. Please log in with your new password.'
        )
      }, 1000)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to reset password.'
      )
    } finally {
      setLoading(false)
    }
  }

  const passwordRequirements = (value: string) => (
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
        {[
          [
            passwordRules.minLength(value),
            '8 characters minimum',
          ],
          [
            passwordRules.uppercase(value),
            'One uppercase letter',
          ],
          [
            passwordRules.lowercase(value),
            'One lowercase letter',
          ],
          [
            passwordRules.number(value),
            'One number',
          ],
          [
            passwordRules.special(value),
            'One special symbol',
          ],
        ].map(([valid, label]) => (
          <div
            key={String(label)}
            className={`text-xs ${
              valid
                ? 'text-green-600'
                : 'text-gray-500'
            }`}
          >
            {valid ? '✓' : '○'} {String(label)}
          </div>
        ))}
      </div>
    </div>
  )

  const renderOtpInputs = () => (
    <div className="flex gap-2 justify-between">
      {otp.map((digit, index) => (
        <input
          key={index}
          id={`login-otp-${index}`}
          type="text"
          inputMode="numeric"
          maxLength={1}
          className="w-12 h-12 text-center text-lg font-bold rounded-xl outline-none transition-all"
          style={{
            border: digit
              ? '2px solid #EFA4C4'
              : '1.5px solid rgba(239,164,196,0.4)',
            background: digit
              ? 'rgba(239,164,196,0.1)'
              : 'rgba(255,255,255,0.8)',
            boxShadow: digit
              ? '0 0 0 3px rgba(239,164,196,0.2)'
              : 'none',
          }}
          value={digit}
          onChange={e =>
            handleOtpChange(index, e.target.value)
          }
          onKeyDown={e =>
            handleOtpKey(index, e)
          }
        />
      ))}
    </div>
  )

  return (
    <div
      className="min-h-screen flex page-enter"
      style={{
        background:
          'linear-gradient(135deg, #FFF8F6, #F8D7E8, #DCCEF8)',
      }}
    >
      {/* Left side */}
      <div
        className="hidden lg:flex flex-1 items-center justify-center relative overflow-hidden p-12"
        style={{
          background:
            'linear-gradient(160deg, #F8D7E8, #DCCEF8)',
        }}
      >
        <div
          className="absolute top-[-10%] right-[-10%] w-80 h-80 opacity-30 blob"
          style={{
            background:
              'linear-gradient(135deg, #EFA4C4, #fff)',
          }}
        />

        <div
          className="absolute bottom-10 left-10 w-48 h-48 opacity-20 blob"
          style={{ background: '#EFA4C4' }}
        />

        <div className="relative z-10 text-center max-w-md">
          <div className="grid grid-cols-2 gap-4 mb-8">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=280&h=320&fit=crop&auto=format"
              alt="Artisan"
              className="rounded-3xl w-full h-48 object-cover"
            />

            <img
              src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=280&h=320&fit=crop&auto=format"
              alt="Pottery"
              className="rounded-3xl w-full h-48 object-cover mt-6"
            />

            <img
              src="https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=280&h=320&fit=crop&auto=format"
              alt="Painting"
              className="rounded-3xl w-full h-48 object-cover"
            />

            <img
              src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=280&h=320&fit=crop&auto=format"
              alt="Jewellery"
              className="rounded-3xl w-full h-48 object-cover mt-6"
            />
          </div>

          <h2
            className="text-3xl font-bold text-gray-800"
            style={{
              fontFamily: 'Playfair Display, serif',
            }}
          >
            Discover Authentic Crafts
          </h2>

          <p className="text-gray-600 mt-2">
            Join thousands who shop meaningful,
            handmade products that change lives.
          </p>
        </div>
      </div>

      {/* Right side */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">

          {/* Logo */}
          <button
            onClick={() => navigate('landing')}
            className="flex items-center gap-2 mb-8"
          >
            <img
              src="/images/codemorphix-logo.jpg"
              alt="Code Morphix"
              className="w-10 h-10 rounded-full object-cover"
            />

            <span
              className="font-bold text-xl text-gray-800"
              style={{
                fontFamily: 'Playfair Display, serif',
              }}
            >
              CraftConnect
            </span>
          </button>

          <div
            className="glass rounded-3xl p-8"
            style={{
              boxShadow:
                '0 20px 60px rgba(239,164,196,0.2)',
            }}
          >
            {/* Normal Login */}
            {step === 'login' && (
              <>
                <h2
                  className="text-2xl font-bold text-gray-800 mb-1"
                  style={{
                    fontFamily: 'Playfair Display, serif',
                  }}
                >
                  Welcome Back
                </h2>

                <p className="text-sm text-gray-500 mb-6">
                  Enter your mobile number and password to log in.
                </p>

                <div className="space-y-4">
                  {/* Mobile Number */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Mobile Number
                    </label>

                    <div className="flex gap-2">
                      <div
                        className="flex items-center px-3 rounded-xl text-sm text-gray-600 bg-white border font-medium"
                        style={{
                          border:
                            '1.5px solid rgba(239,164,196,0.4)',
                        }}
                      >
                        🇮🇳 +91
                      </div>

                      <input
                        type="tel"
                        maxLength={10}
                        className="input-field flex-1"
                        placeholder="98765 43210"
                        value={phone}
                        onChange={e =>
                          setPhone(
                            e.target.value.replace(/\D/g, '')
                          )
                        }
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Password
                    </label>

                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className="input-field pr-12"
                        placeholder="Enter your password"
                        value={password}
                        onChange={e =>
                          setPassword(e.target.value)
                        }
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            handleLogin()
                          }
                        }}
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

                  {passwordRequirements(password)}

                  {error && (
                    <p className="text-xs text-red-500">
                      {error}
                    </p>
                  )}

                  {success && (
                    <p className="text-xs text-green-600">
                      {success}
                    </p>
                  )}

                  <button
                    className="btn-primary w-full py-3"
                    onClick={handleLogin}
                    disabled={loading}
                  >
                    {loading
                      ? 'Logging in…'
                      : 'Login'}
                  </button>

                  <button
                    className="w-full text-xs text-pink-500 hover:underline text-center block"
                    onClick={() => {
                      setStep('forgot-mobile')
                      clearMessages()
                    }}
                  >
                    Forgot Password?
                  </button>
                </div>
              </>
            )}

            {/* Forgot Password - Mobile */}
            {step === 'forgot-mobile' && (
              <div className="space-y-4">
                <h2
                  className="text-2xl font-bold text-gray-800"
                  style={{
                    fontFamily: 'Playfair Display, serif',
                  }}
                >
                  Forgot Password?
                </h2>

                <p className="text-sm text-gray-500">
                  Enter the mobile number linked to your account.
                </p>

                <input
                  type="tel"
                  maxLength={10}
                  className="input-field"
                  placeholder="98765 43210"
                  value={phone}
                  onChange={e =>
                    setPhone(
                      e.target.value.replace(/\D/g, '')
                    )
                  }
                />

                {error && (
                  <p className="text-xs text-red-500">
                    {error}
                  </p>
                )}

                <button
                  className="btn-primary w-full py-3"
                  onClick={() =>
                    sendOtp('forgot-password')
                  }
                  disabled={loading}
                >
                  {loading
                    ? 'Sending OTP…'
                    : 'Send Reset OTP'}
                </button>

                <button
                  className="w-full text-center text-xs text-gray-500 hover:text-pink-500"
                  onClick={() => {
                    setStep('login')
                    clearMessages()
                  }}
                >
                  ← Back to Login
                </button>
              </div>
            )}

            {/* Forgot Password - OTP */}
            {step === 'forgot-otp' && (
              <div className="space-y-4">
                <h2
                  className="text-2xl font-bold text-gray-800"
                  style={{
                    fontFamily: 'Playfair Display, serif',
                  }}
                >
                  Verify Reset OTP
                </h2>

                <p className="text-sm text-gray-500">
                  Enter the 6-digit OTP for +91 {phone}.
                </p>

                {renderOtpInputs()}

                {error && (
                  <p className="text-xs text-red-500">
                    {error}
                  </p>
                )}

                {success && (
                  <p className="text-xs text-green-600">
                    {success}
                  </p>
                )}

                <button
                  className="btn-primary w-full py-3"
                  onClick={() =>
                    verifyOtp('forgot-password')
                  }
                  disabled={loading}
                >
                  {loading
                    ? 'Verifying…'
                    : 'Verify OTP'}
                </button>

                <button
                  className="w-full text-center text-xs text-gray-500 hover:text-pink-500"
                  onClick={() => {
                    setStep('forgot-mobile')
                    setOtp(['', '', '', '', '', ''])
                    setGeneratedOtp('')
                    setShowOtpPopup(false)
                    clearMessages()
                  }}
                >
                  ← Change mobile number
                </button>
              </div>
            )}

            {/* Forgot Password - New Password */}
            {step === 'forgot-password' && (
              <div className="space-y-4">
                <h2
                  className="text-2xl font-bold text-gray-800"
                  style={{
                    fontFamily: 'Playfair Display, serif',
                  }}
                >
                  Create New Password
                </h2>

                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    className="input-field pr-12"
                    placeholder="New password"
                    value={newPassword}
                    onChange={e =>
                      setNewPassword(e.target.value)
                    }
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-pink-500"
                    onClick={() => setShowNewPassword(prev => !prev)}
                    aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                  >
                    {showNewPassword ? '🙈' : '👁'}
                  </button>
                </div>

                {passwordRequirements(newPassword)}

                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    className="input-field pr-12"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={e =>
                      setConfirmPassword(e.target.value)
                    }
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

                {error && (
                  <p className="text-xs text-red-500">
                    {error}
                  </p>
                )}

                {success && (
                  <p className="text-xs text-green-600">
                    {success}
                  </p>
                )}

                <button
                  className="btn-primary w-full py-3"
                  onClick={handleResetPassword}
                  disabled={loading}
                >
                  {loading
                    ? 'Updating Password…'
                    : 'Update Password'}
                </button>
              </div>
            )}

            {/* Create account */}
            <div
              className="text-center mt-5 pt-5"
              style={{
                borderTop:
                  '1px solid rgba(239,164,196,0.25)',
              }}
            >
              <span className="text-sm text-gray-500">
                Don't have an account?{' '}

                <button
                  className="font-semibold hover:underline"
                  style={{ color: '#EFA4C4' }}
                  onClick={() =>
                    navigate('create-account')
                  }
                >
                  Create Account
                </button>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating OTP popup - does NOT replace or move the login page */}
      {showOtpPopup &&
        generatedOtp &&
        step === 'forgot-otp' && (
          <div
            className="fixed bottom-6 right-6 z-[9999] w-[min(360px,calc(100vw-32px))]"
            role="status"
            aria-live="polite"
          >
            <div
              className="rounded-2xl p-5 bg-white border shadow-2xl"
              style={{
                borderColor: 'rgba(239,164,196,0.45)',
                boxShadow: '0 18px 45px rgba(40, 25, 45, 0.20)',
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xl shrink-0"
                    style={{ background: 'rgba(239,164,196,0.22)' }}
                  >
                    🔐
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Your OTP</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Your development OTP has been generated on the frontend.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowOtpPopup(false)}
                  className="text-gray-400 hover:text-gray-700 text-lg leading-none"
                  aria-label="Close OTP message"
                >
                  ×
                </button>
              </div>

              <div
                className="mt-4 rounded-xl py-3 text-center text-2xl font-bold tracking-[0.45em]"
                style={{
                  background: 'rgba(239,164,196,0.12)',
                  color: '#25283A',
                  border: '1px solid rgba(239,164,196,0.30)',
                }}
              >
                {generatedOtp}
              </div>

              <p className="text-xs text-gray-500 text-center mt-3">
                Enter this 6-digit code in the OTP boxes on the page.
              </p>
            </div>
          </div>
        )}
    </div>
  )
}