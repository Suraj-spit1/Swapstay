
import { MapPin, IndianRupee, Users } from 'lucide-react'

function PropertyCard({ property, onClick }) {
  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick?.()
        }
      }}
      className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition duration-300 cursor-pointer"
    >

      {/* Property Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover hover:scale-105 transition duration-500"
        />

        <span className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-semibold">
          {property.type}
        </span>
      </div>

      {/* Property Details */}
      <div className="p-5">

        <h3 className="text-lg font-semibold text-gray-900">
          {property.title}
        </h3>

        <div className="flex items-center gap-2 mt-2 text-gray-500">
          <MapPin size={16} />
          <p className="text-sm">{property.location}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-5">

          <div>
            <p className="text-sm text-gray-400">Monthly Rent</p>
            <p className="flex items-center font-semibold text-gray-800 mt-1">
              <IndianRupee size={16} />
              {property.rent.toLocaleString('en-IN')}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Accommodation</p>
            <p className="flex items-center gap-1 font-semibold text-gray-800 mt-1 text-sm">
              <Users size={15} />
              {property.sharing}
            </p>
          </div>

        </div>

        <div className="border-t border-gray-100 mt-5 pt-4">
          <p className="text-sm text-green-600 font-medium">
            {property.available}
          </p>
        </div>

      </div>
    </div>
  )
}

export default PropertyCard
