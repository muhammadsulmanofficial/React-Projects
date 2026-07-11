import React from 'react'
import './RelatedProducts.css'
import data_product from '../Assets/data'
import Item from '../Item/Item'

const RelatedProducts = () => {
  return (
    <div className='relatedproducts'>
        <h1>Related Products</h1>
        <div className="custom-line"></div>
        <div className="relatedproducts-item">
            {data_product.map((item) => (
                <Item key={item.id} {...item}/>
            ))}
        </div>
    </div>
  )
}

export default RelatedProducts