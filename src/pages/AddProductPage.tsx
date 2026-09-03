import { useState } from 'react'
import { useApp } from '../context/AppContext'

const API_URL = 'http://localhost:5000/api/products'

const categories = [
  'Paintings',
  'Pottery',
  'Candles',
  'Greeting Cards',
  'Handmade Bags',
  'Jewellery',
  'Home Decor',
  'Wooden Crafts',
  'Embroidery',
  'Textiles',
  'Eco-Friendly',
  'Home & Kitchen',
  'Accessories',
  'Toys & Dolls',
  'Festive Decor',
  'Stationery',
]

export default function AddProductPage() {
  const { user, navigate } = useApp()

  const [form, setForm] = useState({
    name: '',
    category: 'Paintings',
    price: '',
    originalPrice: '',
    image: '',
    description: '',
    materials: '',
    tags: '',
    artisanLocation: user ? `${user.city}, ${user.state}` : '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const updateField =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      setForm(prev => ({
        ...prev,
        [key]: e.target.value,
      }))
    }

  const handleSubmit = async () => {
    if (!user) {
      setError('Please log in before adding a product.')
      return
    }

    if (!form.name.trim()) {
      setError('Product name is required.')
      return
    }

    if (!form.category) {
      setError('Please select a category.')
      return
    }

    const price = Number(form.price)
    const originalPrice = Number(form.originalPrice)

    if (!price || price <= 0) {
      setError('Enter a valid product price.')
      return
    }

    if (!originalPrice || originalPrice <= 0) {
      setError('Enter a valid original price.')
      return
    }

    if (!form.image.trim()) {
      setError('Product image URL is required.')
      return
    }

    setError('')
    setSuccess('')
    setLoading(true)

    const discount =
      originalPrice > price
        ? Math.round(((originalPrice - price) / originalPrice) * 100)
        : 0

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          category: form.category,
          artisanId: user.mobile,
          artisanName: user.name,
          shopName: user.shopName || user.name,
          artisanAvatar: user.avatar || '',
          artisanLocation: form.artisanLocation.trim() || `${user.city}, ${user.state}`,
          distance: '',
          price,
          originalPrice,
          discount,
          image: form.image.trim(),
          images: [form.image.trim()],
          description: form.description.trim(),
          materials: form.materials
            .split(',')
            .map(item => item.trim())
            .filter(Boolean),
          verified: false,
          bestSelling: false,
          handmadeCertified: true,
          inStock: true,
          tags: form.tags
            .split(',')
            .map(item => item.trim())
            .filter(Boolean),
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Unable to create product.'
        )
      }

      setSuccess(
        'Product added successfully! Returning to Seller Dashboard…'
      )

      setForm({
        name: '',
        category: 'Paintings',
        price: '',
        originalPrice: '',
        image: '',
        description: '',
        materials: '',
        tags: '',
        artisanLocation: user ? `${user.city}, ${user.state}` : '',
      })

      setTimeout(() => {
        navigate('seller-dashboard')
      }, 1200)
    } catch (err) {
      console.error('Add product error:', err)

      setError(
        err instanceof Error
          ? err.message
          : 'Unable to add product.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen py-10 px-4 page-enter"
      style={{
        background:
          'linear-gradient(135deg, #FFF8F6, #F8D7E8, #DCCEF8)',
      }}
    >
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate(user?.role === 'seller' ? 'seller-dashboard' : 'dashboard')}
          className="text-sm text-gray-500 hover:text-pink-500 mb-6 cursor-pointer"
        >
          ← Back to {user?.role === 'seller' ? 'Seller Dashboard' : 'Dashboard'}
        </button>

        <div
          className="glass rounded-3xl p-8"
          style={{
            boxShadow:
              '0 20px 60px rgba(239,164,196,0.2)',
          }}
        >
          <h1
            className="text-3xl font-bold text-gray-800"
            style={{
              fontFamily: 'Playfair Display, serif',
            }}
          >
            Add Your Product
          </h1>

          <p className="text-sm text-gray-500 mt-2 mb-8">
            Add a handmade product and it will be stored in
            MongoDB and shown in the marketplace.
          </p>

          <div className="space-y-5">
            {/* Product name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Product Name *
              </label>

              <input
                className="input-field"
                placeholder="Handmade Sunset Painting"
                value={form.name}
                onChange={updateField('name')}
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Category *
              </label>

              <select
                className="input-field select"
                value={form.category}
                onChange={updateField('category')}
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Prices */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Selling Price *
                </label>

                <input
                  type="number"
                  min="1"
                  className="input-field"
                  placeholder="1500"
                  value={form.price}
                  onChange={updateField('price')}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Original Price *
                </label>

                <input
                  type="number"
                  min="1"
                  className="input-field"
                  placeholder="1800"
                  value={form.originalPrice}
                  onChange={updateField('originalPrice')}
                />
              </div>
            </div>

            {/* Image */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Product Image URL *
              </label>

              <input
                className="input-field"
                placeholder="https://images.unsplash.com/..."
                value={form.image}
                onChange={updateField('image')}
              />

              <p className="text-xs text-gray-400 mt-1">
                For now, use an image URL. We can add real image uploads later.
              </p>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Artisan Location
              </label>

              <input
                className="input-field"
                placeholder="Bangalore, Karnataka"
                value={form.artisanLocation}
                onChange={updateField('artisanLocation')}
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Description
              </label>

              <textarea
                className="input-field min-h-32 resize-y"
                placeholder="Tell customers about your handmade product..."
                value={form.description}
                onChange={updateField('description')}
              />
            </div>

            {/* Materials */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Materials
              </label>

              <input
                className="input-field"
                placeholder="Canvas, Acrylic Paint, Wood"
                value={form.materials}
                onChange={updateField('materials')}
              />

              <p className="text-xs text-gray-400 mt-1">
                Separate materials with commas.
              </p>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Tags
              </label>

              <input
                className="input-field"
                placeholder="handmade, painting, traditional"
                value={form.tags}
                onChange={updateField('tags')}
              />

              <p className="text-xs text-gray-400 mt-1">
                Separate tags with commas.
              </p>
            </div>
          </div>

          {error && (
            <div
              className="mt-5 px-4 py-3 rounded-xl text-sm text-red-700"
              style={{
                background: 'rgba(255,100,100,0.1)',
                border:
                  '1px solid rgba(255,100,100,0.2)',
              }}
            >
              {error}
            </div>
          )}

          {success && (
            <div
              className="mt-5 px-4 py-3 rounded-xl text-sm text-green-700"
              style={{
                background: 'rgba(34,197,94,0.1)',
                border:
                  '1px solid rgba(34,197,94,0.2)',
              }}
            >
              {success}
            </div>
          )}

          <button
            className="btn-primary w-full py-3 mt-6"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Adding Product…' : 'Add Product'}
          </button>
        </div>
      </div>
    </div>
  )
}