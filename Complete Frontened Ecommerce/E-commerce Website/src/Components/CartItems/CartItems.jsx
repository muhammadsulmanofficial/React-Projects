import React, { useContext } from "react";
import "./CartItems.css";
import { ShopContext } from "../../Contexts/ShopContext";
import remove_icon from "../Assets/cart_cross_icon.png";

const CartItems = () => {
  const {
    all_product,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
  } = useContext(ShopContext);
  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Tittle</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr /> {/* Object.keys(cartItems) → IDs ki list banata hai, .map((id)) → har ID ko ek ek karke leta hai */}
      {Object.keys(cartItems).map((id) => { /* cart items me jo hamarey keys arrahey hein ussey ko hum map me id paramter say pass karrahey hein */
        const quantity = cartItems[id];

        if(quantity <=0) return null;

        const product = all_product.find((p) => p.id === Number(id));

        return (
          <div key={product.id}>
            <div className="cartitems-format cartitems-format-main">
              <img src={product.image} alt="" className="carticon-product" />
              <p className="product">{product.name}</p>
              <p className="product-price">${product.new_price}</p>
              <div className="cartitems-quantity">
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="decrease"
                >
                  -
                </button>
                <button>{quantity}</button>
                <button
                  onClick={() => addToCart(product.id)}
                  className="increase"
                >
                  +
                </button>
              </div>
              <p className="product-total-price">
                ${product.new_price * quantity}
              </p>
              <img
                className="cartitems-remove-icon"
                src={remove_icon}
                onClick={() => removeFromCart(product.id)}
                alt=""
              />{" "}
              {/* Jab user click karey cartItems sya hamara product remove ho jai ga */}
            </div>
            <hr />
          </div>
        );
      })}
      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>
          <div>
            <div className="cartitems-total-item">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <h3>Total</h3>
              <h3>${getTotalCartAmount()}</h3>
            </div>
          </div>
          <button>PROCEED TO CHECKOUT</button>
        </div>
        <div className="cartitems-promocode">
          <p>If you hava a promocode, Enter it here</p>
          <div className="cartitems-promobox">
            <input type="text" placeholder="promo code" />
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;

 