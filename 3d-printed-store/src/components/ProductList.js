// ProductList.js
import React from "react";
import { Link } from "react-router-dom";
import { PRODUCTS } from "../productData"; // Importing product data

export default function ProductList({ addToCart }) {
  return (
    <div className="product-list">
      <h1 className="page-title">3D Printed Store</h1>
      <div className="product-grid">
        {PRODUCTS.map((product) => (
          <div className="product-card" key={product.id}>
            <Link to={`/product/${product.id}`} className="product-link">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="product-image"
              />
              <h2 className="product-name">{product.name}</h2>
              <p className="product-description">{product.description}</p>
              <p className="product-price">${product.price.toFixed(2)}</p>
            </Link>
            <button
              className="add-to-cart-button"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
