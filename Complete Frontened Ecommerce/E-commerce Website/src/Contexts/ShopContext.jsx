import React, { createContext, useState } from "react";
import all_product from '../Components/Assets/all_product'

export const ShopContext = createContext(null);

    const getDefaultCart = () => { 
        let cart = {};
        for(let i=1; i<=all_product.length; i++){
            cart[i] = 0; /* yeah cart object ko initialze karraha ha, matlab har product ka initial cart value 0 set karna */
        }
        console.log(cart);
        return cart; /* har product ki starting quantity 0 ha */
    }

const ShopContextProvider = ({children}) => {
    const [cartItems, setCartItems] = useState(() => getDefaultCart()); /* cartItems me hamarey quantity store ha */
    
    const addToCart = (itemId) => {
        setCartItems((prev) => ({
            ...prev,
            [itemId]:prev[itemId]+1 
        }));
        
        /* 
        addToCart(1)

        suppose prev me yeah ha 
        {
            1: 2,
            2: 0
        }
        
        Update: 
        [1]: prev[1] + 1 = 3

        Final State: 
        {
            1: 3,
            2: 0
        }
        
        */

    }
       
    const removeFromCart = (itemId) => { /* Add to Cart jaisa hi logic ha bus is may decrease ho raha ha */
           setCartItems((prev) => {
            const updated = {...prev};

            updated[itemId] = updated[itemId] - 1; /* Pehlye decrease */

            if(updated[itemId] === 0) delete updated[itemId]; /* Phir remove */

            return updated;

           });
    }

    const getTotalCartAmount = () => { /* Cart ka total calculate karta hai */
        let totalAmount = 0;
        for(const item in cartItems){ /* cart ki andar jitney bhi products hein unka total calculate karraha ha */
            console.log(item);
            if(cartItems[item] > 0){ /* cartItems[item] kya hai? us product ki quantity cartItems["1"] = 2,  2 > 0 sirf wo products lo jo cart me added hein*/
                let itemInfo = all_product.find((product) => product.id === Number(item));
                console.log(itemInfo);
                totalAmount = totalAmount + itemInfo.new_price * cartItems[item];
            }
        }
        return totalAmount;
    }

    const getTotalCartItems = () => {
        let totalItem = 0;
        for(const item in cartItems){
            if(cartItems[item] > 0) {
                totalItem+=cartItems[item];
            }
        }
        return totalItem;
    }


    const contextValue = {all_product, cartItems, addToCart, removeFromCart, getTotalCartAmount, getTotalCartItems};

    return (
        <ShopContext.Provider value={contextValue}>
            {children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;