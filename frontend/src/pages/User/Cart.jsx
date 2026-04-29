import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import AOS from 'aos';

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(savedCart);
  }, []);

  const updateQuantity = (id, delta) => {
    const newCart = cartItems.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    );
    setCartItems(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const removeItem = (id) => {
    const newCart = cartItems.filter(item => item.id !== id);
    setCartItems(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="cart-page">
      <UserNavbar />
      
      <div className="container section" style={{paddingTop: '8rem'}}>
        <div className="section-head">
          <h1 className="section-title">Keranjang Belanja</h1>
        </div>

        {cartItems.length > 0 ? (
          <div className="cart-layout">
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p className="price">IDR {item.price.toLocaleString('id-ID')}</p>
                  </div>
                  <div className="quantity-selector">
                    <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                  <div className="total-price">
                    IDR {(item.price * item.quantity).toLocaleString('id-ID')}
                  </div>
                  <button className="remove-btn" onClick={() => removeItem(item.id)}>🗑️</button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Ringkasan Belanja</h3>
              <div className="summary-item">
                <span>Total Harga ({cartItems.length} Produk)</span>
                <span>IDR {subtotal.toLocaleString('id-ID')}</span>
              </div>
              <div className="summary-item">
                <span>Biaya Pengiriman</span>
                <span style={{color: 'var(--primary)', fontWeight: '500'}}>Gratis</span>
              </div>
              <div className="summary-total">
                <span>Total Bayar</span>
                <span>IDR {subtotal.toLocaleString('id-ID')}</span>
              </div>
              <button className="btn-primary checkout-btn" onClick={() => navigate('/checkout')}>Lanjut ke Checkout</button>
            </div>
          </div>
        ) : (
          <div className="empty-cart">
            <div style={{fontSize: '5rem', marginBottom: '1rem'}}>🛒</div>
            <h2>Keranjang Anda Kosong</h2>
            <p>Yuk, cari produk premium favoritmu sekarang!</p>
            <button className="btn-primary" onClick={() => navigate('/products')} style={{marginTop: '2rem'}}>Mulai Belanja</button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
