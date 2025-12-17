import React, { useEffect, useState } from 'react';
import PRODUCTS from '../productsData';
import { Link } from 'react-router-dom';

const getLocalImage = (id) => {
  // local mapping similar to ProductDetail
  try {
    // dynamic imports not necessary; map manually
    // these paths mirror existing assets used elsewhere
    switch(id) {
      case 1: return require('../assets/mug.jpg');
      case 2: return require('../assets/headphones.jpg');
      case 3: return require('../assets/wallet.jpg');
      case 4: return require('../assets/chair.jpg');
      case 5: return require('../assets/laptop.jpg');
      default: return require('../assets/mug.jpg');
    }
  } catch (e) { return ''; }
}

function AddedProducts() {
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem('savedProducts') || '[]');
      setSaved(list);
    } catch (e) { setSaved([]); }
  }, []);

  const removeItem = (id) => {
    const list = JSON.parse(localStorage.getItem('savedProducts') || '[]');
    const updated = list.filter(p => p.id !== id);
    localStorage.setItem('savedProducts', JSON.stringify(updated));
    setSaved(updated);
  };

  if (!saved.length) {
    return (
      <div className="home-container container" style={{ marginTop: 30 }}>
        <h2>Saved Products</h2>
        <p className="muted">You haven't saved any products yet.</p>
      </div>
    );
  }

  return (
    <div className="home-container container" style={{ marginTop: 20 }}>
      <h2>Saved Products</h2>
      <div className="product-list-grid">
        {saved.map(item => {
          const product = PRODUCTS.find(p => p.id === item.id) || item;
          return (
            <div className="product-card" key={item.id}>
              <div className="product-image-container">
                <img src={getLocalImage(item.id)} alt={product.name} className="product-image" />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-description muted">Rs. {product.price?.toFixed ? product.price.toFixed(2) : product.price}</p>
              </div>
              <div className="product-footer">
                <Link to={`/product/${item.id}`} className="nav-link">View</Link>
                <div>
                  <button className="action-btn" style={{ marginRight: 8 }} onClick={() => removeItem(item.id)}>Remove</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AddedProducts;
