import React from 'react';
import './ProductStyles.css';

const Home = () => {
  return (
    <div className="home-container container" style={{ marginTop: 60 }}>
      <h1>Welcome to the E-Commerce Website</h1>
      <p className="muted">Browse products from the Products page.</p>
    </div>
  );
};

export default Home;