
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="w-full bg-white border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">

        <Link to="/" className="text-2xl font-bold tracking-tight text-gray-900 no-underline">
          Swap<span className="text-green-600">Stay.</span>
        </Link>

        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-gray-600 hover:text-green-700 font-medium no-underline transition"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="text-gray-600 hover:text-green-700 font-medium no-underline transition"
          >
            About Us
          </Link>

          <Link
            to="/contact"
            className="text-gray-600 hover:text-green-700 font-medium no-underline transition"
          >
            Contact Us
          </Link>

          <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full text-sm font-semibold transition">
            Login / Register
          </button>
        </div>

      </nav>
    </header>
  )
}

export default Navbar
