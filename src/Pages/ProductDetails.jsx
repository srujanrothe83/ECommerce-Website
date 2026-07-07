import React, { useContext, useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { GetProduct } from '../Data/ProductsData'
import { CartContext } from '../Data/CartContext'

const ProductDetails = () => {
    

    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const Navigate = useNavigate()

    useEffect(() => {
        const foundProduct = GetProduct(id)
        setProduct(foundProduct)

        if (!foundProduct) {
            Navigate("/products")
        }
    }, [id])


    if (!product) {
        return (
            <div className="flex justify-center items-center h-screen">
                <h1 className="text-2xl">Loading...</h1>
            </div>
        )
    }

    const { items , addtoCart} = useContext(CartContext)
    const productInCart = items.find((p) => p.id === product.id)

    const label = productInCart ? `(${productInCart.quantity})` : ""
    return (
        <div>
            <div className='flex justify-center items-center lg:h-[85vh] h-[80vh] lg:mt-25 mt-35 lg:mb-5 mb-20'>
                <div className="lg:h-120 lg:w-180 h-fit flex-col lg:flex-row w-90 shadow-xl bg-gray-200 rounded flex">
                    <div className="lg:w-1/2  w-full flex justify-center items-center">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="max-h-90 max-w-[90%] lg:p-0 p-5 lg:mt-0 mt-5 object-contain"
                        />
                    </div>
                    <div className="lg:w-1/2 w-full p-8">
                        <h2 className="font-bold text-3xl">{product.name}</h2>
                        <p className="text-xl text-blue-800 font-semibold mt-2">
                            ₹{product.price}
                        </p>
                        <p className="pt-4 text-gray-800">
                            {product.description}
                        </p>
                        <div className='flex justify-center mt-5'>
                            <button onClick={()=> addtoCart(product.id)} className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-all duration-300 cursor-pointer">
                                Add to Cart {label}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default ProductDetails