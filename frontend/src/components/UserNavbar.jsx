import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const UserNavbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
    }
  };

  return (
    <nav className="navbar user-navbar" style={{ 
      position: 'fixed', 
      top: '1.5rem', 
      left: '2rem', 
      right: '2rem', 
      width: 'auto',
      borderRadius: '100px',
      background: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      boxShadow: 'var(--shadow-lg)',
      padding: '0.75rem 2.5rem',
      zIndex: 1000
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '100%' }}>
        <Link to="/home" className="logo" style={{ display: 'flex', alignItems: 'center' }}>
          <img src="/logo-lumira.svg" alt="Lumira Logo" style={{ height: '20px', width: 'auto' }} />
        </Link>

        <ul className="nav-links" style={{ display: 'flex', gap: '3rem', listStyle: 'none' }}>
          <li><Link to="/home" className="nav-link" style={{ fontWeight: '500', fontSize: '0.95rem', color: 'var(--text-dark)' }}>Beranda</Link></li>
          <li><Link to="/products" className="nav-link" style={{ fontWeight: '500', fontSize: '0.95rem', color: 'var(--text-dark)' }}>Belanja</Link></li>
          <li><Link to="/profile" className="nav-link" style={{ fontWeight: '500', fontSize: '0.95rem', color: 'var(--text-dark)' }}>Akun</Link></li>
        </ul>

        <div className="nav-actions" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link to="/cart" className="nav-icon" style={{ position: 'relative', fontSize: '1.25rem', color: 'var(--text-dark)' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
            <span className="cart-badge" style={{ 
              position: 'absolute', 
              top: '-8px', 
              right: '-8px', 
              background: 'var(--primary)', 
              color: 'white', 
              fontSize: '0.7rem', 
              width: '18px', 
              height: '18px', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontWeight: '600'
            }}>3</span>
          </Link>
          <Link to="/profile" style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            background: 'var(--text-dark)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: 'white'
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default UserNavbar;
