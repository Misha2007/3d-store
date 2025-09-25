// Cart.js
import React from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

export default function Cart({ cart, addToCart, removeFromCart, clearCart }) {
  const getTotalPrice = () =>
    cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <aside className="cart">
      <h2 className="cart-title">Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is looking a little empty.</p>
      ) : (
        <>
          <ul className="cart-items">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <span>{item.name}</span>
                  <span>
                    ${item.price.toFixed(2)} x {item.quantity}
                  </span>
                </div>
                <div className="cart-item-actions">
                  <button onClick={() => removeFromCart(item.id)}>
                    <FaMinus />
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => addToCart(item)}>
                    <FaPlus />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-total">Total: ${getTotalPrice().toFixed(2)}</div>
          <button className="clear-cart-button" onClick={clearCart}>
            Clear Cart
          </button>
        </>
      )}
    </aside>
  );
}
