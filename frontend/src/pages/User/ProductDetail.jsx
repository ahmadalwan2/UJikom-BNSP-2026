import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import { showToast, showSuccess } from '../../utils/swal';
import axiosInstance from '../../utils/axiosInstance';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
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
        quantity: quantity
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    showSuccess('Berhasil', `${product.name} telah ditambahkan ke keranjang.`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  if (loading) return <div style={{ padding: '20rem 0', textAlign: 'center' }}>Analyzing item...</div>;
  if (!product) return <div style={{ padding: '20rem 0', textAlign: 'center' }}>Product not found.</div>;

  return (
    <div className="product-detail-page" style={{ background: '#FFFFFF', minHeight: '100vh' }}>
      <UserNavbar />
      
      <div className="container" style={{paddingTop: '12rem', paddingBottom: '8rem'}}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)', gap: '6rem', alignItems: 'start' }}>
          {/* Visual Gallery */}
          <div>
            <div style={{ background: 'var(--bg-light)', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border)' }}>
              <img src={product.image} alt={product.name} style={{ width: '100%', display: 'block', transition: 'var(--transition)' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginTop: '1rem' }}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{ aspectRatio: '1', background: 'var(--bg-light)', borderRadius: '12px', border: '1px solid var(--border)', overflow: 'hidden', cursor: 'pointer' }}>
                  <img src={product.image} alt="Thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} />
                </div>
              ))}
            </div>
          </div>
          
          {/* Product Data */}
          <div>
            <div style={{ marginBottom: '3.5rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--primary)', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '1.5rem' }}>
                {product.Category?.name || product.category} COLLECTION
              </span>
              <h1 style={{ fontSize: '3rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '1rem', letterSpacing: '-0.04em', lineHeight: '1.1' }}>
                {product.name}
              </h1>
              <div style={{ fontSize: '1.75rem', fontWeight: '600', color: 'var(--primary)' }}>
                IDR {product.price.toLocaleString('id-ID')}
              </div>
            </div>
            
            <div style={{ marginBottom: '4rem', borderTop: '1px solid var(--border)', paddingTop: '2.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--text-dark)' }}>The Narrative</h3>
              <p style={{ fontSize: '1rem', color: 'var(--text-light)', lineHeight: '1.8' }}>
                {product.description}
              </p>
            </div>
            
            <div style={{ marginBottom: '4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2.5rem' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-dark)' }}>Quantity</span>
                <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-light)', borderRadius: '12px', padding: '0.25rem', border: '1px solid var(--border)' }}>
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ width: '40px', height: '40px', borderRadius: '10px', border: 'none', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: 'var(--shadow-sm)' }}>—</button>
                  <span style={{ width: '50px', textAlign: 'center', fontWeight: '700', fontSize: '1rem' }}>{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} style={{ width: '40px', height: '40px', borderRadius: '10px', border: 'none', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: 'var(--shadow-sm)' }}>+</button>
                </div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)', fontWeight: '500' }}>{product.stock} units available</span>
              </div>
              
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <button onClick={handleAddToCart} className="btn-primary" style={{ flex: 1 }}>
                  Add to Cart
                </button>
                <button onClick={handleBuyNow} className="btn-outline" style={{ flex: 1 }}>
                  Buy Now
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '3rem', borderTop: '1px solid var(--border)', paddingTop: '2.5rem' }}>
              <div>
                <div style={{ fontWeight: '700', fontSize: '0.75rem', letterSpacing: '1px', color: 'var(--text-light)', marginBottom: '0.5rem' }}>FREE SHIPPING</div>
                <p style={{ fontSize: '0.85rem', color: '#111', margin: 0 }}>On all orders over 5M</p>
              </div>
              <div>
                <div style={{ fontWeight: '700', fontSize: '0.75rem', letterSpacing: '1px', color: 'var(--text-light)', marginBottom: '0.5rem' }}>AUTHENTIC GUARANTEE</div>
                <p style={{ fontSize: '0.85rem', color: '#111', margin: 0 }}>Verified premium source</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
