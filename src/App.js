import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Cart from './pages/cart';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<ProductListWrapper />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
</Routes>
    </Router>
  );
}

// Wrapper component to reuse existing logic
const ProductListWrapper = () => {
  const products = [
    { name: 'Laptop', price: '$999', image: 'https://via.placeholder.com/200' },
    { name: 'Phone', price: '$699', image: 'https://via.placeholder.com/200' },
    { name: 'Headphones', price: '$199', image: 'https://via.placeholder.com/200' },
  ];

  const addToCart = (product) => {
    alert(`${product.name} added to cart`);
  };

  return <ProductList products={products} addToCart={addToCart} />;
};

export default App;
