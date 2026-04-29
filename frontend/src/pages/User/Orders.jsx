import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import axiosInstance from '../../utils/axiosInstance';

const Orders = () => {
  const navigate = useNavigate();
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
      
      <div className="container" style={{paddingTop: '10rem', paddingBottom: '8rem'}}>
        <header style={{ marginBottom: '5rem' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '500', color: 'var(--text-dark)', marginBottom: '1rem', letterSpacing: '-0.04em' }}>Acquisition History</h1>
          <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>Reviewing your curated collection of premium essentials.</p>
        </header>

        <div style={{ maxWidth: '850px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {loading ? (
             <p style={{ textAlign: 'center', color: '#64748B', padding: '4rem' }}>Loading purchase history...</p>
          ) : orders.map((order, index) => (
            <div key={index} style={{ 
              background: 'white', 
              padding: '2rem 3rem', 
              borderRadius: '24px', 
              border: '1px solid var(--border)', 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              transition: 'all 0.3s ease' 
            }} onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--primary)'} onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border)'}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-dark)' }}>#ORD-{order.id}</span>
                  <span style={{ 
                    padding: '0.35rem 0.75rem', 
                    borderRadius: '8px', 
                    fontSize: '0.65rem', 
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    background: (order.status === 'selesai' || order.status === 'success' || order.status === 'settlement') ? 'rgba(34, 197, 94, 0.1)' : '#FFF7ED',
                    color: (order.status === 'selesai' || order.status === 'success' || order.status === 'settlement') ? '#16a34a' : '#EA580C',
                    border: '1px solid transparent'
                  }}>
                    {order.status || 'Processing'}
                  </span>
                </div>
                <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '0.85rem', fontWeight: '500' }}>
                  Authenticated on {new Date(order.orderDate || order.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
                </p>
              </div>
              
              <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
                <div style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-dark)' }}>IDR {order.totalAmount.toLocaleString('id-ID')}</div>
                <button 
                  onClick={() => setSelectedOrder(order)}
                  style={{ 
                    background: 'var(--text-dark)', 
                    color: 'white', 
                    border: 'none', 
                    padding: '0.75rem 1.5rem', 
                    borderRadius: '12px', 
                    fontSize: '0.85rem', 
                    fontWeight: '600', 
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'var(--primary)'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'var(--text-dark)'}
                >
                  View Receipt
                </button>
              </div>
            </div>
          ))}
          {!loading && orders.length === 0 && (
            <div style={{ textAlign: 'center', padding: '10rem 0', background: 'white', borderRadius: '40px', border: '1px solid var(--border)' }}>
               <div style={{ fontSize: '3rem', marginBottom: '2rem', opacity: 0.2 }}>📦</div>
               <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>No Acquisitions Yet</h3>
               <p style={{ color: 'var(--text-light)' }}>Your premium journey is just beginning.</p>
               <button onClick={() => navigate('/products')} className="btn-primary" style={{ marginTop: '2.5rem', padding: '1rem 3rem', borderRadius: '14px' }}>Start Exploring</button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Orders;
