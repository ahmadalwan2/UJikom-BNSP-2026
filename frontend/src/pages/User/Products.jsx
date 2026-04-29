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
      
      <div className="container section" style={{paddingTop: '8rem'}}>
        <div className="products-layout">
          {/* Sidebar Filter */}
          <aside className="filter-sidebar">
            <div className="filter-group">
              <h3>Kategori</h3>
              <ul>
                <li className={filter === 'Semua' ? 'active' : ''} onClick={() => setFilter('Semua')}>Semua</li>
                {categories.map(cat => (
                  <li 
                    key={cat.id} 
                    className={filter === cat.name ? 'active' : ''}
                    onClick={() => setFilter(cat.name)}
                  >
                    {cat.name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="filter-group">
              <h3>Harga Maksimum</h3>
              <input 
                type="range" 
                min="0" 
                max="5000000" 
                step="100000" 
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
              />
              <p>IDR {priceRange.toLocaleString('id-ID')}</p>
            </div>
          </aside>

          {/* Main Content */}
          <main className="products-main">
            <div className="products-header">
              <h2>Semua Produk</h2>
              <p>Menampilkan {filteredProducts.length} produk</p>
            </div>
            
            <div className="product-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Products;
