import React from 'react'
import { MessageCircle, Phone, Mail, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const FloatingContactButton = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-32 md:bottom-6 right-3 md:right-6 z-40">
      {/* Contact Options */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 bg-white shadow-2xl rounded-lg p-3 md:p-4 min-w-max border border-gray-200 animate-in fade-in slide-in-from-bottom-2">
          <div className="space-y-2 md:space-y-3">
            {/* WhatsApp */}
            <a
              href="https://wa.me/918303858043"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2 md:p-3 rounded-lg hover:bg-green-50 transition text-gray-700 hover:text-green-600"
            >
              <Phone size={18} md:size={20} className="text-green-500 flex-shrink-0" />
              <span className="font-semibold text-sm md:text-base">WhatsApp</span>
            </a>

            {/* Email */}
            <a
              href="mailto:akshatrajput1104@gmail.com"
              className="flex items-center gap-3 p-2 md:p-3 rounded-lg hover:bg-blue-50 transition text-gray-700 hover:text-blue-600"
            >
              <Mail size={18} md:size={20} className="text-blue-500 flex-shrink-0" />
              <span className="font-semibold text-sm md:text-base">Email</span>
            </a>

            {/* Contact Form */}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 p-2 md:p-3 rounded-lg hover:bg-red-50 transition text-gray-700 hover:text-red-600"
            >
              <MessageCircle size={18} md:size={20} className="text-red-500 flex-shrink-0" />
              <span className="font-semibold text-sm md:text-base">Contact Us</span>
            </Link>
          </div>
        </div>
      )}

      {/* Main Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-3 md:p-4 rounded-full shadow-lg transition duration-300 ${
          isOpen
            ? 'bg-red-500 hover:bg-red-600 rotate-90'
            : 'bg-red-500 hover:bg-red-600 animate-bounce'
        } text-white flex items-center justify-center flex-shrink-0`}
      >
        {isOpen ? (
          <X size={20} />
        ) : (
          <MessageCircle size={20} />
        )}
      </button>

      {/* Tooltip */}
      {!isOpen && (
        <div className="absolute bottom-16 right-16 bg-gray-800 text-white px-2 md:px-3 py-1 md:py-2 rounded text-xs md:text-sm whitespace-nowrap opacity-0 hover:opacity-100 transition pointer-events-none">
          Contact
        </div>
      )}
    </div>
  )
}

export default FloatingContactButton
