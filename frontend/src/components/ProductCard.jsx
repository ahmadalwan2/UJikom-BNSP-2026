import React from 'react';
import { Link } from 'react-router-dom';
import { showToast } from '../utils/swal';

const ProductCard = ({ product }) => {
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
    showToast(`${product.name} ditambahkan ke keranjang`, 'success');
  };

  return (
    <div className="product-card" data-aos="fade-up">
      <div className="product-image-container">
        <Link to={`/products/${product.id}`} className="product-image-link">
          <img src={product.image} alt={product.name} />
          <div className="image-overlay"></div>
        </Link>
        <button className="card-action-btn" onClick={handleAddToCart} title="Tambah ke Keranjang">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
        </button>
      </div>
      
      <div className="product-card-content">
        <div className="product-card-info">
          <span className="product-category">{product.Category?.name || 'Essential'}</span>
          <h3 className="product-card-title">
            <Link to={`/products/${product.id}`}>{product.name}</Link>
          </h3>
        </div>
        <div className="product-card-footer">
          <div className="product-card-price">
            <span className="currency">IDR</span>
            <span className="amount">{product.price.toLocaleString('id-ID')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
