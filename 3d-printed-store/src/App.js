import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";

// Product data
const PRODUCTS = [
  {
    id: "1",
    name: "3D Printed Gear",
    description:
      "A high quality 3D printed gear perfect for your mechanical projects.",
    price: 19.99,
    imageUrl:
      "https://cdn.pixabay.com/photo/2017/01/25/17/39/gear-2000530_1280.png",
    details:
      "Made from durable PLA plastic with precision printing technology.",
  },
  {
    id: "2",
    name: "3D Printed Figurine",
    description: "A detailed 3D printed figurine to decorate your shelf.",
    price: 29.99,
    imageUrl:
      "https://cdn.pixabay.com/photo/1504274066651-8d31a536b11a?auto=format&fit=crop&w=600&q=80",
    details: "Printed with vibrant colors and smooth finish.",
  },
  {
    id: "3",
    name: "3D Printed Phone Case",
    description:
      "Custom designed 3D printed phone case to protect and style your phone.",
    price: 24.99,
    imageUrl:
      "https://cdn.pixabay.com/photo/2016/11/19/18/06/smartphone-1833419_1280.jpg",
    details: "Flexible and strong TPU material with a textured grip.",
  },
];

// Product list component
function ProductList({ addToCart }) {
  return (
    <div style={{ padding: 20 }}>
      <h1>3D Printed Store</h1>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {PRODUCTS.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 16,
              width: 250,
            }}
          >
            <Link
              to={`/product/${product.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <img
                src={product.imageUrl}
                alt={product.name}
                style={{
                  width: "100%",
                  height: 150,
                  objectFit: "cover",
                  borderRadius: 4,
                }}
              />
              <h2 style={{ marginTop: 12, fontSize: 18 }}>{product.name}</h2>
              <p style={{ color: "#555" }}>{product.description}</p>
              <p style={{ fontWeight: "bold" }}>${product.price.toFixed(2)}</p>
            </Link>
            <button
              style={{
                marginTop: 10,
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: 4,
                cursor: "pointer",
                width: "100%",
              }}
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

// Product detail component
function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Product not found.</h2>
        <Link to="/">Go back to store</Link>
      </div>
    );
  }
  return (
    <div style={{ padding: 20 }}>
      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "#007bff",
          marginBottom: 20,
          display: "inline-block",
        }}
      >
        &larr; Back to store
      </Link>
      <div style={{ display: "flex", gap: 40, alignItems: "flex-start" }}>
        <img
          src={product.imageUrl}
          alt={product.name}
          style={{
            width: 400,
            height: 400,
            objectFit: "cover",
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        />
        <div style={{ maxWidth: 400 }}>
          <h1>{product.name}</h1>
          <p style={{ fontSize: 18, fontWeight: "bold" }}>
            ${product.price.toFixed(2)}
          </p>
          <p style={{ marginTop: 12, lineHeight: 1.5 }}>{product.details}</p>
          <button
            style={{
              marginTop: 20,
              padding: "12px 24px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: 4,
              fontSize: 16,
              cursor: "pointer",
            }}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// Cart component
function Cart({ cart, addToCart, removeFromCart }) {
  const getTotalPrice = () =>
    cart.reduce((total, item) => total + item.price * item.quantity, 0);
  return (
    <aside
      style={{
        border: "1px solid #ddd",
        borderRadius: 6,
        padding: 15,
        backgroundColor: "#f9f9f9",
        margin: 20,
        maxWidth: 350,
        minWidth: 250,
        height: "fit-content",
      }}
    >
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul style={{ listStyleType: "none", padding: 0, margin: "10px 0" }}>
          {cart.map((item) => (
            <li
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
                gap: 10,
              }}
            >
              <div>
                {item.name} x {item.quantity}
              </div>
              <div style={{ display: "flex", gap: 5 }}>
                <button
                  style={{
                    border: "1px solid #ccc",
                    borderRadius: 4,
                    backgroundColor: "white",
                    cursor: "pointer",
                    width: 25,
                    height: 25,
                    fontWeight: "bold",
                    fontSize: 16,
                    lineHeight: 1,
                  }}
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove one ${item.name} from cart`}
                >
                  -
                </button>
                <button
                  style={{
                    border: "1px solid #ccc",
                    borderRadius: 4,
                    backgroundColor: "white",
                    cursor: "pointer",
                    width: 25,
                    height: 25,
                    fontWeight: "bold",
                    fontSize: 16,
                    lineHeight: 1,
                  }}
                  onClick={() => addToCart(item)}
                  aria-label={`Add one more ${item.name} to cart`}
                >
                  +
                </button>
              </div>
              <div>${(item.price * item.quantity).toFixed(2)}</div>
            </li>
          ))}
        </ul>
      )}
      <div
        style={{
          borderTop: "1px solid #ccc",
          paddingTop: 10,
          fontSize: "1.2rem",
          fontWeight: "bold",
          textAlign: "right",
        }}
      >
        Total: ${getTotalPrice().toFixed(2)}
      </div>
    </aside>
  );
}

// Main App
export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const productInCart = prevCart.find((item) => item.id === product.id);
      if (productInCart) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <Router>
      <div
        style={{
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          maxWidth: 1200,
          margin: "0 auto",
          padding: 20,
          backgroundColor: "#f9f9f9",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <header
          style={{
            textAlign: "center",
            marginBottom: 40,
          }}
        >
          <h1>3D Printed Store</h1>
          <p>Discover unique and customizable 3D printed products.</p>
        </header>
        <main style={{ display: "flex", gap: 40, flexGrow: 1 }}>
          <div style={{ flex: 3 }}>
            <Routes>
              <Route path="/" element={<ProductList addToCart={addToCart} />} />
              <Route
                path="/product/:id"
                element={<ProductDetail addToCart={addToCart} />}
              />
            </Routes>
          </div>
          <Cart
            cart={cart}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
          />
        </main>
        <footer
          style={{
            textAlign: "center",
            padding: 15,
            fontSize: "0.85rem",
            color: "#777",
          }}
        >
          © 2024 3D Printed Store. All rights reserved.
        </footer>
      </div>
    </Router>
  );
}
