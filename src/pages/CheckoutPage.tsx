import { useState } from 'react'
import jsPDF from 'jspdf'
import { useApp } from '../context/AppContext'

type PaymentMethod = 'upi' | 'debit' | 'credit' | 'netbanking' | 'cod'

const orderStages = [
  { label: 'Order Confirmed', icon: '✅', done: true },
  { label: 'Packed', icon: '📦', done: true },
  { label: 'Shipped', icon: '🚚', done: false },
  { label: 'Out for Delivery', icon: '🛵', done: false },
  { label: 'Delivered', icon: '🏠', done: false },
]

export default function CheckoutPage() {
  const { cart, user, navigate, setOrderPlaced, orderPlaced, orderId } = useApp()

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi')
  const [upiId, setUpiId] = useState('')

  const [address, setAddress] = useState({
    name: user?.name || '',
    phone: user?.mobile || '',
    line1: '',
    city: user?.city || '',
    state: user?.state || '',
    pincode: '',
  })

  const [placing, setPlacing] = useState(false)

  const subtotal = cart.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  )

  const total = Math.round(subtotal * 1.18)

  const paymentMethodLabel = {
    upi: 'UPI',
    debit: 'Debit Card',
    credit: 'Credit Card',
    netbanking: 'Net Banking',
    cod: 'Cash on Delivery',
  }

  const handlePlaceOrder = () => {
    setPlacing(true)

    setTimeout(() => {
      setOrderPlaced(true)
      setPlacing(false)
    }, 1500)
  }

  const handleDownloadInvoice = () => {
    const pdf = new jsPDF()

    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()

    const pink = [239, 164, 196] as [number, number, number]
    const dark = [45, 45, 60] as [number, number, number]
    const gray = [105, 105, 120] as [number, number, number]
    const lightPink = [250, 240, 246] as [number, number, number]

    const formattedDate = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })

    // -------------------------------------------------
    // HEADER
    // -------------------------------------------------

    pdf.setFillColor(...pink)
    pdf.rect(0, 0, pageWidth, 42, 'F')

    pdf.setTextColor(255, 255, 255)
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(25)
    pdf.text('CraftConnect', 20, 18)

    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(10)
    pdf.text('Handmade with love • Crafted by artisans', 20, 27)

    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(18)
    pdf.text('INVOICE', pageWidth - 20, 18, { align: 'right' })

    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(9)
    pdf.text(`Order ID: ${orderId || 'CC-ORDER'}`, pageWidth - 20, 27, {
      align: 'right',
    })

    // -------------------------------------------------
    // ORDER INFORMATION
    // -------------------------------------------------

    let y = 58

    pdf.setTextColor(...dark)
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(11)
    pdf.text('Order Information', 20, y)

    y += 9

    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(10)
    pdf.setTextColor(...gray)

    pdf.text(`Order Date: ${formattedDate}`, 20, y)
    pdf.text(
      `Payment: ${paymentMethodLabel[paymentMethod]}`,
      pageWidth - 20,
      y,
      { align: 'right' }
    )

    y += 18

    // -------------------------------------------------
    // CUSTOMER / DELIVERY DETAILS
    // -------------------------------------------------

    pdf.setFillColor(...lightPink)
    pdf.roundedRect(15, y - 5, pageWidth - 30, 43, 4, 4, 'F')

    pdf.setTextColor(...dark)
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(11)
    pdf.text('Delivery Address', 22, y + 4)

    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(9.5)
    pdf.setTextColor(...gray)

    const customerName = address.name || 'Customer'
    const customerPhone = address.phone || 'Not provided'

    pdf.text(customerName, 22, y + 13)
    pdf.text(customerPhone, 22, y + 20)

    const addressLine = address.line1 || 'Address not provided'

    pdf.text(addressLine, 22, y + 27)

    const location = [
      address.city,
      address.state,
      address.pincode,
    ]
      .filter(Boolean)
      .join(', ')

    pdf.text(location || 'Location not provided', 22, y + 34)

    y += 55

    // -------------------------------------------------
    // ITEMS TABLE HEADER
    // -------------------------------------------------

    pdf.setFillColor(...pink)
    pdf.roundedRect(15, y, pageWidth - 30, 10, 2, 2, 'F')

    pdf.setTextColor(255, 255, 255)
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(9)

    pdf.text('Product', 22, y + 6)
    pdf.text('Qty', 125, y + 6)
    pdf.text('Price', 150, y + 6)
    pdf.text('Amount', pageWidth - 22, y + 6, { align: 'right' })

    y += 17

    // -------------------------------------------------
    // PRODUCTS
    // -------------------------------------------------

    pdf.setTextColor(...dark)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(9)

    cart.forEach((item) => {
      if (y > pageHeight - 55) {
        pdf.addPage()

        y = 25

        pdf.setFillColor(...pink)
        pdf.roundedRect(15, y, pageWidth - 30, 10, 2, 2, 'F')

        pdf.setTextColor(255, 255, 255)
        pdf.setFont('helvetica', 'bold')
        pdf.text('Product', 22, y + 6)
        pdf.text('Qty', 125, y + 6)
        pdf.text('Price', 150, y + 6)
        pdf.text('Amount', pageWidth - 22, y + 6, {
          align: 'right',
        })

        y += 17

        pdf.setTextColor(...dark)
        pdf.setFont('helvetica', 'normal')
        pdf.setFontSize(9)
      }

      const productName = item.product.name || 'Handmade Product'
      const quantity = item.quantity
      const price = item.product.price
      const amount = price * quantity

      // Alternate row background
      pdf.setFillColor(252, 248, 251)
      pdf.rect(15, y - 5, pageWidth - 30, 12, 'F')

      // Product name
      const productLines = pdf.splitTextToSize(productName, 90)

      pdf.text(productLines[0], 22, y + 2)

      if (productLines.length > 1) {
        pdf.setFontSize(7.5)
        pdf.setTextColor(...gray)
        pdf.text(productLines[1], 22, y + 7)

        pdf.setFontSize(9)
        pdf.setTextColor(...dark)
      }

      pdf.text(String(quantity), 128, y + 2)
      pdf.text(`Rs. ${price.toLocaleString('en-IN')}`, 150, y + 2)

      pdf.text(
        `Rs. ${amount.toLocaleString('en-IN')}`,
        pageWidth - 22,
        y + 2,
        { align: 'right' }
      )

      y += productLines.length > 1 ? 17 : 14
    })

    // -------------------------------------------------
    // SUMMARY
    // -------------------------------------------------

    y += 5

    if (y > pageHeight - 80) {
      pdf.addPage()
      y = 25
    }

    pdf.setDrawColor(...pink)
    pdf.line(105, y, pageWidth - 15, y)

    y += 10

    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(10)
    pdf.setTextColor(...gray)

    pdf.text('Subtotal', 110, y)
    pdf.text(
      `Rs. ${subtotal.toLocaleString('en-IN')}`,
      pageWidth - 22,
      y,
      { align: 'right' }
    )

    y += 8

    const gst = total - subtotal

    pdf.text('GST (18%)', 110, y)
    pdf.text(
      `Rs. ${gst.toLocaleString('en-IN')}`,
      pageWidth - 22,
      y,
      { align: 'right' }
    )

    y += 8

    pdf.text('Delivery', 110, y)
    pdf.setTextColor(50, 150, 80)
    pdf.text('FREE', pageWidth - 22, y, { align: 'right' })

    y += 11

    pdf.setDrawColor(...pink)
    pdf.line(105, y, pageWidth - 15, y)

    y += 12

    pdf.setTextColor(...dark)
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(13)

    pdf.text('Total Amount', 110, y)

    pdf.setTextColor(190, 70, 135)
    pdf.text(
      `Rs. ${total.toLocaleString('en-IN')}`,
      pageWidth - 22,
      y,
      { align: 'right' }
    )

    // -------------------------------------------------
    // PAYMENT STATUS
    // -------------------------------------------------

    y += 20

    pdf.setFillColor(238, 249, 241)
    pdf.roundedRect(15, y - 5, pageWidth - 30, 18, 3, 3, 'F')

    pdf.setTextColor(50, 130, 75)
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(10)

    pdf.text(
      paymentMethod === 'cod'
        ? 'Payment Status: Cash on Delivery'
        : 'Payment Status: Confirmed',
      22,
      y + 6
    )

    // -------------------------------------------------
    // FOOTER
    // -------------------------------------------------

    pdf.setTextColor(...gray)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8)

    pdf.text(
      'Thank you for supporting handmade artisans!',
      pageWidth / 2,
      pageHeight - 22,
      { align: 'center' }
    )

    pdf.text(
      'CraftConnect • Handmade with love',
      pageWidth / 2,
      pageHeight - 14,
      { align: 'center' }
    )

    // -------------------------------------------------
    // DOWNLOAD
    // -------------------------------------------------

    const safeOrderId = String(orderId || 'ORDER')
      .replace(/[^a-zA-Z0-9-_]/g, '')

    pdf.save(`CraftConnect-Invoice-${safeOrderId}.pdf`)
  }

  // ---------------------------------------------------
  // ORDER SUCCESS PAGE
  // ---------------------------------------------------

  if (orderPlaced) {
    return (
      <div className="page-enter min-h-screen flex items-center justify-center p-6">
        <div className="max-w-lg w-full text-center">

          {/* Success animation */}
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-4xl mx-auto mb-6"
            style={{
              background: 'linear-gradient(135deg, #EFA4C4, #DCCEF8)',
            }}
          >
            🎉
          </div>

          <h1
            className="text-3xl font-bold text-gray-800 mb-2"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Order Placed Successfully!
          </h1>

          <p className="text-gray-500 mb-2">
            Your handcrafted treasures are on their way.
          </p>

          <div className="glass rounded-2xl p-4 mb-6 inline-block">
            <p className="text-sm text-gray-500">Order ID</p>

            <p className="font-bold text-lg text-gray-800 tracking-wider">
              {orderId}
            </p>
          </div>

          {/* Order tracking timeline */}
          <div className="glass rounded-3xl p-6 mb-6 text-left">
            <h2
              className="font-bold text-gray-800 mb-5 text-center"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Track Your Order
            </h2>

            <div className="relative">
              <div
                className="absolute left-[9px] top-5 bottom-5 w-0.5"
                style={{
                  background:
                    'linear-gradient(to bottom, #EFA4C4, rgba(220,206,248,0.3))',
                }}
              />

              <div className="space-y-5">
                {orderStages.map((stage, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 relative"
                  >
                    <div
                      className={
                        stage.done
                          ? 'timeline-dot'
                          : 'timeline-dot inactive'
                      }
                    />

                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          stage.done
                            ? 'text-gray-800'
                            : 'text-gray-400'
                        }`}
                      >
                        {stage.icon} {stage.label}
                      </p>

                      {stage.done && i === 1 && (
                        <p className="text-xs text-gray-400">
                          Estimated delivery: 28–30 July 2026
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3 justify-center">

            <button
              className="btn-primary px-6 py-2.5"
              onClick={() => navigate('dashboard')}
            >
              Continue Shopping
            </button>

            <button
              className="btn-secondary px-6 py-2.5 flex items-center gap-2"
              onClick={handleDownloadInvoice}
            >
              📄 Download Invoice
            </button>

          </div>
        </div>
      </div>
    )
  }

  // ---------------------------------------------------
  // CHECKOUT PAGE
  // ---------------------------------------------------

  return (
    <div className="page-enter">

      {/* Header */}
      <section
        className="py-8 px-4"
        style={{
          background:
            'linear-gradient(135deg, #F8D7E8, #DCCEF8)',
        }}
      >
        <div className="max-w-7xl mx-auto">

          <h1
            className="text-3xl font-bold text-gray-800"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Checkout
          </h1>

          <p className="text-gray-600 mt-1">
            Secure payment · Handmade with love
          </p>

        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="grid lg:grid-cols-5 gap-8">

          {/* Left: address + payment */}
          <div className="lg:col-span-3 space-y-6">

            {/* Delivery Address */}
            <div className="glass rounded-3xl p-6">

              <h2
                className="font-bold text-gray-800 mb-4 flex items-center gap-2"
                style={{
                  fontFamily: 'Playfair Display, serif',
                }}
              >
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs"
                  style={{
                    background:
                      'linear-gradient(135deg, #EFA4C4, #e085ae)',
                  }}
                >
                  1
                </span>

                Delivery Address
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {([
                  {
                    key: 'name',
                    label: 'Full Name',
                    placeholder: 'Kavya Reddy',
                  },
                  {
                    key: 'phone',
                    label: 'Phone Number',
                    placeholder: '+91 98765 43210',
                  },
                ] as const).map((f) => (
                  <div key={f.key}>

                    <label className="text-xs font-medium text-gray-600 mb-1 block">
                      {f.label}
                    </label>

                    <input
                      className="input-field text-sm py-2"
                      placeholder={f.placeholder}
                      value={address[f.key]}
                      onChange={(e) =>
                        setAddress((prev) => ({
                          ...prev,
                          [f.key]: e.target.value,
                        }))
                      }
                    />

                  </div>
                ))}

                <div className="sm:col-span-2">

                  <label className="text-xs font-medium text-gray-600 mb-1 block">
                    Address Line
                  </label>

                  <input
                    className="input-field text-sm py-2"
                    placeholder="Building, Street, Area"
                    value={address.line1}
                    onChange={(e) =>
                      setAddress((prev) => ({
                        ...prev,
                        line1: e.target.value,
                      }))
                    }
                  />

                </div>

                <div>

                  <label className="text-xs font-medium text-gray-600 mb-1 block">
                    City
                  </label>

                  <input
                    className="input-field text-sm py-2"
                    placeholder="Bangalore"
                    value={address.city}
                    onChange={(e) =>
                      setAddress((prev) => ({
                        ...prev,
                        city: e.target.value,
                      }))
                    }
                  />

                </div>

                <div>

                  <label className="text-xs font-medium text-gray-600 mb-1 block">
                    Pincode
                  </label>

                  <input
                    className="input-field text-sm py-2"
                    placeholder="560001"
                    maxLength={6}
                    value={address.pincode}
                    onChange={(e) =>
                      setAddress((prev) => ({
                        ...prev,
                        pincode: e.target.value.replace(/\D/g, ''),
                      }))
                    }
                  />

                </div>

              </div>
            </div>

            {/* Payment */}
            <div className="glass rounded-3xl p-6">

              <h2
                className="font-bold text-gray-800 mb-4 flex items-center gap-2"
                style={{
                  fontFamily: 'Playfair Display, serif',
                }}
              >
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs"
                  style={{
                    background:
                      'linear-gradient(135deg, #EFA4C4, #e085ae)',
                  }}
                >
                  2
                </span>

                Payment Method
              </h2>

              <div className="space-y-3">

                {([
                  {
                    id: 'upi',
                    label: 'UPI',
                    icon: '📲',
                    desc: 'Pay via GPay, PhonePe, Paytm',
                  },
                  {
                    id: 'debit',
                    label: 'Debit Card',
                    icon: '💳',
                    desc: 'Visa, Mastercard, RuPay',
                  },
                  {
                    id: 'credit',
                    label: 'Credit Card',
                    icon: '💳',
                    desc: 'All major credit cards',
                  },
                  {
                    id: 'netbanking',
                    label: 'Net Banking',
                    icon: '🏦',
                    desc: 'All major Indian banks',
                  },
                  {
                    id: 'cod',
                    label: 'Cash on Delivery',
                    icon: '💵',
                    desc: 'Pay when you receive',
                  },
                ] as const).map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                      paymentMethod === method.id
                        ? 'ring-2 ring-pink-300'
                        : ''
                    }`}
                    style={{
                      background:
                        paymentMethod === method.id
                          ? 'rgba(239,164,196,0.15)'
                          : 'rgba(255,255,255,0.5)',
                      border:
                        '1px solid rgba(239,164,196,0.25)',
                    }}
                  >

                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={() =>
                        setPaymentMethod(method.id)
                      }
                      className="accent-pink-400"
                    />

                    <span className="text-xl">
                      {method.icon}
                    </span>

                    <div>

                      <p className="text-sm font-semibold text-gray-800">
                        {method.label}
                      </p>

                      <p className="text-xs text-gray-500">
                        {method.desc}
                      </p>

                    </div>

                  </label>
                ))}

              </div>

              {paymentMethod === 'upi' && (
                <div className="mt-4">

                  <label className="text-xs font-medium text-gray-600 mb-1 block">
                    UPI ID
                  </label>

                  <input
                    className="input-field text-sm py-2"
                    placeholder="yourname@upi"
                    value={upiId}
                    onChange={(e) =>
                      setUpiId(e.target.value)
                    }
                  />

                </div>
              )}

            </div>
          </div>

          {/* Right: order summary */}
          <div className="lg:col-span-2">

            <div className="glass rounded-3xl p-6 sticky top-24">

              <h2
                className="font-bold text-gray-800 mb-4"
                style={{
                  fontFamily: 'Playfair Display, serif',
                }}
              >
                Order Summary
              </h2>

              {/* Items */}
              <div className="space-y-3 mb-4 max-h-48 overflow-y-auto pr-1">

                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-3"
                  >

                    <div
                      className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0"
                      style={{ background: '#F8D7E8' }}
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">

                      <p className="text-xs font-semibold text-gray-800 line-clamp-1">
                        {item.product.name}
                      </p>

                      <p className="text-xs text-gray-500">
                        Qty: {item.quantity}
                      </p>

                    </div>

                    <span className="text-xs font-bold text-gray-800 flex-shrink-0">
                      ₹
                      {(
                        item.product.price *
                        item.quantity
                      ).toLocaleString()}
                    </span>

                  </div>
                ))}

              </div>

              <div
                className="space-y-2 py-4 text-sm"
                style={{
                  borderTop:
                    '1px solid rgba(239,164,196,0.3)',
                  borderBottom:
                    '1px solid rgba(239,164,196,0.3)',
                }}
              >

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>
                    ₹{subtotal.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>GST (18%)</span>
                  <span>
                    ₹{(total - subtotal).toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between text-green-600 font-medium">
                  <span>Delivery</span>
                  <span>FREE</span>
                </div>

              </div>

              <div className="flex justify-between font-bold text-base mt-3">

                <span>Total</span>

                <span
                  style={{
                    background:
                      'linear-gradient(135deg, #EFA4C4, #c05a90)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  ₹{total.toLocaleString()}
                </span>

              </div>

              <button
                className="btn-primary w-full py-3 mt-5"
                onClick={handlePlaceOrder}
                disabled={placing}
              >
                {placing
                  ? 'Placing Order…'
                  : `Place Order · ₹${total.toLocaleString()}`}
              </button>

              <p className="text-xs text-gray-400 text-center mt-2">
                🔒 128-bit SSL secured · Your data is safe
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}