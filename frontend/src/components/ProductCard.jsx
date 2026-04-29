import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  // Enhanced image fallback for premium look
  const getImageUrl = (url, name) => {
    if (url && url !== 'https://via.placeholder.com/150' && !url.includes('placeholder')) {
      return url;
    }
    const query = encodeURIComponent(name || 'luxury product');
    return `https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop&q=${query}`;
  };

  return (
    <div className="product-card" data-aos="fade-up" style={{
      background: 'white',
      borderRadius: '24px',
      overflow: 'hidden',
      border: '1px solid rgba(226, 232, 240, 0.6)',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative'
    }}>
      <div className="product-image-container" style={{
        position: 'relative',
        aspectRatio: '1/1',
        overflow: 'hidden',
        background: '#F8FAFC'
      }}>
        <Link to={`/products/${product.id}`}>
          <img 
            src={getImageUrl(product.image, product.name)} 
            alt={product.name} 
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
            className="card-img"
          />
        </Link>
        <button className="card-action-btn" title="Add to Cart" style={{
          position: 'absolute',
          bottom: '1.25rem',
          right: '1.25rem',
          width: '44px',
          height: '44px',
          background: 'white',
          border: 'none',
          borderRadius: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#0F172A',
          boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
          transform: 'translateY(20px)',
          opacity: 0,
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer',
          zIndex: 5
        }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
        </button>
      </div>
      
      <div className="product-card-content" style={{
        padding: '1.5rem',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem'
      }}>
        <span className="product-category" style={{
          fontSize: '0.65rem',
          fontWeight: '700',
          color: 'var(--text-light)',
          textTransform: 'uppercase',
          letterSpacing: '1.5px'
        }}>{product.Category?.name || 'Collection'}</span>
        <h3 className="product-card-title" style={{
          fontSize: '1.1rem',
          fontWeight: '600',
          lineHeight: '1.4',
          margin: 0
        }}>
          <Link to={`/products/${product.id}`} style={{ color: 'var(--text-dark)', transition: 'color 0.3s ease' }}>{product.name}</Link>
        </h3>
        <div className="product-card-price" style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          color: 'var(--primary)',
          marginTop: 'auto'
        }}>
          IDR {product.price.toLocaleString('id-ID')}
        </div>
      </div>

      <style>{`
        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 30px 60px -15px rgba(0,0,0,0.1);
          border-color: rgba(255, 92, 0, 0.2);
        }
        .product-card:hover .card-img {
          transform: scale(1.1);
        }
        .product-card:hover .card-action-btn {
          transform: translateY(0);
          opacity: 1;
        }
        .card-action-btn:hover {
          background: var(--primary) !important;
          color: white !important;
          transform: scale(1.1) !important;
        }
      `}</style>
    </div>
  );
};

export default ProductCard;
