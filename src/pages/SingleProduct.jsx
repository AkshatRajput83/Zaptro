import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from "../assets/Loading4.webm"
import Breadcrums from '../components/Breadcrums';
import { IoCartOutline } from 'react-icons/io5';
import { useCart } from '../context/CartContext';

const SingleProduct = () => {
    const params = useParams()
    const [SingleProduct, setSingleProduct] = useState("")
    const {addToCart} = useCart()

    const getSingleProduct = async () => {
        try {
            const res = await axios.get(`https://fakestoreapi.in/api/products/${params.id}`)
            const product = res.data.product;
            setSingleProduct(product)
        } catch (error) {
            console.error('Error fetching single product:', error);
        }
    }

    useEffect(() => {
        getSingleProduct()
    }, [])

    const OriginalPrice = Math.round(SingleProduct.price + (SingleProduct.price * SingleProduct.discount / 100))

    return (
        <>
            {
                SingleProduct ? <div className='px-2 md:px-4 pb-4 md:pb-0'>
                     <Breadcrums title={SingleProduct.title}/>
                     <div className='max-w-6xl mx-auto md:p-6 grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 lg:gap-10'>
                        {/* product image */}
                        <div className='w-full flex justify-center'>
                            <img src={SingleProduct.image} 
                            alt={SingleProduct.title} 
                            className='rounded-xl md:rounded-2xl w-full max-w-sm md:max-w-md lg:max-w-full object-cover'/>
                        </div>
                        {/* product details */}
                        <div className='flex flex-col gap-3 md:gap-4 lg:gap-6 mt-4 md:mt-0'>
                            <h1 className='text-lg md:text-2xl lg:text-3xl font-bold text-gray-800'>{SingleProduct.title}</h1>
                            <div className='text-xs md:text-sm lg:text-base text-gray-700'>{SingleProduct.brand?.toUpperCase()} /{SingleProduct.category?.toUpperCase()} /{SingleProduct.model}</div>
                            <div className='flex flex-wrap items-center gap-2 md:gap-3'>
                              <p className='text-lg md:text-xl lg:text-2xl text-red-500 font-bold'>${SingleProduct.price}</p>
                              <span className='line-through text-sm md:text-base text-gray-500'>${OriginalPrice}</span>
                              <span className='bg-red-500 text-white px-2 md:px-4 py-1 md:py-2 rounded-full text-xs md:text-sm font-semibold'>{SingleProduct.discount}% off</span>
                            </div>
                            <p className='text-xs md:text-sm lg:text-base text-gray-600 leading-relaxed'>{SingleProduct.description}</p>

                            {/* qunatity selector */}
                            <div className='flex items-center gap-3 md:gap-4 mt-2'>
                                <label htmlFor="qty" className='text-xs md:text-sm font-medium text-gray-700 whitespace-nowrap'>Quantity:</label>
                                <input type="number" id="qty" min={1} defaultValue={1} className='w-16 md:w-20 border border-gray-300 rounded-lg px-2 md:px-3 py-1 md:py-2 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm'/>
                            </div>

                            <div className='flex gap-2 md:gap-3 lg:gap-4 mt-3 md:mt-4 lg:mt-6 flex-col sm:flex-row'>
                                <button onClick={()=>addToCart(SingleProduct)} className='px-4 md:px-6 lg:px-8 flex gap-2 py-2 md:py-3 text-sm md:text-base lg:text-lg bg-red-500 hover:bg-red-600 text-white rounded-md transition-all active:scale-95 font-semibold w-full sm:w-auto justify-center'><IoCartOutline className='w-5 md:w-6 h-5 md:h-6'/> Add to Cart</button>
                                <button className='px-4 md:px-6 lg:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg border-2 border-red-500 hover:bg-red-50 text-red-500 rounded-md transition-all active:scale-95 font-semibold w-full sm:w-auto'>Buy Now</button>
                            </div>
                        </div>
                     </div>
                </div> :
                    <div className='flex items-center justify-center h-96 md:h-screen'>
                        <video muted autoPlay loop className='w-96 h-96'>
                            <source src={Loading} type='video/webm' />
                        </video>
                    </div>
            }
        </>
    )
}

export default SingleProduct
