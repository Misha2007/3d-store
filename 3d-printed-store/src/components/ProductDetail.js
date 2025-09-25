// ProductDetail.js
import React from "react";
import { Link, useParams } from "react-router-dom";
import { PRODUCTS } from "../productData"; // Importing product data

export default function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product not found.</h2>
        <Link to="/" className="back-to-store-link">
          Go back to store
        </Link>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <Link to="/" className="back-to-store-link">
        &larr; Back to store
      </Link>
      <div className="product-detail-content">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-detail-image"
        />
        <div className="product-detail-info">
          <h1 className="product-detail-name">{product.name}</h1>
          <p className="product-detail-price">${product.price.toFixed(2)}</p>
          <p className="product-detail-description">{product.details}</p>
          <button
            className="add-to-cart-button"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
