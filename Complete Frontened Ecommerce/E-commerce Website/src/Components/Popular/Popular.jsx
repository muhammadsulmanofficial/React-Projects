import React from 'react'
import './Popular.css'
import data_product from '../Assets/data'
import Item from '../Item/Item'

const Popular = () => {
  return (
    <div className='popular'>
        <h1>POPULAR IN WOMEN</h1>
        <div className="custom-line"></div>
        <div className="popular_item">
            {data_product.map((item) => (
                <Item key={item.id} {...item}/>
            ))}
        </div>
    </div>
  )
}

export default Popular