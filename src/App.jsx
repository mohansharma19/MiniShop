import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Navbar from './components/Navbar'
import Products from './components/Products'
import Cart from './pages/Cart'

import { CartProvider } from './context/CartContext'
import About from './pages/About'
import Home from './pages/Home'

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar />

        <Routes>

          <Route path='/products' element={<Products />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/about' element={<About />} />
          <Route path='/' element={<Home />} />
        </Routes>

      </CartProvider>
    </BrowserRouter>
  )
}

export default App