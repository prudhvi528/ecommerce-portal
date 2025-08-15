import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { cart } = useCart();

  return (
    <header style={{ backgroundColor: '#232f3e', padding: '20px', color: 'white', display: 'flex', justifyContent: 'space-between' }}>
      <h2>E Commerce portal</h2>
      <nav>
        <Link to="/" style={{ color: 'white', marginRight: '15px' }}>Home</Link>
        <Link to="/cart" style={{ color: 'white', marginRight: '15px' }}>
          🛒 Cart ({cart.length})
        </Link>
        <Link to="/login" style={{ color: 'white', marginRight: '15px' }}>Login</Link>
        <Link to="/signup" style={{ color: 'white' }}>Sign Up</Link>
      </nav>
    </header>
  );
};

export default Header;
