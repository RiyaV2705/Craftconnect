import { useEffect } from 'react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import CreateAccountPage from './pages/CreateAccountPage'
import ProductsPage from './pages/ProductsPage'
import CategoriesPage from './pages/CategoriesPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import ProfilePage from './pages/ProfilePage'
import DashboardPage from './pages/DashboardPage'
import SellerDashboardPage from './pages/SellerDashboardPage'
import WishlistPage from './pages/WishlistPage'
import AddProductPage from './pages/AddProductPage'
import AboutPage from './pages/AboutPage'
import SpecialOffersPage from './pages/SpecialOffersPage'
import ArtisanLocationsPage from './pages/ArtisanLocationsPage'
import Chatbot from './components/Chatbot'

import { AppProvider, useApp } from './context/AppContext'


function AppContent() {
  const { page } = useApp()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }, [page])

  switch (page) {
    case 'landing':
      return (
        <>
          <Navbar />
          <LandingPage />
          <Footer />
        </>
      )

    case 'login':
      return (
        <>
          <Navbar />
          <LoginPage />
          <Footer />
        </>
      )

    case 'create-account':
      return (
        <>
          <Navbar />
          <CreateAccountPage />
          <Footer />
        </>
      )

    case 'products':
      return (
        <>
          <Navbar />
          <ProductsPage />
          <Footer />
        </>
      )

    case 'categories':
      return (
        <>
          <Navbar />
          <CategoriesPage />
          <Footer />
        </>
      )

    case 'product-detail':
      return (
        <>
          <Navbar />
          <ProductDetailPage />
          <Footer />
        </>
      )

    case 'cart':
      return (
        <>
          <Navbar />
          <CartPage />
          <Footer />
        </>
      )

    case 'checkout':
      return (
        <>
          <Navbar />
          <CheckoutPage />
          <Footer />
        </>
      )

    case 'profile':
      return (
        <>
          <Navbar />
          <ProfilePage />
          <Footer />
        </>
      )

    case 'dashboard':
      return (
        <>
          <Navbar />
          <DashboardPage />
          <Footer />
        </>
      )

    case 'seller-dashboard':
      return (
        <>
          <Navbar />
          <SellerDashboardPage />
          <Footer />
        </>
      )

    case 'wishlist':
      return (
        <>
          <Navbar />
          <WishlistPage />
          <Footer />
        </>
      )

    case 'add-product':
      return (
        <>
          <Navbar />
          <AddProductPage />
          <Footer />
        </>
      )

    case 'about':
      return (
        <>
          <Navbar />
          <AboutPage />
          <Footer />
        </>
      )

    case 'special-offers':
      return (
        <>
          <Navbar />
          <SpecialOffersPage />
          <Footer />
        </>
      )

    case 'artisan-locations':
      return (
        <>
          <Navbar />
          <ArtisanLocationsPage />
          <Footer />
        </>
      )

    default:
      return (
        <>
          <Navbar />
          <LandingPage />
          <Footer />
        </>
      )
  }
}


export default function App() {
  return (
    <AppProvider>
      <AppContent />
      <Chatbot />
    </AppProvider>
  )
}