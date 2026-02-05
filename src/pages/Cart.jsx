import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import { FaRegTrashAlt } from 'react-icons/fa';
import { LuNotebookText } from 'react-icons/lu';
import { MdDeliveryDining } from 'react-icons/md';
import { GiShoppingBag } from 'react-icons/gi';
import { useUser } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
import emptyCart from "../assets/empty-cart.png"

const Cart = ({location, getLocation}) => {
  const { cartItem , updateQuantity, deleteItem} = useCart()
  const {user} = useUser()
  const navigate = useNavigate()
  const [phoneNumber, setPhoneNumber] = useState('')
  const [promoCode, setPromoCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [loadingLocation, setLoadingLocation] = useState(false)

  const totalPrice = cartItem.reduce((total, item) => total + (item.price * item.quantity), 0)
  const handlingCharge = 5
  const grandTotal = totalPrice + handlingCharge - discount

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === 'save10') {
      setDiscount(totalPrice * 0.1)
      setPromoCode('')
    } else if (promoCode.toLowerCase() === 'save20') {
      setDiscount(totalPrice * 0.2)
      setPromoCode('')
    } else {
      alert('Invalid promo code')
      setPromoCode('')
    }
  }

  const handleCheckout = () => {
    if (!phoneNumber) {
      alert('Please enter phone number')
      return
    }
    alert('Order placed successfully! Your order will be delivered soon.')
    // Here you can add payment gateway integration
  }
  return (
    <div className='mt-6 md:mt-10 max-w-6xl mx-auto mb-5 px-2 md:px-4'>
      {
        cartItem.length > 0 ? <div>
          <h1 className='font-bold text-xl md:text-2xl'>My Cart ({cartItem.length})</h1>
          <div>
            <div className='mt-6 md:mt-10'>
              {cartItem.map((item, index) => {
                return <div key={index} className='bg-gray-100 p-3 md:p-5 rounded-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-3 w-full'>
                  <div className='flex items-start sm:items-center gap-3 flex-1 min-w-0'>
                    <img src={item.image} alt={item.title} className='w-16 sm:w-20 h-16 sm:h-20 rounded-md flex-shrink-0' />
                    <div className='min-w-0 flex-1'>
                      <h1 className='line-clamp-2 text-sm md:text-base'>{item.title}</h1>
                      <p className='text-red-500 font-semibold text-base'>${item.price}</p>
                    </div>
                  </div>
                  <div className='flex items-center gap-2 w-full sm:w-auto sm:flex-col md:flex-row'>
                    <div className='bg-red-500 text-white flex gap-2 md:gap-3 p-2 rounded-md font-bold text-base md:text-lg flex-1 sm:flex-initial justify-center'>
                      <button onClick={()=>updateQuantity(cartItem, item.id, "decrease")} className='cursor-pointer px-2'>−</button>
                      <span className='px-2'>{item.quantity}</span>
                      <button onClick={()=>updateQuantity(cartItem, item.id, "increase")} className='cursor-pointer px-2'>+</button>
                    </div>
                    <span onClick={()=>deleteItem(item.id)} className='hover:bg-white/60 transition-all rounded-full p-2 md:p-3 hover:shadow-2xl flex-shrink-0'>
                      <FaRegTrashAlt className='text-red-500 text-lg md:text-2xl cursor-pointer' />
                    </span>
                  </div>
                </div>
              })}
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 lg:gap-12 mt-6 md:mt-10'>
              <div className='bg-gray-100 rounded-md p-4 md:p-7 space-y-3 md:space-y-4 order-2 lg:order-1'>
                <h1 className='text-gray-800 font-bold text-lg md:text-xl'>Delivery Info</h1>
                <div className='flex flex-col space-y-1'>
                  <label className='text-sm md:text-base font-medium'>Full Name</label>
                  <input type="text" placeholder='Enter your name' className='p-2 md:p-3 rounded-md text-sm' value={user?.fullName} readOnly/>
                </div>
                <div className='flex flex-col space-y-1'>
                  <label className='text-sm md:text-base font-medium'>Address</label>
                  <input type="text" placeholder='Enter your address' className='p-2 md:p-3 rounded-md text-sm' value={location?.county} readOnly/>
                </div>
                <div className='flex flex-col md:flex-row w-full gap-3'>
                  <div className='flex flex-col space-y-1 w-full'>
                    <label className='text-sm md:text-base font-medium'>State</label>
                    <input type="text" placeholder='Enter your state' className='p-2 md:p-3 rounded-md text-sm w-full' value={location?.state} readOnly/>
                  </div>
                  <div className='flex flex-col space-y-1 w-full'>
                    <label className='text-sm md:text-base font-medium'>PostCode</label>
                    <input type="text" placeholder='Enter your postcode' className='p-2 md:p-3 rounded-md text-sm w-full' value={location?.postcode} readOnly/>
                  </div>
                </div>
                <div className='flex flex-col md:flex-row w-full gap-3'>
                  <div className='flex flex-col space-y-1 w-full'>
                    <label className='text-sm md:text-base font-medium'>Country</label>
                    <input type="text" placeholder='Enter your country' className='p-2 md:p-3 rounded-md text-sm w-full' value={location?.country} readOnly/>
                  </div>
                  <div className='flex flex-col space-y-1 w-full'>
                    <label className='text-sm md:text-base font-medium'>Phone No</label>
                    <input 
                      type="text" 
                      placeholder='Enter your Number' 
                      className='p-2 md:p-3 rounded-md text-sm w-full border-2 border-gray-300 focus:border-red-500 focus:outline-none'
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </div>
                </div>
                <button className='bg-red-500 text-white px-3 py-2 md:py-3 rounded-md mt-3 cursor-pointer w-full text-sm md:text-base hover:bg-red-600 transition'>Submit</button>
                <div className='flex items-center justify-center w-full text-gray-700 text-xs md:text-sm'>
                  ---------OR-----------
                </div>
                <div className='flex justify-center'>
                  <button 
                    onClick={() => {
                      setLoadingLocation(true)
                      getLocation()
                      setTimeout(() => setLoadingLocation(false), 2000)
                    }} 
                    className='bg-red-500 text-white px-3 md:px-4 py-2 md:py-3 rounded-md hover:bg-red-600 disabled:opacity-50 w-full text-sm md:text-base transition'
                    disabled={loadingLocation}
                  >
                    {loadingLocation ? 'Detecting...' : 'Detect Location'}
                  </button>
                </div>
              </div>
              <div className='bg-white border border-gray-100 shadow-xl rounded-md p-4 md:p-7 space-y-3 md:space-y-4 h-max order-1 lg:order-2'>
                <h1 className='text-gray-800 font-bold text-lg md:text-xl'>Bill Details</h1>
                <div className='flex justify-between items-center text-sm md:text-base'>
                  <h1 className='flex gap-1 items-center text-gray-700'><span className='text-lg'><LuNotebookText /></span>Items Total</h1>
                  <p>${totalPrice.toFixed(2)}</p>
                </div>
                <div className='flex justify-between items-center text-sm md:text-base'>
                  <h1 className='flex gap-1 items-center text-gray-700'><span className='text-lg'><MdDeliveryDining /></span>Delivery</h1>
                  <p className='text-red-500 font-semibold'><span className='text-gray-600 line-through text-xs'>$25</span> FREE</p>
                </div>
                <div className='flex justify-between items-center text-sm md:text-base'>
                  <h1 className='flex gap-1 items-center text-gray-700'><span className='text-lg'><GiShoppingBag /></span>Handling</h1>
                  <p className='text-red-500 font-semibold'>${handlingCharge}</p>
                </div>
                {discount > 0 && (
                  <div className='flex justify-between items-center text-sm md:text-base'>
                    <h1 className='text-gray-700'>Discount</h1>
                    <p className='text-green-500 font-semibold'>-${discount.toFixed(2)}</p>
                  </div>
                )}
                <hr className='text-gray-200 mt-2'/>
                <div className='flex justify-between items-center text-base md:text-lg'>
                  <h1 className='font-semibold'>Grand Total</h1>
                  <p className='font-semibold text-red-500'>${grandTotal.toFixed(2)}</p>
                </div>
                <div className='pt-3 md:pt-5'>
                  <h1 className='font-semibold text-gray-700 mb-2 text-sm md:text-base'>Apply Promo Code</h1>
                  <div className='flex gap-2'>
                    <input 
                      type="text" 
                      placeholder='save10/save20' 
                      className='p-2 md:p-3 rounded-md w-full text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500'
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                    />
                    <button 
                      className='bg-white text-black border border-gray-200 px-3 md:px-4 cursor-pointer py-2 md:py-3 rounded-md hover:bg-gray-50 transition text-sm md:text-base font-medium whitespace-nowrap'
                      onClick={handleApplyPromo}
                    >
                      Apply
                    </button>
                  </div>
                </div>
                <button 
                  className='bg-red-500 text-white px-3 md:px-4 py-2 md:py-3 rounded-md w-full cursor-pointer mt-3 hover:bg-red-600 transition text-sm md:text-base font-semibold'
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div> : <div className='flex flex-col gap-3 justify-center items-center min-h-screen h-[600px]'>
          <h1 className='text-red-500/80 font-bold text-2xl md:text-5xl text-center px-4'>Oh no! Your cart is empty</h1>
          <img src={emptyCart} alt="" className='w-64 md:w-96'/>
          <button onClick={()=>navigate('/products')} className='bg-red-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-md cursor-pointer hover:bg-red-600 transition text-sm md:text-base'>Continue Shopping</button>
        </div>
      }
    </div>
  )
}

export default Cart
