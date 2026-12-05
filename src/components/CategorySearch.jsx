
import {
  LayoutGrid,
  Building2,
  House,
  Landmark,
  MapPin,
  ChevronDown,
} from 'lucide-react'

function CategorySearch({
  activeCategory,
  setActiveCategory,
  location,
  setLocation,
  sharing,
  setSharing,
}) {
  const categories = [
    { name: 'All Listings', icon: LayoutGrid },
    { name: 'PGs', icon: Building2 },
    { name: 'Flats', icon: House },
    { name: 'Bungalows', icon: Landmark },
  ]

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 mt-12">

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-gray-200 pb-5">

        <div className="flex items-center gap-8 overflow-x-auto">

          {categories.map((category) => {
            const Icon = category.icon
            const isActive = activeCategory === category.name

            return (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`flex flex-col items-center gap-2 min-w-max pb-3 border-b-2 transition ${
                  isActive
                    ? 'border-gray-800 text-gray-900'
                    : 'border-transparent text-gray-400 hover:text-gray-700'
                }`}
              >
                <Icon size={23} strokeWidth={1.5} />
                <span className="text-sm font-medium">
                  {category.name}
                </span>
              </button>
            )
          })}

        </div>

        <div className="flex flex-col sm:flex-row gap-3">

          <div className="flex items-center gap-3 border border-gray-300 rounded-full px-5 py-3 sm:w-80">
            <MapPin size={19} className="text-gray-400 shrink-0" />

            <input
              type="text"
              placeholder="Search city, area or locality"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="outline-none w-full text-sm bg-transparent"
            />
          </div>

          <div className="relative">
            <select
              value={sharing}
              onChange={(e) => setSharing(e.target.value)}
              className="appearance-none border border-gray-300 rounded-full px-6 py-3 pr-12 text-sm bg-white outline-none cursor-pointer w-full"
            >
              <option value="All">All Types</option>
              <option value="Single Sharing">Single Sharing</option>
              <option value="Double Sharing">Double Sharing</option>
              <option value="Triple Sharing">Triple Sharing</option>
              <option value="Private Room">Private Room</option>
              <option value="Entire Property">Entire Property</option>
            </select>

            <ChevronDown
              size={16}
              className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>

        </div>
      </div>
    </section>
  )
}

export default CategorySearch
