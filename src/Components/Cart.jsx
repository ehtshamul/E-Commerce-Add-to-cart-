// Components/Cart.js
import React from 'react';
import './Cart.css'; // optional for styling
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart ,incrementQuantity,decrementQuantity } from '../store/cartSlice';

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const handleRemoveFromCart = (item) => {
    dispatch(removeFromCart(item));
  };

  return (
    <div className="cart">
        <div className='header'>
            <h2>Shopping Cart</h2>
            <hr />
             </div>
        <div className="cart-items">
            {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                cartItems.map((item) => (
                    <div className="cart-item" key={item.id}>
                        
                        <h3>{item.title}</h3>
                        <p>${item.price}</p>
                        <div className="quantity-controls">
                            <button onClick={() => dispatch(decrementQuantity(item))}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => dispatch(incrementQuantity(item))}>+</button>
                        </div>
                        <button  className='remove' onClick={() => handleRemoveFromCart(item)}>Remove</button>
                       
                        
                       
                    </div>
                    
                ))
            )}
        </div>
        <div className='total_price'>Total: ${(cartItems.reduce((total, item) => total + item.price * item.quantity, 0)).toFixed(2)}</div>
        </div>
  );
};

export default Cart;
