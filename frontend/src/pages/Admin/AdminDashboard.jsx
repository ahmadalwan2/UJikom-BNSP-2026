import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Link } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';

const AdminDashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [stats, setStats] = useState([
    { label: 'Total Revenue', value: 'IDR 0', trend: 'Updating...', link: '/admin/orders', icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg> },
    { label: 'Total Orders', value: '0', trend: 'Live', link: '/admin/orders', icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg> },
    { label: 'Total Users', value: '0', trend: 'Active', link: '/admin/users', icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><polyline points="17 11 19 13 23 9"></polyline></svg> },
    { label: 'Total Products', value: '0', trend: 'In Stock', link: '/admin/products', icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg> },
  ]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [userRes, prodRes, orderRes] = await Promise.all([
        axiosInstance.get('/users'),
        axiosInstance.get('/products'),
        axiosInstance.get('/orders')
      ]);

      const totalRevenue = orderRes.data.reduce((acc, curr) => acc + curr.totalAmount, 0);
      
      setStats([
        { ...stats[0], value: `IDR ${(totalRevenue / 1000000).toFixed(1)}M` },
        { ...stats[1], value: orderRes.data.length.toString() },
        { ...stats[2], value: userRes.data.length.toString() },
        { ...stats[3], value: prodRes.data.length.toString() },
      ]);

      setRecentOrders(orderRes.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = recentOrders.filter(o => 
    String(o.id).toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.User?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        {/* Topbar Nexora Style */}
        <div className="admin-header">
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Intelligence Overview</h2>
            <p style={{ color: 'var(--text-light)' }}>Monitor your premium e-commerce ecosystem in real-time.</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="search-bar" style={{ maxWidth: '300px' }}>
              <input 
                type="text" 
                placeholder="Search intel..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Link to="/admin/profile" className="nav-icon" style={{ textDecoration: 'none', fontWeight: '700', fontSize: '0.9rem' }}>AL</Link>
          </div>
        </div>

        <div className="admin-content" style={{ padding: 0 }}>
          {/* Stats Grid - Nexora Style */}
          <section className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
            {stats.map((stat, i) => (
              <Link to={stat.link} key={i} className="stat-card" style={{ 
                background: 'white', 
                padding: '1.75rem', 
                borderRadius: 'var(--radius-md)', 
                border: '2px solid var(--border)', 
                textDecoration: 'none', 
                transition: 'var(--transition)',
                display: 'block' 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <div style={{ width: '40px', height: '40px', background: 'var(--bg-light)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dark)' }}>{stat.icon}</div>
                  <span style={{ fontSize: '0.7rem', fontWeight: '700', color: '#10B981', background: '#D1FAE5', padding: '4px 8px', borderRadius: '6px' }}>{stat.trend}</span>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-light)', display: 'block', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{stat.label}</span>
                  <span style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--text-dark)' }}>{stat.value}</span>
                </div>
              </Link>
            ))}
          </section>

          {/* Table - Nexora Style */}
          <div style={{ background: 'white', borderRadius: 'var(--radius-md)', border: '2px solid var(--border)', overflow: 'hidden' }}>
            <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.1rem' }}>Live Transaction Feed</h3>
              <Link to="/admin/orders" style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>View All →</Link>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'var(--bg-light)', borderBottom: '1px solid var(--border)' }}>
                    <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Order ID</th>
                    <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Customer</th>
                    <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Amount</th>
                    <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan="4" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-light)' }}>Analyzing data...</td></tr>
                  ) : filteredOrders.map((order) => (
                    <tr key={order.id} style={{ borderBottom: '1px solid var(--border)', transition: '0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = 'var(--bg-light)'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ padding: '1.25rem 2rem', fontWeight: '600', color: 'var(--text-dark)', fontSize: '0.9rem' }}>#ORD-{order.id}</td>
                      <td style={{ padding: '1.25rem 2rem', color: 'var(--text-dark)', fontSize: '0.9rem' }}>{order.User?.name || 'Guest'}</td>
                      <td style={{ padding: '1.25rem 2rem', fontWeight: '700', fontSize: '0.9rem' }}>IDR {order.totalAmount.toLocaleString('id-ID')}</td>
                      <td style={{ padding: '1.25rem 2rem' }}>
                        <span style={{ 
                          fontSize: '0.7rem', 
                          fontWeight: '700', 
                          padding: '4px 10px', 
                          borderRadius: '6px',
                          textTransform: 'uppercase',
                          background: (order.status === 'selesai' || order.status === 'success') ? '#DCFCE7' : '#FEF3C7',
                          color: (order.status === 'selesai' || order.status === 'success') ? '#15803D' : '#92400E',
                          border: `1px solid ${(order.status === 'selesai' || order.status === 'success') ? '#BBF7D0' : '#FDE68A'}`
                        }}>
                          {order.status || 'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
