import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import axiosInstance from '../../utils/axiosInstance';
import AOS from 'aos';

const Orders = () => {
  const navigate = useNavigate();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    fetchUserOrders();
  }, []);

  const fetchUserOrders = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) return;

      const response = await axiosInstance.get(`/orders?userId=${user.id}`);
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching user orders:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="orders-page">
      <UserNavbar />
      
      {/* Receipt Modal Overlay */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="receipt-modal glass" data-aos="zoom-in" onClick={e => e.stopPropagation()}>
            <div className="receipt-content">
              <header className="receipt-header">
                <div className="receipt-logo">Lumira <span>Official Receipt</span></div>
                <h2>Rincian Transaksi</h2>
                <p>Terima kasih atas pembelian premium Anda.</p>
              </header>

              <div className="receipt-items-list">
                {selectedOrder.OrderDetails?.map((item, i) => (
                  <div key={i} className="receipt-item">
                    <div className="item-meta">
                      <span className="item-title">{item.Product?.name}</span>
                      <span className="item-qty">Kuantitas: {item.quantity}</span>
                    </div>
                    <span className="item-price">IDR {(item.quantity * (item.Product?.price || 0)).toLocaleString('id-ID')}</span>
                  </div>
                ))}
              </div>

              <div className="receipt-summary">
                <div className="summary-line">
                   <span>ID Transaksi</span>
                   <span>#ORD-{selectedOrder.id}</span>
                </div>
                <div className="summary-line">
                   <span>Tanggal & Waktu</span>
                   <span>
                     {new Date(selectedOrder.orderDate || selectedOrder.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
                   </span>
                </div>
                <div className="summary-total-line">
                   <span className="label">TOTAL BAYAR</span>
                   <span className="value">IDR {selectedOrder.totalAmount.toLocaleString('id-ID')}</span>
                </div>
              </div>

              <footer className="receipt-footer">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                <span>Verified Transaction</span>
              </footer>
            </div>
            
            <button className="modal-close-btn" onClick={() => setSelectedOrder(null)}>✕</button>
          </div>
        </div>
      )}
      
      <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem' }}>
        <header className="section-head" data-aos="fade-up">
          <span className="subtitle">MY JOURNEY</span>
          <h1 className="section-title">Riwayat Pembelian</h1>
          <p>Daftar koleksi eksklusif yang telah menjadi bagian dari gaya hidup Anda.</p>
        </header>

        <div className="orders-history-list" data-aos="fade-up">
          {loading ? (
             <div className="loading-state">
               <div className="spinner"></div>
               <p>Memuat riwayat pesanan...</p>
             </div>
          ) : orders.map((order, index) => (
            <div key={index} className="order-card-premium glass">
              <div className="order-main-info">
                <div className="order-id-section">
                  <span className="order-id">#ORD-{order.id}</span>
                  <span className={`status-pill ${order.status === 'selesai' ? 'success' : 'pending'}`}>
                    {order.status || 'Pending'}
                  </span>
                </div>
                <p className="order-date">
                  Dipesan pada {new Date(order.orderDate || order.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
                </p>
              </div>
              
              <div className="order-actions-section">
                <div className="order-amount">IDR {order.totalAmount.toLocaleString('id-ID')}</div>
                <button 
                  className="btn-outline view-receipt-btn" 
                  onClick={() => setSelectedOrder(order)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                  Lihat Kuitansi
                </button>
              </div>
            </div>
          ))}

          {!loading && orders.length === 0 && (
            <div className="empty-orders-state glass" data-aos="zoom-in">
               <div className="empty-icon">📦</div>
               <h2>Belum ada pesanan</h2>
               <p>Mulailah mengisi hari-hari Anda dengan koleksi premium terbaik kami.</p>
               <button className="btn-primary" onClick={() => navigate('/products')}>Lihat Produk</button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Orders;
