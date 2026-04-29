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
  const categoryParam = queryParams.get('category') || 'Semua';

  const [filter, setFilter] = useState(categoryParam);
  const [priceRange, setPriceRange] = useState(10000000);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setFilter(categoryParam);
  }, [categoryParam]);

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
      
      <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem' }}>
        <div className="products-page-layout">
          {/* Sidebar Filter */}
          <aside className="filter-sidebar glass" data-aos="fade-right">
            <div className="filter-section">
              <h3 className="filter-title">Kategori</h3>
              <ul className="filter-list">
                <li 
                  className={`filter-item ${filter === 'Semua' ? 'active' : ''}`} 
                  onClick={() => setFilter('Semua')}
                >
                  Semua Koleksi
                </li>
                {categories.map(cat => (
                  <li 
                    key={cat.id} 
                    className={`filter-item ${filter === cat.name ? 'active' : ''}`}
                    onClick={() => setFilter(cat.name)}
                  >
                    {cat.name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="filter-section">
              <h3 className="filter-title">Harga Maksimum</h3>
              <div className="price-filter">
                <input 
                  type="range" 
                  min="0" 
                  max="10000000" 
                  step="500000" 
                  className="range-input"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                />
                <div className="price-display">
                  <span>IDR 0</span>
                  <span className="current-price">IDR {priceRange.toLocaleString('id-ID')}</span>
                </div>
              </div>
            </div>
            
            <div className="filter-promo glass">
              <h4>Premium Membership</h4>
              <p>Dapatkan akses eksklusif ke koleksi terbaru kami.</p>
              <button className="btn-primary" style={{ width: '100%', padding: '0.75rem' }}>Join Now</button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="products-main" data-aos="fade-up">
            <header className="products-header">
              <div className="header-info">
                <h1 className="header-title">{filter === 'Semua' ? 'Semua Koleksi' : filter}</h1>
                <p className="header-count">Menampilkan {filteredProducts.length} produk pilihan</p>
              </div>
              <div className="header-actions">
                <select className="sort-select glass">
                  <option>Terbaru</option>
                  <option>Harga Terendah</option>
                  <option>Harga Tertinggi</option>
                </select>
              </div>
            </header>
            
            {loading ? (
              <div className="loading-grid">
                {[1,2,3,4,5,6].map(i => <div key={i} className="skeleton-card"></div>)}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="product-grid">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="empty-state glass">
                <div className="empty-icon">🔍</div>
                <h3>Tidak ada produk ditemukan</h3>
                <p>Coba ubah filter atau kata kunci pencarian Anda.</p>
                <button className="btn-outline" onClick={() => {setFilter('Semua'); setPriceRange(10000000);}}>Reset Filter</button>
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Products;
