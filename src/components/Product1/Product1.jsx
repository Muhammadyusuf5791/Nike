import React from 'react';
import './Product1.css';
import Data from '../../assets/Data';

const Product1 = () => {
  const shoes = Data[0].shoes;

  return (
    <div className='product1'>
    <div className="product-container">
      {shoes.map((item) => (
        <div key={item.id} className="product-card">
          <img src={item.image} alt={item.button} />
          <button>{item.button}</button>
        </div>
      ))}
    </div>
    </div>
  );
};

export default Product1;
