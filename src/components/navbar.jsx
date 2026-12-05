
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="w-full bg-white">
      <nav className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">

        {/* SwapStay Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-gray-900 no-underline"
        >
          Swap<span className="text-green-600">Stay</span>
          <span className="text-green-600">.</span>
        </Link>

        {/* Login / Register */}
        <div>
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-7 py-3 rounded-full text-sm font-medium transition duration-200">
            Login / Register
          </button>
        </div>

      </nav>
    </header>
  )
}

export default Navbar
