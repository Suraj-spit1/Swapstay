
import { useState } from 'react'

import Navbar from './components/Navbar'
import CategorySearch from './components/CategorySearch'
import PropertyCard from './components/PropertyCard'
import properties from './data/properties'

function App() {
  const [activeCategory, setActiveCategory] = useState('All Listings')
  const [location, setLocation] = useState('')
  const [sharing, setSharing] = useState('All')

  const filteredProperties = properties.filter((property) => {
    const matchesCategory =
      activeCategory === 'All Listings' ||
      property.type === activeCategory.slice(0, -1)

    const matchesLocation =
      property.location.toLowerCase().includes(location.toLowerCase())

    const matchesSharing =
      sharing === 'All' || property.sharing === sharing

    return matchesCategory && matchesLocation && matchesSharing
  })

  return (
    <div className="min-h-screen bg-white">

      <Navbar />

      <main className="max-w-7xl mx-auto px-6 md:px-10 pt-12">

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Find your perfect stay.
        </h1>

        <p className="text-gray-500 text-lg mt-4">
          Discover PGs, flats and bungalows around your college.
        </p>

      </main>

      <CategorySearch
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        location={location}
        setLocation={setLocation}
        sharing={sharing}
        setSharing={setSharing}
      />

      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-10 pb-16">

        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            Available Properties
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Showing {filteredProperties.length} properties
          </p>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-xl font-semibold text-gray-800">
              No properties found
            </h3>
            <p className="text-gray-500 mt-2">
              Try changing your search or filters.
            </p>
          </div>
        )}

      </section>

    </div>
  )
}

export default App
