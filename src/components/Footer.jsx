import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaPinterest, FaTwitterSquare, FaLinkedin } from 'react-icons/fa'
import { Heart, ArrowRight } from 'lucide-react'

const Footer = () => {
  return (
    <footer className='bg-gradient-to-b from-gray-900 to-black text-gray-300 py-16'>
      <div className='max-w-7xl mx-auto px-4'>
        <div className='grid grid-cols-1 md:grid-cols-5 gap-8 mb-10'>
          
          {/* Brand Info */}
          <div className='md:col-span-1'>
            <Link to='/' className='inline-block mb-4'>
              <h1 className='text-2xl font-bold'>
                <span className='text-red-500'>Z</span>aptro
              </h1>
            </Link>
            <p className='text-sm text-gray-400 mb-4'>Your premium e-commerce destination for quality products.</p>
            <div className='flex gap-3'>
              <a href="#" className='hover:text-red-500 transition duration-200'><FaFacebook size={20}/></a>
              <a href="#" className='hover:text-red-500 transition duration-200'><FaInstagram size={20}/></a>
              <a href="#" className='hover:text-red-500 transition duration-200'><FaTwitterSquare size={20}/></a>
              <a href="#" className='hover:text-red-500 transition duration-200'><FaLinkedin size={20}/></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className='text-lg font-semibold text-white mb-4'>Quick Links</h3>
            <ul className='space-y-2 text-sm'>
              <li><Link to='/' className='hover:text-red-500 transition duration-200'>→ Home</Link></li>
              <li><Link to='/products' className='hover:text-red-500 transition duration-200'>→ Products</Link></li>
              <li><Link to='/about' className='hover:text-red-500 transition duration-200'>→ About Us</Link></li>
              <li><Link to='/contact' className='hover:text-red-500 transition duration-200'>→ Contact</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className='text-lg font-semibold text-white mb-4'>Support</h3>
            <ul className='space-y-2 text-sm'>
              <li><a href="#" className='hover:text-red-500 transition duration-200'>→ Contact Us</a></li>
              <li><a href="#" className='hover:text-red-500 transition duration-200'>→ Shipping Info</a></li>
              <li><a href="#" className='hover:text-red-500 transition duration-200'>→ Returns</a></li>
              <li><a href="#" className='hover:text-red-500 transition duration-200'>→ Track Order</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className='text-lg font-semibold text-white mb-4'>Legal</h3>
            <ul className='space-y-2 text-sm'>
              <li><a href="#" className='hover:text-red-500 transition duration-200'>→ Privacy Policy</a></li>
              <li><a href="#" className='hover:text-red-500 transition duration-200'>→ Terms & Conditions</a></li>
              <li><a href="#" className='hover:text-red-500 transition duration-200'>→ FAQ</a></li>
              <li><a href="#" className='hover:text-red-500 transition duration-200'>→ Sitemap</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className='text-lg font-semibold text-white mb-4'>Newsletter</h3>
            <p className='text-sm text-gray-400 mb-3'>Get exclusive offers</p>
            <div className='flex'>
              <input 
                type="email" 
                placeholder='Your email'
                className='flex-1 px-3 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-red-500'
              />
              <button className='px-4 py-2 bg-red-500 hover:bg-red-600 transition rounded-r-lg text-white font-semibold'>
                <ArrowRight size={18}/>
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className='border-t border-gray-800 my-8'></div>

        {/* Bottom Info */}
        <div className='flex flex-col md:flex-row justify-between items-center text-sm text-gray-400'>
          <p>© 2024 Zaptro. All rights reserved.</p>
          <div className='flex gap-6 mt-4 md:mt-0'>
            <p>Made with <Heart size={16} className='inline text-red-500'/> by Akshat Rajput</p>
            <a href="#" className='hover:text-red-500 transition'>Privacy</a>
            <a href="#" className='hover:text-red-500 transition'>Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer