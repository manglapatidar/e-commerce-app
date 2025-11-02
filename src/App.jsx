import React from 'react'
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Products from './pages/Products'

const App = () => {
  return (
    <>
    <Router>
       <Navbar/>
     <Routes>
      <Route path='/' element={<Home/>}/>
        <Route path='/products' element={<Products/>}/>
      <Route path='/products/:id' element={<ProductDetails/>}/>
      <Route path='/cart' element={<Cart/>}/>
     </Routes>
    <Footer/>
    </Router>
    
   
   
    </>
  )
}

export default App
