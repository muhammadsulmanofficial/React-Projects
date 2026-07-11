import React, { useContext } from 'react'
import './ProductDisplay.css'
import star_icon from '../Assets/star_icon.png'
import star_dull_icon from '../Assets/star_dull_icon.png'
import { ShopContext } from '../../Contexts/ShopContext'
import { useState } from 'react'

const ProductDisplay = ({product}) => {
    const [added, setAdded] = useState(false);
    const { addToCart } = useContext(ShopContext);

    const handleAdd = () => {
        addToCart(product.id);
        setAdded(true);

        setTimeout(() => {
            setAdded(false);
        }, 1000);
    }

  return (
    <div className='productdisplay'>
        <div className="productdisplay-left">
            <div className="productdisplay-img-list">
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
            </div>
            <div className="productdisplay-img">
                <img className='productdisplay-main-img' src={product.image} alt="" />
            </div>
        </div>
        <div className="productdisplay-right">
            <h1>{product.name}</h1>
            <div className='productdisplay-right-stars'>
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_dull_icon} alt="" />
                <p>(120)</p>
            </div>
            <div className="productdisplay-right-prices">
                <div className="productdisplay-right-price-old">${product.old_price}</div>
                <div className="productdisplay-right-price-new">${product.new_price}</div>
            </div>
            <div className="productdisplay-right-description">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque porro odit pariatur quam sequi eveniet ipsum nulla? Ratione, totam pariatur.
                Lorem ipsum dolor sit amet consectetur adipisicing.
            </div>
            <div className="productdisplay-right-size">
                <h1>Select Size</h1>
                <div className="productdisplay-right-sizes">
                    <div>S</div>
                    <div>M</div>
                    <div>L</div>
                    <div>XL</div>
                    <div>XXl</div>
                </div>
            </div>
            <button className="add-to-cart-btn" onClick={handleAdd}>{added ? "ADDED" : "ADD TO CART"}</button>
            <p className='productdisplay-right-category'><span>Category : 
            </span> Women, T-Shirt, Crop Top</p>
            <p className='productdisplay-right-category'><span>Modern : 
            </span> Modern, Latest</p>
        </div>
    </div>
  )
}

export default ProductDisplay