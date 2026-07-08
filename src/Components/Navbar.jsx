import React, { useContext, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LogIn, LogOut, Menu, ShoppingCart, Truck, UserPlus } from 'lucide-react'
import { AuthContext } from '../Data/AuthContext'

const Navbar = () => {
    const [active, setActive] = useState(false)
    const { user, logout } = useContext(AuthContext)
    const Navigate = useNavigate()
    const Menuclk = () => {
        setActive(!active)

    }


    return (
        <div className='fixed top-0 z-50 w-full'>
            <div className='flex justify-between lg:h-24 h-16 lg:px-28 px-6 items-center bg-gray-50'>
                <div className='font-bold text-xl md:text-2xl'>
                    <Link to={'/'}>React ECommerce</Link>
                </div>
                <div className='hidden lg:flex justify-around gap-4 '>
                    <NavLink to="/"
                        className={({ isActive }) =>
                            `text-md hover:text-black ${isActive ? "text-black" : "text-gray-600"
                            }`
                        }
                    >
                        Home
                    </NavLink><NavLink to="/products"
                        className={({ isActive }) =>
                            `text-md hover:text-black ${isActive ? "text-black" : "text-gray-600"
                            }`
                        }
                    >
                        Products
                    </NavLink><NavLink to="/about"
                        className={({ isActive }) =>
                            `text-md hover:text-black ${isActive ? "text-black" : "text-gray-600"
                            }`
                        }
                    >
                        About
                    </NavLink>
                    <NavLink to="/contact"
                        className={({ isActive }) =>
                            `text-md hover:text-black ${isActive ? "text-black" : "text-gray-600"
                            }`
                        }
                    >
                        Contact
                    </NavLink>
                    </div>

                <div className=' hidden lg:flex justify-around gap-4'>

                    {!user ? <Link className='bg-black text-white px-5 py-3 rounded-lg font-medium hover:bg-gray-800 transition-all duration-300 cursor-pointer flex  gap-2' to='/auth'><UserPlus /> Signup</Link> :
                        <div className='flex  gap-2 items-center'>
                            <p className='text-sm'>Hello, {user.email}</p>
                            <Link className='px-5 py-3 bg-black text-white rounded-xl font-semibold tracking-wide shadow-md hover:bg-gray-900 hover:shadow-lg active:scale-95 transition-all duration-300 flex gap-2' onClick={logout}><LogOut /> Logout</Link>
                        </div>}

                    <Link className='bg-gray-800 text-white px-5 py-3 rounded-lg font-medium hover:bg-black transition-all duration-300 cursor-pointer flex gap-2' to={'/checkout'}><ShoppingCart /> Cart</Link>
                </div>

                <div className='lg:hidden'>
                    <Link onClick={Menuclk}><Menu /></Link>
                </div>
            </div>



            <div className={active ? 'block' : 'hidden'}>
                <div className='h-fit w-full bg-white py-5 border-b rounded-4xl border-gray-400'>
                    <div className='flex flex-col gap-4 mx-5 py-2'>
                        <Link to='/' onClick={Menuclk} className='text-lg text-center rounded bg-gray-50 py-2 '>Home</Link>
                        <Link to='/products' onClick={Menuclk} className='text-lg text-center rounded bg-gray-50 py-2'>Products</Link>
                        <Link to='/about' onClick={Menuclk} className='text-lg text-center rounded bg-gray-50 py-2'>About</Link>
                        <Link to='/contact' onClick={Menuclk} className='text-lg text-center rounded bg-gray-50 py-2'>Contact</Link>
                    </div>
                    {user ? <div className='w-full flex justify-center mb-3'>
                        <p className='font-semibold text-gray-800 '>Hello, {user.email}</p>
                    </div> : ''}
                    <div className='md:hidden lg:hidden flex justify-center gap-4'>
                        {!user ? <Link onClick={Menuclk} className='bg-black text-white px-5 py-3 rounded-lg font-medium hover:bg-gray-800 transition-all duration-300 cursor-pointer flex  gap-2' to='/auth'><UserPlus /> Signup</Link> :
                            <Link onClick={Menuclk} className='bg-black text-white px-5 py-3 rounded-lg font-medium hover:bg-gray-800 transition-all duration-300 cursor-pointer flex  gap-2' onClick={logout}><LogOut /> Logout</Link>}
                        <Link onClick={Menuclk} className='bg-gray-800 text-white px-4 py-2 rounded-lg font-medium hover:bg-black transition-all duration-300 cursor-pointer items-center flex gap-2' to={'/checkout'}><ShoppingCart /> Cart</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar