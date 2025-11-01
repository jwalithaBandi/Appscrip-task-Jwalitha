import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h4>{product.title}</h4>
      <p className="price">${product.price}</p>
      <button>Add to Cart</button>
    </div>
  );
};

export default ProductCard;