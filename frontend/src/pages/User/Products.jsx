import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import axiosInstance from '../../utils/axiosInstance';
import AOS from 'aos';

const Products = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchParam = queryParams.get('search') || '';
  const categoryParam = queryParams.get('category') || 'All';

  const [filter, setFilter] = useState(categoryParam);
  const [priceRange, setPriceRange] = useState(5000000);

  useEffect(() => {
    setFilter(categoryParam);
  }, [categoryParam]);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        axiosInstance.get('/products'),
        axiosInstance.get('/categorys')
      ]);
      setProducts(prodRes.data);
      setCategories(catRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(p => 
    (filter === 'Semua' || p.Category?.name === filter) && 
    p.price <= priceRange &&
    p.name.toLowerCase().includes(searchParam.toLowerCase())
  );

  return (
    <div className="user-products">
      <UserNavbar />
      
      <div className="container" style={{paddingTop: '10rem', paddingBottom: '8rem'}}>
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '4rem', alignItems: 'start' }}>
          {/* Refined Sidebar Filter */}
          <aside style={{ position: 'sticky', top: '120px' }}>
            <div style={{ marginBottom: '3rem' }}>
              <h3 style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1.5rem' }}>Hierarchy</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li 
                  style={{ 
                    cursor: 'pointer', 
                    fontSize: '0.95rem', 
                    fontWeight: filter === 'Semua' ? '700' : '500',
                    color: filter === 'Semua' ? 'var(--primary)' : 'var(--text-dark)',
                    transition: 'var(--transition)'
                  }} 
                  onClick={() => setFilter('Semua')}
                >
                  All Segments
                </li>
                {categories.map(cat => (
                  <li 
                    key={cat.id} 
                    style={{ 
                      cursor: 'pointer', 
                      fontSize: '0.95rem', 
                      fontWeight: filter === cat.name ? '700' : '500',
                      color: filter === cat.name ? 'var(--primary)' : 'var(--text-dark)',
                      transition: 'var(--transition)'
                    }}
                    onClick={() => setFilter(cat.name)}
                  >
                    {cat.name}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ marginBottom: '3rem' }}>
              <h3 style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1.5rem' }}>Price Ceiling</h3>
              <input 
                type="range" 
                min="0" 
                max="10000000" 
                step="100000" 
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--primary)', marginBottom: '1rem' }}
              />
              <p style={{ fontWeight: '700', color: 'var(--text-dark)' }}>IDR {priceRange.toLocaleString('id-ID')}</p>
            </div>
          </aside>

          {/* Main Content */}
          <main>
            <div style={{ marginBottom: '4rem', borderBottom: '1px solid var(--border)', paddingBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '500', marginBottom: '0.5rem' }}>
                {searchParam ? `Results for "${searchParam}"` : 'Master Catalog'}
              </h2>
              <p style={{ color: 'var(--text-light)' }}>Discover {filteredProducts.length} premium essentials in this collection.</p>
            </div>
            
            <div className="product-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2rem'
            }}>
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
              {filteredProducts.length === 0 && (
                <div style={{ gridColumn: 'span 3', textAlign: 'center', padding: '8rem 0' }}>
                   <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
                   <h3 style={{ fontSize: '1.25rem' }}>No items matched your criteria</h3>
                   <p>Try adjusting your filters or search terms.</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Products;
