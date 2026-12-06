
import { X, LogIn, Home } from 'lucide-react'

function LoginModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white w-full max-w-3xl rounded-2xl shadow-2xl p-8 md:p-12 animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-800"
          aria-label="Close login popup"
        >
          <X size={25} />
        </button>

        <div className="grid md:grid-cols-2 gap-8 items-center">

          {/* Illustration */}
          <div className="hidden md:flex flex-col items-center justify-center bg-[#f0f7f1] rounded-2xl p-8 min-h-64">
            <Home size={75} strokeWidth={1.2} className="text-green-700" />

            <p className="text-gray-700 font-semibold mt-6 text-center text-lg">
              Your next stay is waiting.
            </p>

            <p className="text-gray-500 text-sm text-center mt-2">
              Sign in to connect with accommodation providers.
            </p>
          </div>

          {/* Login Content */}
          <div className="py-5">
            <div className="w-14 h-14 bg-[#eaf3ec] rounded-2xl flex items-center justify-center mb-6">
              <LogIn size={27} className="text-green-700" />
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Login to continue
            </h2>

            <p className="text-gray-500 leading-relaxed mt-4">
              Please log in or create an account to view property details
              and connect with the person listing the accommodation.
            </p>

            <button
              onClick={() => {
                onClose()
                // Login navigation will be connected later
              }}
              className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white py-3.5 rounded-xl font-semibold transition"
            >
              Login / Register
            </button>

            <p className="text-xs text-gray-400 text-center mt-4">
              Join SwapStay and find your next place to stay.
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default LoginModal
