import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../Data/CartContext'

const Card = ({ elem }) => {

  const {items , addtoCart} = useContext(CartContext)
  const productInCart = items.find((p)=> p.id === elem.id)

  const label = productInCart ? `(${productInCart.quantity})` : ""

  return (
    <div className='border rounded-xl w-85 border-gray-400 flex flex-col justify-center items-center'>
      <div className="bg-white rounded-2xl shadow-md p-4 mb-2">
        <img
          src={elem.image}
          alt={elem.name}
          className="w-full h-60 object-contain rounded-xl"
        />
      </div>
      <div>
        <h2 className='text-center font-bold overflow-clip h-6'>{elem.name}</h2>
        <p className='text-center text-gray-700 mt-2 overflow-clip max-h-12'>{elem.description}</p>
        <div className='h-[1.1px] bg-gray-400 mx-2 mt-2'></div>
        <p className='text-center my-3 text-lg'>₹{elem.price}</p>
        <div className='h-[1.1px] bg-gray-400 mx-2 mt-2 mb-5'></div>
        <div className='flex justify-center gap-5 mb-3'>
          <Link className='bg-black text-white px-5 py-3 rounded-xl font-medium hover:bg-gray-800 transition-all duration-300 cursor-pointer flex  gap-2' to={`/products/${elem.id}`}>View Details</Link>
          <Link className='bg-gray-800 text-white px-4 py-2 rounded-xl font-medium hover:bg-black transition-all duration-300 cursor-pointer flex items-center gap-2' onClick={()=>addtoCart(elem.id)}>Add to Cart {label}</Link>
        </div>
      </div>
    </div>
  )
}

export default Card