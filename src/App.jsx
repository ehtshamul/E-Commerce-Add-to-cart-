// App.js
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Cart from './Components/Cart';
import ProductList from './Components/Product';
import './App.css';

const App = () => {
  const [showCart, setShowCart] = useState(false);

  // Get cart items from Redux store
  const cartItems = useSelector((state) => state.cart.items);

  const toggleCart = () => {
    setShowCart((prev) => !prev);
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div>
      <div className="header_name">
        <div className="header_logo">TechStore</div>
        <div
          className="header_cart"
          onClick={toggleCart}
          style={{ cursor: 'pointer' }}
        >
          {showCart ? 'Hide Cart' : 'Show Cart'} ({cartItems.length})
        </div>
      
      </div>
      <div className="header_total">
          <div className="cart-summary">
        <p>Items in Cart: {cartItems.length}</p>
        <p>Total Price: ${totalPrice.toFixed(2)}</p>
      </div>
      </div>

      {showCart && <Cart />}
      <ProductList />

      {/* Cart Summary */}
      
    </div>
  );
};

export default App;
