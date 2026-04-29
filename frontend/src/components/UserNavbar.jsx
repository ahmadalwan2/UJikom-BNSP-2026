import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

const UserNavbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
    }
  };

  return (
    <nav className="navbar user-navbar" style={{ 
      position: 'fixed', 
      top: '1.25rem', 
      left: '50%', 
      transform: 'translateX(-50%)',
      width: 'max-content',
      minWidth: '700px',
      borderRadius: '100px',
      background: 'rgba(255, 255, 255, 0.7)',
      backdropFilter: 'blur(20px) saturate(180%)',
      border: '1px solid rgba(226, 232, 240, 0.8)',
      boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.1)',
      padding: '0.6rem 1rem',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      gap: '2rem'
    }}>
      <Link to="/home" className="logo" style={{ display: 'flex', alignItems: 'center', paddingLeft: '1rem' }}>
        <img src="/logo-lumira.svg" alt="Lumira Logo" style={{ height: '18px', width: 'auto' }} />
      </Link>

      <div style={{ width: '1px', height: '24px', background: 'rgba(0,0,0,0.1)' }}></div>

      <ul className="nav-links" style={{ display: 'flex', gap: '2rem', listStyle: 'none', margin: 0, padding: 0 }}>
        <li>
          <NavLink to="/home" style={({ isActive }) => ({
            fontWeight: '600',
            fontSize: '0.85rem',
            color: isActive ? 'var(--primary)' : 'var(--text-dark)',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          })}>Home</NavLink>
        </li>
        <li>
          <NavLink to="/products" style={({ isActive }) => ({
            fontWeight: '600',
            fontSize: '0.85rem',
            color: isActive ? 'var(--primary)' : 'var(--text-dark)',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          })}>Shop</NavLink>
        </li>
        <li>
          <NavLink to="/orders" style={({ isActive }) => ({
            fontWeight: '600',
            fontSize: '0.85rem',
            color: isActive ? 'var(--primary)' : 'var(--text-dark)',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          })}>Orders</NavLink>
        </li>
      </ul>

      <div style={{ width: '1px', height: '24px', background: 'rgba(0,0,0,0.1)' }}></div>

      <form onSubmit={handleSearch} style={{ position: 'relative', flex: 1 }}>
        <input 
          type="text" 
          placeholder="Search items..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            background: 'rgba(0,0,0,0.03)',
            border: 'none',
            borderRadius: '100px',
            padding: '0.6rem 1.25rem',
            fontSize: '0.85rem',
            width: '180px',
            outline: 'none',
            transition: 'all 0.3s ease'
          }}
          onFocus={(e) => {
            e.target.style.width = '240px';
            e.target.style.background = 'white';
            e.target.style.boxShadow = '0 0 0 2px var(--primary-soft)';
          }}
          onBlur={(e) => {
            e.target.style.width = '180px';
            e.target.style.background = 'rgba(0,0,0,0.03)';
            e.target.style.boxShadow = 'none';
          }}
        />
      </form>

      <div className="nav-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center', paddingRight: '0.5rem' }}>
        <Link to="/cart" className="nav-icon" style={{ 
          position: 'relative', 
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-dark)',
          transition: 'all 0.3s ease'
        }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.05)'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          {cartCount > 0 && (
            <span style={{ 
              position: 'absolute', 
              top: '4px', 
              right: '4px', 
              background: 'var(--primary)', 
              color: 'white', 
              fontSize: '0.6rem', 
              width: '16px', 
              height: '16px', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontWeight: '700'
            }}>{cartCount}</span>
          )}
        </Link>
        <Link to="/profile" style={{ 
          width: '40px', 
          height: '40px', 
          borderRadius: '50%', 
          background: 'var(--text-dark)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          color: 'white',
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
          transition: 'transform 0.3s ease'
        }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        </Link>
      </div>
    </nav>
  );
};

export default UserNavbar;
