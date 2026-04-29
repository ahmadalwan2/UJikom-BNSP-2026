import React, { useState, useEffect } from 'react';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import axiosInstance from '../../utils/axiosInstance';

const Orders = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
    <div className="orders-page" style={{ background: 'var(--bg-light)', minHeight: '100vh' }}>
      <UserNavbar />
      
      {/* Receipt Modal Overlay */}
      {selectedOrder && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)' }} onClick={() => setSelectedOrder(null)}>
          <div style={{ background: 'white', width: '420px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', position: 'relative', border: '1px solid var(--border)' }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '3rem', position: 'relative' }}>
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--primary)', letterSpacing: '3px', marginBottom: '1rem', textTransform: 'uppercase' }}>Lumira Official Receipt</div>
                <h2 style={{ fontSize: '1.75rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '0.5rem', letterSpacing: '-1px' }}>Transaction Details</h2>
                <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', fontWeight: '500' }}>Thank you for your premium selection.</p>
              </div>

              <div style={{ borderTop: '1.5px dashed var(--border)', borderBottom: '1.5px dashed var(--border)', padding: '2rem 0', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {selectedOrder.OrderDetails?.map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ maxWidth: '240px' }}>
                        <div style={{ fontWeight: '600', color: 'var(--text-dark)', fontSize: '0.9rem' }}>{item.Product?.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '4px', fontWeight: '500' }}>Quantity: {item.quantity}</div>
                      </div>
                      <div style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-dark)' }}>IDR {(item.quantity * (item.Product?.price || 0)).toLocaleString('id-ID')}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                   <span style={{ color: 'var(--text-light)', fontSize: '0.85rem', fontWeight: '500' }}>Transaction ID</span>
                   <span style={{ fontWeight: '700', fontSize: '0.85rem', color: 'var(--text-dark)' }}>#ORD-{selectedOrder.id}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                   <span style={{ color: 'var(--text-light)', fontSize: '0.85rem', fontWeight: '500' }}>Date & Time</span>
                   <span style={{ fontWeight: '700', fontSize: '0.85rem', color: 'var(--text-dark)' }}>
                     {new Date(selectedOrder.orderDate || selectedOrder.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
                   </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2.5rem', alignItems: 'flex-end' }}>
                   <span style={{ color: 'var(--text-dark)', fontWeight: '800', fontSize: '0.9rem', textTransform: 'uppercase' }}>Amount Paid</span>
                   <span style={{ fontWeight: '700', fontSize: '1.5rem', color: 'var(--primary)', letterSpacing: '-1px' }}>IDR {selectedOrder.totalAmount.toLocaleString('id-ID')}</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', opacity: 0.5, paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                <span style={{ fontSize: '0.65rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase' }}>Verified Transaction</span>
              </div>
            </div>
            
            <button onClick={() => setSelectedOrder(null)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'var(--bg-light)', border: '1px solid var(--border)', width: '28px', height: '28px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)', fontSize: '0.8rem' }}>✕</button>
          </div>
        </div>
      )}
      
      <div className="container" style={{paddingTop: '10rem', paddingBottom: '6rem'}}>
        <header style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '1rem', letterSpacing: '-0.04em' }}>Riwayat Pembelian</h1>
          <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>Mengkurasi koleksi esensial gaya hidup premium Anda.</p>
        </header>

        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {loading ? (
             <p style={{ textAlign: 'center', color: '#64748B', padding: '4rem' }}>Memuat riwayat pesanan...</p>
          ) : orders.map((order, index) => (
            <div key={index} style={{ background: 'white', padding: '2rem 2.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'var(--transition)' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-dark)' }}>#ORD-{order.id}</span>
                  <span style={{ 
                    padding: '0.4rem 0.85rem', 
                    borderRadius: '8px', 
                    fontSize: '0.7rem', 
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    background: (order.status === 'selesai' || order.status === 'success') ? 'var(--primary-soft)' : '#FFF7ED',
                    color: (order.status === 'selesai' || order.status === 'success') ? 'var(--primary)' : '#EA580C',
                    border: '1px solid var(--border)'
                  }}>
                    {order.status || 'Pending'}
                  </span>
                </div>
                <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '0.85rem', fontWeight: '500' }}>
                  Terarsip pada {new Date(order.orderDate || order.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
                </p>
              </div>
              
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-dark)', marginBottom: '1rem' }}>IDR {order.totalAmount.toLocaleString('id-ID')}</div>
                <button 
                  className="btn-outline" 
                  onClick={() => setSelectedOrder(order)}
                >
                  Lihat Kuitansi
                </button>
              </div>
            </div>
          ))}
          {!loading && orders.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem', background: 'white', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
               <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
               <p style={{ color: 'var(--text-light)', fontWeight: '500' }}>Anda belum memiliki riwayat pembelian.</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Orders;
