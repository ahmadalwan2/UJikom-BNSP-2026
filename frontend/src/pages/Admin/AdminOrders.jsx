import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Link } from 'react-router-dom';
import { showToast, showConfirm } from '../../utils/swal';
import axiosInstance from '../../utils/axiosInstance';
import AdminHeader from '../../components/AdminHeader';

const AdminOrders = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axiosInstance.get('/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      showToast('Gagal mengambil data pesanan', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = orders.filter(o => 
    String(o.id).toLowerCase().includes(searchTerm.toLowerCase()) || 
    (o.User?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusClass = (status) => {
    if (!status) return 'processing';
    switch (status.toLowerCase()) {
      case 'selesai':
      case 'success':
      case 'settlement': return 'selesai';
      case 'pending': return 'pending';
      case 'expire':
      case 'cancel':
      case 'dibatalkan': return 'cancelled';
      default: return 'processing';
    }
  };

  const updateStatus = (id, current) => {
    const nextStatus = current === 'pending' ? 'selesai' : current === 'selesai' ? 'dibatalkan' : 'pending';
    showConfirm('Update Status?', `Ubah status pesanan #${id} menjadi "${nextStatus}"?`).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosInstance.put(`/orders/${id}`, { status: nextStatus });
          showToast('Status berhasil diperbarui');
          fetchOrders();
        } catch (error) {
          showToast('Gagal memperbarui status', 'error');
        }
      }
    });
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <AdminHeader 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
          title="Transaction Hub" 
          subtitle="Monitor and manage global customer order fulfillment in real-time." 
        />

        <div className="admin-content" style={{ padding: '2.5rem 3.5rem' }}>
           <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem' }}>
               <div style={{ padding: '0.75rem 1.25rem', background: 'white', borderRadius: '12px', border: '1px solid var(--border)', fontSize: '0.85rem', fontWeight: '600' }}>
                  Active Orders: <span style={{ color: 'var(--primary)' }}>{orders.filter(o => o.status !== 'selesai' && o.status !== 'dibatalkan').length} Processing</span>
               </div>
               <div style={{ padding: '0.75rem 1.25rem', background: 'white', borderRadius: '12px', border: '1px solid var(--border)', fontSize: '0.85rem', fontWeight: '600' }}>
                  Total Revenue: <span style={{ color: '#10B981' }}>IDR {(orders || []).reduce((acc, o) => acc + Number(o.totalAmount || 0), 0).toLocaleString('id-ID')}</span>
               </div>
            </div>

          <div className="admin-table-container" style={{ border: '2px solid var(--border)', borderRadius: '24px', boxShadow: 'var(--shadow-lg)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#F8FAFC' }}>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Order Identifier</th>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Customer Name</th>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Transaction Value</th>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Order Date</th>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Fullfillment Status</th>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'right', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" style={{ padding: '4rem', textAlign: 'center', color: '#94A3B8', fontWeight: '500' }}>Syncing transaction engine...</td></tr>
                ) : filteredOrders.map((o) => (
                  <tr key={o.id} style={{ borderBottom: '1px solid #F1F5F9', transition: '0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = '#F8FAFC'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '1.5rem 2.5rem', fontWeight: '700', color: 'var(--text-dark)', fontSize: '0.95rem' }}>#ORD-{o.id}</td>
                    <td style={{ padding: '1.5rem 2.5rem', fontWeight: '600', color: 'var(--text-dark)' }}>{o.User?.name || 'Guest'}</td>
                    <td style={{ padding: '1.5rem 2.5rem', fontWeight: '800', color: 'var(--text-dark)', fontSize: '0.95rem' }}>IDR {o.totalAmount.toLocaleString('id-ID')}</td>
                    <td style={{ padding: '1.5rem 2.5rem', color: 'var(--text-light)', fontSize: '0.9rem', fontWeight: '500' }}>
                      {new Date(o.orderDate || o.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
                    </td>
                    <td style={{ padding: '1.5rem 2.5rem' }}>
                      <span className={`status-pill ${getStatusClass(o.status)}`} style={{ 
                        fontSize: '0.65rem', 
                        fontWeight: '800', 
                        padding: '5px 12px', 
                        borderRadius: '8px',
                        letterSpacing: '0.5px'
                      }}>
                        {o.status || 'Pending'}
                      </span>
                    </td>
                    <td style={{ padding: '1.5rem 2.5rem', textAlign: 'right' }}>
                      <button className="btn-icon" onClick={() => updateStatus(o.id, o.status || 'pending')} title="Update Order Status" style={{ marginLeft: 'auto' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.66V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5.34"></path><polygon points="18 2 22 6 12 16 8 16 8 12 18 2"></polygon></svg>
                      </button>
                    </td>
                  </tr>
                ))}
                {!loading && filteredOrders.length === 0 && (
                  <tr><td colSpan="6" style={{ padding: '4rem', textAlign: 'center', color: '#94A3B8', fontWeight: '500' }}>No transaction records found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminOrders;
