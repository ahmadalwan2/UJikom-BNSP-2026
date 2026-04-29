import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Link } from 'react-router-dom';
import { showToast, showConfirm } from '../../utils/swal';
import axiosInstance from '../../utils/axiosInstance';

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
    o.User?.name.toLowerCase().includes(searchTerm.toLowerCase())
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
        <div className="admin-topbar">
          <div className="admin-search">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input 
              type="text" 
              placeholder="Cari ID atau Nama Pelanggan..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
             <Link to="/admin/profile" className="admin-avatar">AL</Link>
          </div>
        </div>

        <div className="admin-content">
          <header className="admin-header">
            <div>
              <h1>Order Management</h1>
              <p>Pantau dan kelola status pemenuhan pesanan pelanggan Anda.</p>
            </div>
          </header>

          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer Name</th>
                  <th>Total Amount</th>
                  <th>Order Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                   <tr><td colSpan="6" style={{textAlign: 'center', padding: '3rem', color: '#94A3B8'}}>Memuat data pesanan...</td></tr>
                ) : filteredOrders.map((o) => (
                  <tr key={o.id}>
                    <td style={{fontWeight: '600', color: '#0F172A'}}>#ORD-{o.id}</td>
                    <td style={{fontWeight: '600'}}>{o.User?.name || 'Guest'}</td>
                    <td style={{fontWeight: '600', color: '#0F172A'}}>IDR {o.totalAmount.toLocaleString('id-ID')}</td>
                    <td style={{color: '#64748B'}}>
                      {new Date(o.orderDate || o.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
                    </td>
                    <td>
                      <span className={`status-pill ${getStatusClass(o.status)}`}>
                        {o.status || 'Pending'}
                      </span>
                    </td>
                    <td>
                      <button className="btn-icon" onClick={() => updateStatus(o.id, o.status || 'pending')} title="Update Order Status">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.66V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5.34"></path><polygon points="18 2 22 6 12 16 8 16 8 12 18 2"></polygon></svg>
                      </button>
                    </td>
                  </tr>
                ))}
                {!loading && filteredOrders.length === 0 && (
                  <tr><td colSpan="6" style={{textAlign: 'center', padding: '3rem', color: '#94A3B8'}}>Tidak ada pesanan ditemukan.</td></tr>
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
