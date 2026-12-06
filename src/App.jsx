
import { Routes, Route, useLocation } from 'react-router-dom'

import Navbar from './components/navbar'
import CategorySearch from './components/CategorySearch'
import PropertyCard from './components/PropertyCard'
import Footer from './components/Footer'

import AboutUs from './pages/AboutUs'
import Contact from './pages/ContactUs'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'

import properties from './data/properties'

// Homepage
function Home() {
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

      <CategorySearch />

      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-10 pb-16">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Available Properties
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
            />
          ))}
        </div>
      </section>
    </>
  )
}

// Animated page routes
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
