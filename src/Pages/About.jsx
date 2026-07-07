import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {

    
  return (
    <div className='flex justify-center items-center flex-col lg:mt-35 lg:mx-15 mt-20 mx-5'>
        <h2 className='text-4xl text-gray-800 font-bold'>About Us</h2>
        <div className='h-[1.1px] w-full bg-gray-300 mx-2 mt-4 mb-5'></div>
        <p className='lg:mx-25 font-thin text-base leading-7 tracking-wide'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed minus atque nemo sapiente laborum laudantium recusandae eius non obcaecati, repudiandae et earum aperiam ex excepturi! Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat ratione quod fuga praesentium consequuntur eaque, deserunt dolor quibusdam? Incidunt animi iure laboriosam consequatur, numquam necessitatibus voluptatem illo molestias quisquam saepe? Nesciunt perspiciatis, nulla rerum architecto soluta est vero enim. Explicabo aliquam alias, possimus repellendus reiciendis earum nam ea excepturi consectetur. Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque suscipit possimus deserunt. Ipsa cumque eligendi similique sapiente ab veniam nulla aliquam, expedita eius quae dolorem explicabo, nobis at numquam rem obcaecati assumenda molestiae? Minima alias laboriosam dolores sit suscipit libero sequi non vitae impedit. Cupiditate impedit eligendi neque veritatis accusantium.</p>
        <div className='h-[1.1px] w-full bg-gray-300 mx-2 mt-4 mb-5'></div>

        <div className='flex justify-center flex-col items-center'>
            <h2 className='text-3xl text-gray-800 font-semibold'>Our Products</h2>
            <div className='my-10 flex justify-center items-center flex-wrap w-full gap-15'>

                <div className='lg:h-90 h-90 py-5 border lg:w-100 w-[80%] rounded-3xl'>
                <Link to='/products' className='flex flex-col justify-center items-center'>
                    <img className='object-cover p-4 h-70' src="https://images.unsplash.com/photo-1630167146816-e1f4ff99c00c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fG1lbidzJTIwY2xvdGhpbmd8ZW58MHwyfDB8fHww" alt="image" />
                    <h2 className='text-2xl font-semibold text-gray-800'>Men's Clothing</h2>
                </Link>
                </div>
                
                <div className='lg:h-90 h-90 py-5 border lg:w-100 w-[80%] rounded-3xl'>
                <Link to='/products' className='flex flex-col justify-center items-center'>
                    <img className='object-cover p-4 h-70' src="https://images.unsplash.com/photo-1578909541713-3451b5400dbc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d29tZW4ncyUyMGNsb3RoaW5nfGVufDB8MnwwfHx8MA%3D%3D" alt="image" />
                    <h2 className='text-2xl font-semibold text-gray-800'>Women's Clothing</h2>
                </Link>
                </div>

                <div className='lg:h-90 h-90 py-5 border lg:w-100 w-[80%] rounded-3xl'>
                <Link to='/products' className='flex flex-col justify-center items-center'>
                    <img className='object-cover p-4 h-70' src="https://images.unsplash.com/photo-1758995116106-113264be5365?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z29sZCUyMG5lY2tsYWNlJTIwbHV4dXJ5fGVufDB8MnwwfHx8MA%3D%3D" alt="image" />
                    <h2 className='text-2xl font-semibold text-gray-800'>Jwelery</h2>
                </Link>
                </div>

                <div className='lg:h-90 h-90 py-5 border lg:w-100 w-[80%] rounded-3xl'>
                <Link to='/products' className='flex flex-col justify-center items-center'>
                    <img className='object-cover p-4 h-70' src="https://images.unsplash.com/photo-1577375729078-820d5283031c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fENvbXB1dGVyJTIwc2V0dXB8ZW58MHwyfDB8fHww" alt="image" />
                    <h2 className='text-2xl font-semibold text-gray-800'>Electronics</h2>
                </Link>
                </div>


            </div>
        </div>
    </div>
  )
}

export default About