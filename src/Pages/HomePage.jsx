import React from 'react'
import Products from './Products'

const HomePage = () => {
  return (
    <div>
        <div className='relative'>
            <img src="https://reactjs-ecommerce-app.vercel.app/assets/main.png.jpg" alt="hero_image" 
            className='w-[99%] object-cover mx-3 rounded '/>

            <div className="absolute inset-0 flex flex-col lg:py-48 lg:px-30 py-15 px-10">
                <h2 className='text-white lg:text-[40px] text-[30px] font-thin'>New Season Arrivals</h2>
                <p className='hidden md:block font-md text-white text-xl mt-1'>This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
            </div>
        </div>
        <Products />

    </div>
  )
}

export default HomePage