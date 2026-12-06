
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
  ]

  return (
    <header className="w-full bg-white border-b border-gray-100 relative z-50">
      <nav className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="text-2xl font-bold tracking-tight text-gray-900 no-underline shrink-0"
        >
          Swap<span className="text-green-600">Stay.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-medium no-underline transition ${
                location.pathname === link.path
                  ? 'text-green-700'
                  : 'text-gray-600 hover:text-green-700'
              }`}
            >
              {link.name}
            </Link>
          ))}

          <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full text-sm font-semibold transition">
            Login / Register
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-gray-800"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg px-6 py-5">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={`font-medium no-underline ${
                  location.pathname === link.path
                    ? 'text-green-700'
                    : 'text-gray-700'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <button
              onClick={() => setMenuOpen(false)}
              className="bg-green-700 text-white px-5 py-3 rounded-full font-semibold w-full"
            >
              Login / Register
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
