import React, { useState } from 'react'
import Data from '../Data/ProductsData'
import Card from '../Components/Card'

const Products = () => {

    const [category, setCategory] = useState("All")

    const filteredProducts = category === "All" ? Data : Data.filter((item) => item.category === category)
    return (
        <div>
            <div className='mt-5'>
                <h2 className='text-center font-thin md:text-5xl text-3xl mt-12 text-gray-800'>
                    Latest Products
                </h2>
            </div>
            <div className='h-[1.5px] w-[90vw] mx-auto mt-5 bg-gray-300'></div>
            <div className='mt-16 flex justify-center lg:px-[30vw] px-10 gap-4 flex-wrap'>
                <button
                    onClick={() => setCategory("All")}
                    className={`px-2 py-1 border rounded text-sm ${
                        category === "All" ? "bg-black text-white" : "hover:bg-black hover:text-white"
                    }`}>
                    All
                </button>
                <button
                    onClick={() => setCategory("men's clothing")}
                    className={`px-2 py-1 border rounded text-sm ${category === "men's clothing" ? "bg-black text-white": "hover:bg-black hover:text-white"
                    }`}>
                    Men's Clothing
                </button>
                <button
                    onClick={() => setCategory("women's clothing")}
                    className={`px-2 py-1 border rounded text-sm ${category === "women's clothing"? "bg-black text-white": "hover:bg-black hover:text-white"
                    }`}>
                    Women's Clothing
                </button>
                <button
                    onClick={() => setCategory("jewelery")}
                    className={`px-2 py-1 border rounded text-sm ${category === "jewelery"? "bg-black text-white": "hover:bg-black hover:text-white"
                    }`}>
                    Jewelry
                </button>
                <button
                    onClick={() => setCategory("electronics")}
                    className={`px-2 py-1 border rounded text-sm ${category === "electronics"? "bg-black text-white": "hover:bg-black hover:text-white"
                    }`}>
                        Electronics
                    </button>
            </div>
            <div className='flex flex-wrap gap-6 justify-center py-10'>
                {filteredProducts.map((elem) => (
                    <Card key={elem.id} elem={elem} />
                ))}
            </div>

        </div>
    )
}

export default Products