
import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import Navbar from './components/navbar'
import CategorySearch from './components/CategorySearch'
import PropertyCard from './components/PropertyCard'
import Footer from './components/Footer'

import AboutUs from './pages/AboutUs'
import Contact from './pages/ContactUs'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import LoginModal from './components/LoginModal'

import properties from './data/properties'

// Homepage
function Home() {
  const [activeCategory, setActiveCategory] = useState('All Listings')
  const [location, setLocation] = useState('')
  const [sharing, setSharing] = useState('All')
  const [showLogin, setShowLogin] = useState(false)

  // Filter properties
  const filteredProperties = properties.filter((property) => {
    const matchesCategory =
      activeCategory === 'All Listings' ||
      property.type === (
        activeCategory === 'PGs'
          ? 'PG'
          : activeCategory === 'Flats'
          ? 'Flat'
          : 'Bungalow'
      )

    const matchesLocation =
      property.location.toLowerCase().includes(location.toLowerCase())

    const matchesSharing =
      sharing === 'All' || property.sharing === sharing

    return matchesCategory && matchesLocation && matchesSharing
  })

  return (
    <>
      <main className="max-w-7xl mx-auto px-6 md:px-10 pt-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Find your perfect stay.
        </h1>

        <p className="text-gray-500 text-lg mt-4">
          Discover PGs, flats and bungalows around your college.
        </p>
      </main>

      {/* Functional Search and Filters */}
      <CategorySearch
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        location={location}
        setLocation={setLocation}
        sharing={sharing}
        setSharing={setSharing}
      />

      {/* Property Listings */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-10 pb-16">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Available Properties ({filteredProperties.length})
        </h2>

        {filteredProperties.length > 0 ? (
          <div
  key={`${activeCategory}-${location}-${sharing}`}
  className="property-grid grid grid-cols-1 md:grid-cols-2 gap-7"
>
            {filteredProperties.map((property) => (
              <PropertyCard
  key={property.id}
  property={property}
  onClick={() => setShowLogin(true)}
/>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-2xl">
            <h3 className="text-xl font-semibold text-gray-800">
              No properties found
            </h3>

            <p className="text-gray-500 mt-2">
              Try changing your search or filters.
            </p>

            <button
              onClick={() => {
                setActiveCategory('All Listings')
                setLocation('')
                setSharing('All')
              }}
              className="mt-5 bg-green-700 text-white px-6 py-3 rounded-full hover:bg-green-800"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
      <LoginModal
  isOpen={showLogin}
  onClose={() => setShowLogin(false)}
/>
    </>
  )
}

// Animated Routes
function AnimatedRoutes() {
  const location = useLocation()

  return (
    <div key={location.pathname} className="page-transition">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
      </Routes>
    </div>
  )
}

// Main App
function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <AnimatedRoutes />
      <Footer />
    </div>
  )
}

export default App
