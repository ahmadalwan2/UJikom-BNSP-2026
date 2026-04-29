import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import { showToast, showSuccess } from '../../utils/swal';
import axiosInstance from '../../utils/axiosInstance';
import AOS from 'aos';

const Checkout = () => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSnap, setShowSnap] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [provinces, setProvinces] = useState([]);
  const [regencies, setRegencies] = useState([]);
  const [districts, setDistricts] = useState([]);
  
  const [selectedProvince, setSelectedProvince] = useState('');
  const [selectedRegency, setSelectedRegency] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    const items = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(items);
    setTotal(items.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0));
    fetchProvinces();
  }, []);

  const fetchProvinces = async () => {
    try {
      const response = await fetch('https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json');
      const data = await response.json();
      setProvinces(data);
    } catch (error) {
      console.error('Error fetching provinces:', error);
    }
  };

  const handleProvinceChange = async (e) => {
    const id = e.target.value;
    setSelectedProvince(id);
    setSelectedRegency('');
    setSelectedDistrict('');
    setRegencies([]);
    setDistricts([]);
    if (!id) return;
    
    try {
      const response = await fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${id}.json`);
      const data = await response.json();
      setRegencies(data);
    } catch (error) {
      console.error('Error fetching regencies:', error);
    }
  };

  const handleRegencyChange = async (e) => {
    const id = e.target.value;
    setSelectedRegency(id);
    setSelectedDistrict('');
    setDistricts([]);
    if (!id) return;
    
    try {
      const response = await fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/districts/${id}.json`);
      const data = await response.json();
      setDistricts(data);
    } catch (error) {
      console.error('Error fetching districts:', error);
    }
  };

  const handlePay = () => {
    if (cartItems.length === 0) {
      showToast('Keranjang Anda kosong', 'error');
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowSnap(true);
    }, 1500);
  };

  const finalizePayment = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) {
        showToast('Silakan login terlebih dahulu', 'error');
        navigate('/login');
        return;
      }

      const response = await axiosInstance.post('/orders', {
        userId: user.id,
        totalAmount: total,
        status: 'selesai',
        orderDetails: cartItems.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price
        }))
      });

      setShowSnap(false);
      localStorage.removeItem('cart');
      window.dispatchEvent(new Event('cartUpdated'));
      
      showSuccess(
        'Pembayaran Berhasil', 
        'Pesanan Anda telah dicatat di sistem kami. Terima kasih atas pembelian premium Anda.'
      ).then(() => {
        navigate('/orders');
      });
    } catch (error) {
      console.error('Checkout error:', error);
      showToast('Gagal memproses pesanan', 'error');
    }
  };

  return (
    <div className="checkout-page">
      <UserNavbar />
      
      {/* Mock Snap Modal Overlay */}
      {showSnap && (
        <div className="snap-overlay">
          <div className="snap-modal" data-aos="zoom-in">
            <div className="snap-header">
              <span className="snap-logo">Midtrans <span>Snap</span></span>
              <span className="snap-env">Sandbox Environment</span>
            </div>
            <div className="snap-body">
              <div className="snap-amount-section">
                <p>Jumlah Pesanan</p>
                <h2>IDR {total.toLocaleString('id-ID')}</h2>
              </div>
              
              <div className="snap-payment-list glass">
                <div className="snap-list-header">
                  <span>Pilih Transfer Bank</span>
                  <div className="snap-badge">Virtual Account</div>
                </div>
                {['BCA', 'Mandiri', 'BNI'].map(bank => (
                  <div key={bank} onClick={finalizePayment} className="snap-payment-item">
                    <div className="snap-radio"></div>
                    <span className="snap-bank-name">{bank} Virtual Account</span>
                  </div>
                ))}
              </div>

              <button onClick={() => setShowSnap(false)} className="snap-cancel-btn">Batalkan Pembayaran</button>
            </div>
            <div className="snap-footer">
              <div className="gopay-logo">go<span>pay</span></div>
              <div className="visa-logo">VISA</div>
              <div className="paypal-logo">PayPal</div>
            </div>
          </div>
        </div>
      )}

      <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem' }}>
        <div className="section-head" data-aos="fade-up">
          <span className="subtitle">CHECKOUT</span>
          <h1 className="section-title">Selesaikan Pembelian</h1>
          <p>Lanjutkan ke gerbang pembayaran aman untuk koleksi eksklusif Anda.</p>
        </div>

        <div className="checkout-layout-grid">
          {/* Left side: Information */}
          <div className="checkout-forms-column" data-aos="fade-right">
            <section className="checkout-section glass">
              <div className="section-title-mini">
                <span className="step-num">01</span>
                <h3>Informasi Pengiriman</h3>
              </div>
              <div className="checkout-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Nama Penerima</label>
                    <input type="text" className="glass-input" defaultValue={JSON.parse(localStorage.getItem('user'))?.name || ''} placeholder="Nama Lengkap" />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Provinsi</label>
                    <select className="glass-select" value={selectedProvince} onChange={handleProvinceChange}>
                      <option value="">Pilih Provinsi</option>
                      {provinces.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Kota / Kabupaten</label>
                    <select className="glass-select" value={selectedRegency} onChange={handleRegencyChange} disabled={!selectedProvince}>
                      <option value="">Pilih Kota</option>
                      {regencies.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Kecamatan</label>
                    <select className="glass-select" value={selectedDistrict} onChange={(e) => setSelectedDistrict(e.target.value)} disabled={!selectedRegency}>
                      <option value="">Pilih Kecamatan</option>
                      {districts.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Alamat Lengkap</label>
                    <textarea 
                      className="glass-textarea" 
                      placeholder="Nama jalan, gedung, no. rumah, RT/RW, dsb."
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="checkout-section glass">
              <div className="section-title-mini">
                <span className="step-num">02</span>
                <h3>Metode Pembayaran</h3>
              </div>
              
              <div className="payment-method-card active glass">
                <div className="method-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
                </div>
                <div className="method-info">
                  <h4>Gerbang Pembayaran Terpadu</h4>
                  <p>Bayar aman dengan Transfer Bank, E-Wallet, atau Kartu Kredit via Midtrans.</p>
                </div>
                <div className="method-check">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
              </div>
            </section>
          </div>

          {/* Right side: Summary */}
          <aside className="checkout-summary-column" data-aos="fade-left">
            <div className="summary-card-dark">
              <h3 className="summary-title-light">Ringkasan Pesanan</h3>
              
              <div className="checkout-item-list">
                {cartItems.map((item, index) => (
                  <div key={index} className="checkout-item-mini">
                    <div className="item-mini-info">
                      <span className="item-name">{item.name}</span>
                      <span className="item-qty">x{item.quantity}</span>
                    </div>
                    <span className="item-price">IDR {(item.quantity * item.price).toLocaleString('id-ID')}</span>
                  </div>
                ))}
              </div>

              <div className="checkout-total-section">
                <div className="total-label">TOTAL PEMBAYARAN</div>
                <div className="total-value">IDR {total.toLocaleString('id-ID')}</div>
              </div>

              <button 
                className="btn-primary checkout-pay-btn" 
                onClick={handlePay} 
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <span className="loader-dots">Memproses...</span>
                ) : (
                  <>
                    Bayar Sekarang
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </>
                )}
              </button>
              
              <div className="checkout-security-badge">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                <span>SISTEM PEMBAYARAN TERVERIFIKASI</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;
