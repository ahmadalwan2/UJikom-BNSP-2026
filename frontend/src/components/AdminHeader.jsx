import React from 'react';
import { Link } from 'react-router-dom';

const AdminHeader = ({ searchTerm, setSearchTerm, title, subtitle }) => {
  const adminName = JSON.parse(localStorage.getItem('user') || '{}').name || 'Admin';

  return (
    <div className="admin-topbar" style={{ 
      padding: '1.5rem 3.5rem', 
      background: 'rgba(255, 255, 255, 0.7)', 
      backdropFilter: 'blur(15px) saturate(180%)', 
      borderBottom: '1px solid rgba(226, 232, 240, 0.8)', 
      position: 'sticky', 
      top: 0, 
      zIndex: 100,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-dark)', margin: 0, letterSpacing: '-0.02em' }}>
          {title}
        </h1>
        {subtitle && <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', margin: 0, fontWeight: '500' }}>{subtitle}</p>}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <div className="search-bar" style={{ 
          width: '350px', 
          background: 'rgba(241, 245, 249, 0.5)', 
          border: '1px solid #E2E8F0',
          padding: '0.6rem 1.2rem',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.8rem',
          transition: 'all 0.3s ease'
        }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#94A3B8' }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              background: 'transparent', 
              border: 'none', 
              outline: 'none', 
              width: '100%', 
              fontSize: '0.9rem',
              fontWeight: '500',
              color: 'var(--text-dark)'
            }}
          />
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingLeft: '1rem', borderLeft: '1px solid #E2E8F0' }}>
           <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-dark)' }}>{adminName}</div>
              <div style={{ fontSize: '0.7rem', fontWeight: '600', color: 'var(--text-light)' }}>Administrator</div>
           </div>
           <Link to="/admin/profile" className="admin-avatar" style={{ 
             background: 'var(--primary-gradient)', 
             width: '42px', 
             height: '42px', 
             borderRadius: '12px',
             display: 'flex',
             alignItems: 'center',
             justifyContent: 'center',
             color: 'white',
             fontWeight: '800',
             fontSize: '0.9rem',
             boxShadow: '0 4px 12px rgba(255, 107, 0, 0.3)',
             textDecoration: 'none'
           }}>
             {adminName.substring(0, 2).toUpperCase()}
           </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminHeader;
