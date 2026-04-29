import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import { showToast, showSuccess } from '../../utils/swal';
import axiosInstance from '../../utils/axiosInstance';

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

      // Create order in backend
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
      localStorage.removeItem('cart'); // Kosongkan keranjang
      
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
    <div className="checkout-page" style={{ background: 'var(--bg-light)', minHeight: '100vh' }}>
      <UserNavbar />
      
      {/* Mock Snap Modal Overlay */}
      {showSnap && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(5px)' }}>
          <div style={{ background: 'white', width: '400px', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
            <div style={{ background: '#01325F', padding: '1.5rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: '700', fontSize: '1.1rem' }}>Midtrans <span style={{ fontWeight: '400', fontSize: '0.9rem', opacity: 0.8 }}>Snap</span></span>
              <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>Sandbox Environment</span>
            </div>
            <div style={{ padding: '2rem' }}>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <p style={{ margin: '0 0 8px 0', fontSize: '0.85rem', color: '#666' }}>Jumlah Pesanan</p>
                <h2 style={{ margin: 0, fontSize: '1.75rem', fontWeight: '700', color: '#111' }}>IDR {total.toLocaleString('id-ID')}</h2>
              </div>
              
              <div style={{ border: '1.5px solid #eee', borderRadius: '12px', padding: '1rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Pilih Transfer Bank</span>
                  <div style={{ background: '#eee', padding: '4px 8px', borderRadius: '6px', fontSize: '0.7rem' }}>Virtual Account</div>
                </div>
                {['BCA', 'Mandiri', 'BNI'].map(bank => (
                  <div key={bank} onClick={finalizePayment} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem', borderRadius: '8px', cursor: 'pointer', border: '1px solid transparent' }} onMouseOver={(e) => e.currentTarget.style.background = '#f8f9fa'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', border: '2px solid #01325F' }}></div>
                    <span style={{ fontWeight: '500' }}>{bank} Virtual Account</span>
                  </div>
                ))}
              </div>

              <button onClick={() => setShowSnap(false)} style={{ width: '100%', padding: '0.85rem', border: 'none', background: '#f5f5f5', color: '#666', borderRadius: '10px', fontWeight: '600', cursor: 'pointer' }}>Batalkan Pembayaran</button>
            </div>
            <div style={{ padding: '1.25rem', background: 'var(--bg-light)', borderTop: '1px solid #f1f1f1', display: 'flex', justifyContent: 'center', gap: '2rem', alignItems: 'center' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#00AED6', letterSpacing: '-0.5px' }}>go<span style={{ color: '#00AA13' }}>pay</span></div>
              <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#1A1F71', fontStyle: 'italic' }}>VISA</div>
              <div style={{ fontSize: '0.7rem', fontWeight: '600', color: '#0070BA' }}>PayPal</div>
            </div>
          </div>
        </div>
      )}

      <div className="container" style={{paddingTop: '10rem', paddingBottom: '6rem'}}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '500', color: 'var(--text-dark)', marginBottom: '1rem', letterSpacing: '-0.03em' }}>Selesaikan Pembelian Anda</h1>
            <p style={{ color: 'var(--text-light)' }}>Lanjutkan dengan aman untuk koleksi eksklusif pilihan Anda.</p>
          </header>

          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '3rem' }}>
            {/* Left side: Information */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <section style={{ background: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ color: 'var(--primary)' }}>01</span> Tujuan Pengiriman
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div className="form-group">
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Penerima Pesanan</label>
                    <input type="text" className="form-input" style={{ width: '100%', padding: '0.85rem', borderRadius: '12px', border: '1.5px solid var(--border)' }} defaultValue={JSON.parse(localStorage.getItem('user'))?.name || ''} />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                    <div className="form-group">
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Provinsi</label>
                      <select className="form-input" style={{ width: '100%', padding: '0.85rem', borderRadius: '12px', border: '1.5px solid var(--border)', background: 'white' }} value={selectedProvince} onChange={handleProvinceChange}>
                        <option value="">Pilih Provinsi</option>
                        {provinces.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                      </select>
                    </div>

                    <div className="form-group">
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Kota / Kabupaten</label>
                      <select className="form-input" style={{ width: '100%', padding: '0.85rem', borderRadius: '12px', border: '1.5px solid var(--border)', background: 'white' }} value={selectedRegency} onChange={handleRegencyChange} disabled={!selectedProvince}>
                        <option value="">Pilih Kota</option>
                        {regencies.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Kecamatan</label>
                    <select className="form-input" style={{ width: '100%', padding: '0.85rem', borderRadius: '12px', border: '1.5px solid var(--border)', background: 'white' }} value={selectedDistrict} onChange={(e) => setSelectedDistrict(e.target.value)} disabled={!selectedRegency}>
                      <option value="">Pilih Kecamatan</option>
                      {districts.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                  </div>

                  <div className="form-group">
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Alamat Lengkap (Jalan, No. Rumah, RT/RW)</label>
                    <textarea 
                      className="form-input" 
                      placeholder="Contoh: Jl. Kemang Raya No. 12, RT 01/02"
                      style={{ width: '100%', height: '80px', padding: '0.85rem', borderRadius: '12px', border: '1.5px solid var(--border)' }} 
                    />
                  </div>
                </div>
              </section>

              <section style={{ background: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <h3 style={{ fontSize: '1.25rem', margin: 0, fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ color: 'var(--primary)' }}>02</span> Portal Pembayaran
                  </h3>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', letterSpacing: '1px', color: '#1a1a1a', opacity: 0.6 }}>MIDTRANS <span style={{ color: 'var(--primary)', fontSize: '0.6rem', verticalAlign: 'middle' }}>●</span> AMAN</div>
                </div>
                
                <div style={{ 
                  background: '#F8FAFC', 
                  padding: '2rem', 
                  borderRadius: '20px', 
                  border: '2px solid var(--primary-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem'
                }}>
                  <div style={{ width: '40px', height: '40px', background: 'var(--primary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
                  </div>
                  <div>
                    <h4 style={{ margin: '0 0 4px 0', fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-dark)' }}>Pembayaran Terpadu Midtrans</h4>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-light)', lineHeight: '1.4' }}>Bayar aman dengan Transfer Bank, VA, E-Wallet, atau Kartu Kredit</p>
                  </div>
                </div>
              </section>
            </div>

            {/* Right side: Summary */}
            <div style={{ position: 'sticky', top: '120px', height: 'fit-content' }}>
              <div style={{ background: 'var(--text-dark)', color: 'white', padding: '3.5rem 3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}>
                <h3 style={{ fontSize: '1.6rem', marginBottom: '3rem', fontWeight: '500', letterSpacing: '-0.02em' }}>Ringkasan Pesanan</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
                  {cartItems.map((item, index) => (
                    <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ maxWidth: '160px' }}>
                        <div style={{ fontWeight: '500', fontSize: '0.95rem', marginBottom: '4px' }}>{item.name}</div>
                        <div style={{ opacity: 0.5, fontSize: '0.8rem' }}>Jumlah: {item.quantity}</div>
                      </div>
                      <div style={{ fontWeight: '600', fontSize: '1rem' }}>IDR {(item.quantity * item.price).toLocaleString('id-ID')}</div>
                    </div>
                  ))}
                  {cartItems.length === 0 && <p style={{ opacity: 0.5 }}>Keranjang kosong.</p>}
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2.5rem', marginBottom: '3.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div style={{ opacity: 0.6, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '2.5px' }}>Total Pembayaran</div>
                    <div style={{ fontSize: '2rem', fontWeight: '500', color: 'var(--primary)', letterSpacing: '-0.02em' }}>IDR {total.toLocaleString('id-ID')}</div>
                  </div>
                </div>

                <button 
                  className="btn-primary" 
                  onClick={handlePay} 
                  disabled={isProcessing}
                  style={{ 
                    width: '100%', 
                    padding: '1rem', 
                    borderRadius: 'var(--radius-md)', 
                    fontSize: '1rem',
                    background: isProcessing ? 'rgba(255,107,0,0.6)' : 'var(--primary)',
                    cursor: isProcessing ? 'not-allowed' : 'pointer'
                  }}
                >
                  {isProcessing ? 'Menyiapkan Portal...' : 'Bayar Sekarang'}
                </button>
                
                <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', opacity: 0.5 }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                  <span style={{ fontSize: '0.75rem', fontWeight: '600', letterSpacing: '1px' }}>PCI-DSS COMPLIANT</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;
