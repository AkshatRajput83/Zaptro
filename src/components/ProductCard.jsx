import React from 'react'
import { IoCartOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const ProductCard = ({product}) => {
    const navigate = useNavigate()
    const {addToCart, cartItem} = useCart()

    const handleAddToCart = (product) => {
      addToCart(product)
      toast.success(`✓ ${product.title.slice(0, 20)}... added to cart!`, {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      })
    }
    
  return (
    <div className='border border-gray-200 rounded-xl md:rounded-2xl cursor-pointer hover:scale-105 hover:shadow-xl transition-all p-2 md:p-3 h-max bg-white'>
      <div className='relative overflow-hidden rounded-lg bg-gray-100 aspect-square mb-2 group'>
        <img 
          src={product.image} 
          alt={product.title}
          className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-300'
          onClick={()=>navigate(`/products/${product.id}`)}
        />
        <div className='absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all'></div>
      </div>
      <h1 className='line-clamp-2 p-1 font-semibold text-gray-800 text-xs md:text-sm'>{product.title}</h1>
      <p className='my-1 md:my-2 text-base md:text-lg text-red-500 font-bold'>${product.price}</p>
      <button 
        onClick={()=>handleAddToCart(product)} 
        className='bg-red-500 hover:bg-red-600 px-2 md:px-3 py-1 md:py-2 text-xs md:text-sm rounded-lg text-white w-full cursor-pointer flex gap-1 md:gap-2 items-center justify-center font-semibold transition-all active:scale-95'
      >
        <IoCartOutline className='w-4 md:w-5 h-4 md:h-5' /> <span className='hidden sm:inline'>Add to Cart</span><span className='sm:hidden'>Add</span>
      </button>
    </div>
  )
}

export default ProductCard
