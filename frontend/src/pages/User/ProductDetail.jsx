import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import { showToast, showSuccess } from '../../utils/swal';
import axiosInstance from '../../utils/axiosInstance';
import AOS from 'aos';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({ duration: 1000, once: true });
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axiosInstance.get(`/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      showToast('Produk tidak ditemukan', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.id === parseInt(product.id));
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity,
        Category: product.Category
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
    showSuccess('Berhasil', `${product.name} telah ditambahkan ke keranjang.`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="product-detail-page">
        <UserNavbar />
        <div className="container" style={{ paddingTop: '15rem' }}>
          <div className="skeleton-detail"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-page">
        <UserNavbar />
        <div className="container" style={{ paddingTop: '15rem', textAlign: 'center' }}>
          <h2>Produk tidak ditemukan</h2>
          <button className="btn-primary" onClick={() => navigate('/products')}>Kembali ke Produk</button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <UserNavbar />
      
      <div className="container" style={{ paddingTop: '12rem', paddingBottom: '8rem' }}>
        <div className="product-detail-layout" data-aos="fade-up">
          {/* Visual Gallery */}
          <div className="product-visuals">
            <div className="main-image-frame glass">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="thumbnail-grid">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="thumbnail-item glass">
                  <img src={product.image} alt="Thumbnail" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Product Information */}
          <div className="product-info-panel">
            <header className="product-header">
              <span className="product-label">{product.Category?.name || 'Essential'} COLLECTION</span>
              <h1 className="product-name">{product.name}</h1>
              <div className="product-price-tag">
                IDR {product.price.toLocaleString('id-ID')}
              </div>
            </header>
            
            <section className="product-narrative">
              <h3>The Narrative</h3>
              <p>{product.description}</p>
            </section>
            
            <section className="product-actions-group">
              <div className="quantity-selector-premium">
                <span className="label">Quantity</span>
                <div className="quantity-controls glass">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={quantity <= 1}>—</button>
                  <span className="count">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} disabled={quantity >= product.stock}>+</button>
                </div>
                <span className="stock-info">{product.stock} units available</span>
              </div>
              
              <div className="cta-group">
                <button onClick={handleAddToCart} className="btn-primary flex-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                  Add to Cart
                </button>
                <button onClick={handleBuyNow} className="btn-outline flex-btn">
                  Buy Now
                </button>
              </div>
            </section>

            <footer className="product-features-grid">
              <div className="feature-item">
                <div className="feature-label">FREE SHIPPING</div>
                <p>On all orders over 5M</p>
              </div>
              <div className="feature-item">
                <div className="feature-label">AUTHENTIC GUARANTEE</div>
                <p>Verified premium source</p>
              </div>
            </footer>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
