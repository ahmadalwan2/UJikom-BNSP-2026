import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
      
      {/* Promo Banner */}
      <section className="promo-banner section" style={{paddingTop: '8rem'}}>
        <div className="container">
          <div className="banner-card" style={{ 
            background: 'var(--secondary)', 
            minHeight: '400px', 
            padding: '3rem 4rem',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden'
          }}>
            <div className="banner-content" style={{ position: 'relative', zIndex: 10, maxWidth: '500px' }}>
              <span className="banner-tag" style={{ border: '1px solid rgba(255,255,255,0.15)', padding: '0.4rem 1rem', borderRadius: '100px', fontSize: '0.75rem', fontWeight: '600', color: 'rgba(255,255,255,0.7)', letterSpacing: '2px', display: 'inline-block', marginBottom: '1.5rem' }}>
                LUXURY ESSENTIALS
              </span>
              <h1 className="banner-title" style={{ fontSize: '3.5rem', fontWeight: '600', marginBottom: '1.5rem', lineHeight: '1.1', color: 'white', letterSpacing: '-0.03em' }}>
                Curating <br />the <span style={{ color: 'var(--primary)' }}>Future.</span>
              </h1>
              <p className="banner-desc" style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.5)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
                Discover the next generation of premium essentials. 
                Exclusive spring collection now available.
              </p>
              <button className="btn-primary">Shop Now</button>
            </div>
            
            {/* Improved Background logic to avoid gaps */}
            <div className="banner-bg" style={{ 
              position: 'absolute', 
              top: 0, 
              right: 0, 
              left: 0, 
              bottom: 0, 
              zIndex: 1 
            }}>
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '60%',
                height: '100%',
                backgroundImage: 'url("https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000&auto=format")',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}></div>
              <div style={{ 
                position: 'absolute', 
                top: -1, 
                left: -1, 
                right: -1, 
                bottom: -1, 
                background: 'linear-gradient(90deg, var(--secondary) 0%, var(--secondary) 35%, transparent 70%)',
                zIndex: 2
              }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories section" style={{padding: '4rem 0'}}>
        <div className="container">
          <div className="category-grid" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {categories.slice(0, 5).map((cat, i) => (
              <div 
                key={i} 
                className="category-item" 
                onClick={() => navigate(`/products?category=${cat.name}`)}
                style={{ 
                  padding: '0.6rem 1.5rem', 
                  cursor: 'pointer', 
                  borderRadius: '100px', 
                  border: '1px solid var(--border)', 
                  fontSize: '0.9rem', 
                  fontWeight: '600',
                  color: 'var(--text-light)',
                  transition: 'var(--transition)',
                  background: 'white'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary)';
                  e.currentTarget.style.color = 'var(--primary)';
                  e.currentTarget.style.background = 'var(--primary-soft)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.color = 'var(--text-light)';
                  e.currentTarget.style.background = 'white';
                }}
              >
                {cat.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="popular-products section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title" style={{ fontSize: '2rem' }}>Trending Collections</h2>
            <p style={{ color: 'var(--text-light)' }}>The most wanted premium pieces this week.</p>
          </div>
          <div className="product-grid">
            {popularProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Products */}
      <section className="latest-products section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title" style={{ fontSize: '2rem' }}>Latest Arrival</h2>
            <p style={{ color: 'var(--text-light)' }}>Fresh picks just landed in our curated vault.</p>
          </div>
          <div className="product-grid">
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
