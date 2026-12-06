
import { Mail, MapPin, MessageCircle, Send } from 'lucide-react'

function ContactUs() {
  return (
    <div className="min-h-screen bg-[#f8faf8] px-6 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-green-700 font-semibold tracking-wide mb-3">
            CONTACT SWAPSTAY
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Let's talk about your <span className="text-green-600">stay.</span>
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Have a question or need some help? We'd love to hear from you.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-5 gap-8">

          {/* Left Information Card */}
          <div className="md:col-span-2 bg-[#eaf3ec] rounded-3xl p-8 md:p-10">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-7">
              <MessageCircle className="text-green-700" size={24} />
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              We're here to help.
            </h2>

            <p className="text-gray-600 leading-relaxed mb-10">
              Whether you're searching for a comfortable place to stay,
              listing your property, or just have a question, feel free
              to reach out.
            </p>

            <div className="space-y-7">
              <div className="flex gap-4 items-start">
                <div className="bg-white p-3 rounded-xl">
                  <Mail className="text-green-700" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Send us your queries through the contact form.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-white p-3 rounded-xl">
                  <MapPin className="text-green-700" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Our focus</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Making student accommodation easier.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-green-200 pt-6">
              <p className="text-sm text-gray-500">
                Your next place to call home starts with a conversation.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-3 bg-white rounded-3xl border border-gray-100 shadow-sm p-8 md:p-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Send us a message
            </h2>

            <p className="text-gray-500 mb-8">
              Fill in the details below and tell us how we can help.
            </p>

            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="What is this regarding?"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Write your message here..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition resize-none"
                />
              </div>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white px-8 py-3.5 rounded-xl font-semibold transition duration-200"
              >
                Send Message
                <Send size={17} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ContactUs
