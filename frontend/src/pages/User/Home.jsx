import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import axiosInstance from '../../utils/axiosInstance';
import AOS from 'aos';

const Home = () => {
  const navigate = useNavigate();
  const [popularProducts, setPopularProducts] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        axiosInstance.get('/products'),
        axiosInstance.get('/categorys')
      ]);
      
      const allProds = prodRes.data;
      setPopularProducts(allProds.slice(0, 4));
      setLatestProducts(allProds.slice(4, 8));
      setCategories(catRes.data);
    } catch (error) {
      console.error('Error fetching home data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-home">
      <UserNavbar />
      
      {/* Minimalist Hero Section */}
      <section className="promo-banner" style={{ paddingTop: '10rem', paddingBottom: '6rem' }}>
        <div className="container">
          <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div data-aos="fade-right">
              <span style={{ 
                fontSize: '0.75rem', 
                fontWeight: '700', 
                color: 'var(--primary)', 
                letterSpacing: '3px', 
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '1.5rem'
              }}>EST. 2026 — PREMIUM CURATION</span>
              
              <h1 style={{ 
                fontSize: '4.5rem', 
                lineHeight: '1.05', 
                marginBottom: '2rem',
                color: 'var(--text-dark)'
              }}>
                Elegance in <br />
                <span style={{ color: 'var(--primary)' }}>Simplicity.</span>
              </h1>
              
              <p style={{ 
                fontSize: '1.15rem', 
                color: 'var(--text-light)', 
                maxWidth: '480px',
                lineHeight: '1.8',
                marginBottom: '3rem'
              }}>
                Discover our curated collection of high-fidelity essentials designed for the modern minimalist. 
              </p>
              
              <div style={{ display: 'flex', gap: '1.25rem' }}>
                <button onClick={() => navigate('/products')} className="btn-primary" style={{ padding: '1rem 2.5rem', borderRadius: '14px' }}>
                  Explore Collection
                </button>
                <button onClick={() => document.getElementById('featured').scrollIntoView()} className="btn-outline" style={{ padding: '1rem 2.5rem', borderRadius: '14px' }}>
                  View Popular
                </button>
              </div>
            </div>

            <div data-aos="fade-left" style={{ position: 'relative' }}>
              <div style={{ 
                background: '#F1F5F9', 
                borderRadius: '40px', 
                overflow: 'hidden',
                aspectRatio: '0.9',
                position: 'relative',
                zIndex: 2,
                boxShadow: '0 40px 80px -20px rgba(0,0,0,0.1)'
              }}>
                <img 
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format" 
                  alt="Hero Product" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
              {/* Decorative Elements */}
              <div style={{ 
                position: 'absolute', 
                top: '20px', 
                right: '-20px', 
                width: '100%', 
                height: '100%', 
                background: 'var(--primary-soft)', 
                borderRadius: '40px', 
                zIndex: 1,
                transform: 'rotate(2deg)' 
              }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Bar */}
      <section style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '2rem 0', background: 'white' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '4rem', opacity: 0.5 }}>
          {categories.slice(0, 5).map(cat => (
            <div key={cat.id} style={{ fontWeight: '600', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
              {cat.name}
            </div>
          ))}
        </div>
      </section>

      {/* Featured Section */}
      <section id="featured" className="section" style={{ padding: '8rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }} data-aos="fade-up">
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Curated Selections</h2>
              <p style={{ maxWidth: '400px' }}>Our most sought-after pieces, handpicked for exceptional quality and timeless design.</p>
            </div>
            <Link to="/products" style={{ fontWeight: '700', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              View All Products
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </Link>
          </div>

          <div className="product-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2.5rem'
          }}>
            {popularProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Products */}
      <section className="latest-products section" style={{ paddingBottom: '10rem', background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="section-head" data-aos="fade-up" style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '500' }}>Freshly <span style={{ color: 'var(--primary)' }}>Arrived.</span></h2>
            <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>The newest additions to our curated luxury vault.</p>
          </div>
          <div className="product-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2.5rem'
          }}>
            {latestProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
