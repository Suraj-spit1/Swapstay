
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/navbar'
import CategorySearch from './components/CategorySearch'
import PropertyCard from './components/PropertyCard'
import Contact from "./pages/ContactUs";
import properties from './data/properties'
import AboutUs from './pages/AboutUs'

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
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
    </>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<AboutUs />} />
  <Route path="/contact" element={<Contact />} />
</Routes>
    </div>
  )
}

export default App
