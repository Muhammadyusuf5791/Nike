import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/Home'
import Product1 from './components/Product1/Product1'
import Sport from './components/Sport/Sport'
import Reklama from './components/Reklama/Reklama'
import Product2 from './components/Product2/Product2'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Home />
      <Product1 />
      <Sport />
      <Reklama />
      <Product2 />
      <Footer />
    </div>
  )
}

export default App
