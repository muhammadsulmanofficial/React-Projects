import React, { useContext, useEffect, useState } from "react";
import "./CSS/ShopCategory.css";
import { ShopContext } from "../Contexts/ShopContext";
import dropdown_icon from "../Components/Assets/dropdown_icon.png";
import Item from "../Components/Item/Item";

const ShopCategory = ({ banner, category }) => {
  const [visibleCount, setVisibleCount] = useState(8);
  console.log(visibleCount);

  const { all_product } = useContext(ShopContext);


  const handleExploreMore = () => {
    setVisibleCount(prev => Math.min(prev+4, 12));
  } 

  const filteredProducts = all_product.filter((item) => item.category === category);
  const visibleProducts = filteredProducts.slice(0, visibleCount);


  useEffect(() => {
    setVisibleCount(8);
  },[category]);

  return (
    <div className="shop-category">
      <img className="shopcategory-banner" src={banner} alt="" />
      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1-12</span> out of 36 products
        </p>
        <div className="shopcategory-sort">
          Sort by <img src={dropdown_icon} alt="" />
        </div>
      </div>
      <div className="shopcategory-products">
        {
          visibleProducts.map((item) => (
            <Item key={item.id} {...item}/>
          ))
        }
      </div>
      <div onClick={handleExploreMore} className="shopcategory-loadmore">
        Explore More
      </div>
    </div>
  );
};

export default ShopCategory;
