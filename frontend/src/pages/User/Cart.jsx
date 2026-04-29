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
      
      <div className="container" style={{paddingTop: '10rem', paddingBottom: '8rem'}}>
        <header style={{ marginBottom: '4rem' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '500', letterSpacing: '-0.04em' }}>Your Selection</h1>
          <p style={{ color: 'var(--text-light)' }}>Review your curated items before proceeding to secure checkout.</p>
        </header>

        {cartItems.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '5rem', alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {cartItems.map(item => (
                <div key={item.id} style={{ 
                  background: 'white', 
                  padding: '1.5rem', 
                  borderRadius: '24px', 
                  border: '1px solid var(--border)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '2rem' 
                }}>
                  <div style={{ width: '100px', height: '100px', borderRadius: '16px', overflow: 'hidden', background: '#F8FAFC' }}>
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>{item.name}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', fontWeight: '500' }}>IDR {item.price.toLocaleString('id-ID')}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: '#F8FAFC', padding: '0.4rem', borderRadius: '12px' }}>
                    <button onClick={() => updateQuantity(item.id, -1)} style={{ width: '32px', height: '32px', borderRadius: '8px', border: 'none', background: 'white', cursor: 'pointer', fontWeight: '700' }}>-</button>
                    <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: '700' }}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} style={{ width: '32px', height: '32px', borderRadius: '8px', border: 'none', background: 'white', cursor: 'pointer', fontWeight: '700' }}>+</button>
                  </div>
                  <div style={{ width: '140px', textAlign: 'right', fontWeight: '700', fontSize: '1.1rem' }}>
                    IDR {(item.price * item.quantity).toLocaleString('id-ID')}
                  </div>
                  <button onClick={() => removeItem(item.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', opacity: 0.3, transition: 'opacity 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.opacity = 1} onMouseOut={(e) => e.currentTarget.style.opacity = 0.3}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                  </button>
                </div>
              ))}
            </div>

            <div style={{ background: 'var(--text-dark)', color: 'white', padding: '3.5rem', borderRadius: '32px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', position: 'sticky', top: '120px' }}>
              <h3 style={{ fontSize: '1.75rem', marginBottom: '3rem', fontWeight: '500' }}>Order Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.6, fontSize: '0.95rem' }}>
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span>IDR {subtotal.toLocaleString('id-ID')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.6, fontSize: '0.95rem' }}>
                  <span>Shipping Protocol</span>
                  <span style={{ color: 'var(--primary)', fontWeight: '700' }}>Complimentary</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }}>
                <span style={{ opacity: 0.5, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Total Investment</span>
                <span style={{ fontSize: '2.5rem', fontWeight: '500', color: 'var(--primary)', letterSpacing: '-0.02em' }}>IDR {subtotal.toLocaleString('id-ID')}</span>
              </div>
              <button className="btn-primary" onClick={() => navigate('/checkout')} style={{ width: '100%', padding: '1.25rem', borderRadius: '16px', fontSize: '1rem', background: 'var(--primary)', border: 'none' }}>
                Secure Checkout
              </button>
              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '0.5rem', opacity: 0.4 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                <span style={{ fontSize: '0.65rem', fontWeight: '800', letterSpacing: '1px' }}>ENCRYPTED END-TO-END</span>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '10rem 0', background: 'white', borderRadius: '40px', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '4rem', marginBottom: '2rem', opacity: 0.2 }}>📭</div>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Empty Collection</h2>
            <p style={{ color: 'var(--text-light)', marginBottom: '3rem' }}>Your shopping bag is currently awaiting its first premium item.</p>
            <button className="btn-primary" onClick={() => navigate('/products')} style={{ padding: '1rem 3rem', borderRadius: '14px' }}>Begin Curating</button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
