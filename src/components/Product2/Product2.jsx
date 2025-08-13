import React from 'react'
import './Product2.css'
import Data from '../../assets/Data'

const Product2 = () => {
    const products = Data[0].products
  return (
     <div className='product2'>
    <div className="product2-container">
      {products.map((item) => (
        <div key={item.id} className="product2-card">
          <img src={item.image} alt={item.button} />
          <button>{item.button}</button>
        </div>
      ))}
    </div>
    </div>
  )
}

export default Product2
