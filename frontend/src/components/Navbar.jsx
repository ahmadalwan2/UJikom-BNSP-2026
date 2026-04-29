import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar" style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      right: 0, 
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid #f1f1f1',
      padding: '1.25rem 4rem',
      zIndex: 1000,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      transition: 'all 0.3s ease'
    }}>
      <style>{`
        .nav-link {
          color: #475569;
          text-decoration: none;
          font-weight: 500;
          font-size: 0.9rem;
          letter-spacing: 0.02em;
          transition: all 0.2s ease;
        }
        .nav-link:hover {
          color: var(--primary);
        }
        .logo-text {
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: -0.04em;
          color: #0f172a;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .btn-masuk {
          background: #0f172a;
          color: white;
          padding: 0.75rem 1.75rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.85rem;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .btn-masuk:hover {
          background: var(--primary);
          box-shadow: 0 4px 12px rgba(255, 92, 0, 0.2);
        }
      `}</style>

      <Link to="/" className="logo-text">
        <img src="/logo-lumira.svg" alt="Lumira Logo" style={{ height: '22px', width: 'auto' }} />
      </Link>

      <ul className="nav-links" style={{ display: 'flex', gap: '3rem', listStyle: 'none', margin: 0, padding: 0 }}>
        <li><a href="/#home" className="nav-link">Beranda</a></li>
        <li><a href="/#about" className="nav-link">Tentang</a></li>
        <li><a href="/#features" className="nav-link">Fitur</a></li>
        <li><a href="/#faq" className="nav-link">FAQ</a></li>
      </ul>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
         <Link to="/login" style={{ textDecoration: 'none', color: '#475569', fontSize: '0.85rem', fontWeight: '600' }}>Daftar</Link>
         <Link to="/login" style={{ textDecoration: 'none' }}>
           <button className="btn-masuk">Masuk</button>
         </Link>
      </div>
    </nav>
  );
};

export default Navbar;
