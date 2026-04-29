import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import AOS from 'aos';
import { showToast } from '../../utils/swal';

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    loadCart();
    
    const handleCartUpdate = () => loadCart();
    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, []);

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(savedCart);
  };

  const updateQuantity = (id, delta) => {
    const newCart = cartItems.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    );
    saveCart(newCart);
  };

  const removeItem = (id) => {
    const newCart = cartItems.filter(item => item.id !== id);
    saveCart(newCart);
    showToast('Produk dihapus dari keranjang', 'info');
  };

  const saveCart = (newCart) => {
    setCartItems(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="cart-page">
      <UserNavbar />
      
      <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem' }}>
        <div className="section-head" data-aos="fade-up">
          <span className="subtitle">SHOPPING BAG</span>
          <h1 className="section-title">Keranjang Belanja</h1>
        </div>

        {cartItems.length > 0 ? (
          <div className="cart-layout-grid">
            <div className="cart-items-column" data-aos="fade-right">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item-card glass">
                  <div className="item-main">
                    <div className="item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="item-info">
                      <span className="item-category">{item.Category?.name || 'Essential'}</span>
                      <h3>{item.name}</h3>
                      <p className="item-price-unit">IDR {item.price.toLocaleString('id-ID')}</p>
                    </div>
                  </div>
                  
                  <div className="item-actions">
                    <div className="quantity-control glass">
                      <button onClick={() => updateQuantity(item.id, -1)} disabled={item.quantity <= 1}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                    <div className="item-total">
                      IDR {(item.price * item.quantity).toLocaleString('id-ID')}
                    </div>
                    <button className="item-remove" onClick={() => removeItem(item.id)}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="cart-summary-column" data-aos="fade-left">
              <div className="summary-card glass">
                <h3 className="summary-title">Ringkasan Pesanan</h3>
                <div className="summary-details">
                  <div className="summary-row">
                    <span>Subtotal ({cartItems.length} produk)</span>
                    <span>IDR {subtotal.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="summary-row">
                    <span>Pengiriman</span>
                    <span className="free-tag">Gratis</span>
                  </div>
                  <div className="summary-row">
                    <span>Pajak (Estimasi)</span>
                    <span>Termasuk</span>
                  </div>
                </div>
                <div className="summary-total-row">
                  <span>Total Bayar</span>
                  <span className="total-amount">IDR {subtotal.toLocaleString('id-ID')}</span>
                </div>
                <button className="btn-primary checkout-btn-large" onClick={() => navigate('/checkout')}>
                  Lanjut ke Pembayaran
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
                <p className="secure-checkout">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                  Pembayaran Aman & Terenkripsi
                </p>
              </div>
            </aside>
          </div>
        ) : (
          <div className="empty-cart-state glass" data-aos="zoom-in">
            <div className="empty-cart-visual">🛒</div>
            <h2>Tas Belanja Anda Kosong</h2>
            <p>Sepertinya Anda belum menambahkan koleksi premium kami ke dalam tas.</p>
            <button className="btn-primary" onClick={() => navigate('/products')}>
              Mulai Belanja
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
