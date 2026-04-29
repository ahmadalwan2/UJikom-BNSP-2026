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
      
      {/* Hero Section */}
      <section className="hero-section section" style={{ paddingTop: '10rem' }}>
        <div className="container">
          <div className="banner-card hero-banner glass-dark" data-aos="zoom-in">
            <div className="banner-content">
              <span className="banner-tag">LIMITED COLLECTION</span>
              <h1 className="banner-title">
                Elegance in <br />Every <span className="text-gradient">Detail.</span>
              </h1>
              <p className="banner-desc">
                Experience the pinnacle of luxury with our curated selection of 
                premium essentials designed for the modern lifestyle.
              </p>
              <div className="banner-actions">
                <button className="btn-primary" onClick={() => navigate('/products')}>
                  Jelajahi Koleksi
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
              </div>
            </div>
            
            <div className="banner-visual">
              <div className="visual-image" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format")' }}></div>
              <div className="visual-overlay"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Bar */}
      <section className="categories-bar section" style={{ padding: '2rem 0' }}>
        <div className="container">
          <div className="category-scroll" data-aos="fade-up">
            <div className="category-pill active" onClick={() => navigate('/products')}>Semua</div>
            {categories.map((cat, i) => (
              <div 
                key={i} 
                className="category-pill" 
                onClick={() => navigate(`/products?category=${cat.name}`)}
              >
                {cat.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="trending-section section">
        <div className="container">
          <div className="section-head" data-aos="fade-up">
            <span className="subtitle">TERLARIS</span>
            <h2 className="section-title">Trending Collections</h2>
            <p>Produk pilihan yang paling banyak dicari minggu ini.</p>
          </div>
          
          {loading ? (
            <div className="loading-grid">
              {[1,2,3,4].map(i => <div key={i} className="skeleton-card"></div>)}
            </div>
          ) : (
            <div className="product-grid">
              {popularProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="arrivals-section section" style={{ background: 'var(--bg-white)' }}>
        <div className="container">
          <div className="section-head" data-aos="fade-up">
            <span className="subtitle">TERBARU</span>
            <h2 className="section-title">New Arrivals</h2>
            <p>Koleksi terbaru yang baru saja mendarat di butik kami.</p>
          </div>
          
          <div className="product-grid">
            {latestProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <button className="btn-outline" onClick={() => navigate('/products')}>Lihat Semua Produk</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
