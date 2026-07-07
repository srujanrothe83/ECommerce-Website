import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import HomePage from './Pages/HomePage'
import Products from './Pages/Products'
import Auth from './Pages/Auth'
import AuthProvider from './Data/AuthContext'
import Footer from './Components/Footer'
import About from './Pages/About'
import ProductDetails from './Pages/ProductDetails'
import Contact from './Pages/Contact'
import CartProvider from './Data/CartContext'
import Checkout from './Pages/Checkout'


const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
      <div className='mt-16 lg:mt-24 max-w-[100vw]'>
        <Navbar />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/products' element={<Products />} />
          <Route path='/products/:id' element={<ProductDetails />} />
          <Route path='/auth' element={<Auth />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/checkout' element={<Checkout />} />
        </Routes>
        <Footer />
      </div>
      </CartProvider>
    </AuthProvider>
  )
}

export default App