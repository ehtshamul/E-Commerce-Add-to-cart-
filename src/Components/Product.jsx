import React, { useEffect, useState } from 'react';
import './product.css';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

function ProductList() {
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then((response) => response.json())
      .then((data) => {
        console.log(data.products);
        setProducts(data.products);
      })
      .catch((error) => console.error('Error fetching products:', error));
  }, []);
  const handleAddtoCart = (product) => {
    dispatch(addToCart(product));
  }

  return (
    <div className="product-list">
      <h2>Featured Products</h2>
      <p>Discover our latest collection of premium tech products</p>
      <div className="products-card">
        {products.map((item, index) => (
          <div className="product-item" key={index}>
            <img src={item.thumbnail} alt={item.title} />
            <h3>{item.title}</h3>
            <p>${item.price}</p>
            <button onClick={() => handleAddtoCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
