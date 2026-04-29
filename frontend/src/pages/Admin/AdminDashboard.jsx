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
      <main className="admin-main" style={{ padding: '2rem 3rem', background: 'var(--bg-light)', minHeight: '100vh' }}>
        {/* Topbar Premium SaaS Style */}
        <div className="admin-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h2 style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '0.25rem', letterSpacing: '-1px' }}>
              Intelligence <span style={{ background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Overview</span>
            </h2>
            <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', fontWeight: '500' }}>Monitor your premium e-commerce ecosystem in real-time.</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div className="search-bar glass" style={{ display: 'flex', alignItems: 'center', padding: '0.75rem 1.25rem', borderRadius: '100px', width: '320px', boxShadow: 'var(--shadow-sm)', transition: 'var(--transition)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-light)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px' }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input 
                type="text" 
                placeholder="Search intelligence..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '0.9rem', color: 'var(--text-dark)' }}
              />
            </div>
            <Link to="/admin/profile" className="user-avatar-link" style={{ width: '45px', height: '45px', fontSize: '1rem', fontWeight: '700', boxShadow: 'var(--shadow-md)' }}>AL</Link>
          </div>
        </div>

        <div className="admin-content" style={{ padding: 0 }}>
          {/* Stats Grid - Premium SaaS Style */}
          <section className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
            {stats.map((stat, i) => (
              <Link to={stat.link} key={i} className="stat-card glass" style={{ 
                padding: '1.75rem', 
                borderRadius: 'var(--radius-lg)', 
                textDecoration: 'none', 
                transition: 'var(--transition)',
                display: 'block',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                e.currentTarget.style.borderColor = 'var(--primary)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
              }}>
                <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'var(--primary-soft)', borderRadius: '50%', filter: 'blur(30px)', zIndex: 0 }}></div>
                
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                    <div style={{ width: '48px', height: '48px', background: 'white', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', boxShadow: 'var(--shadow-sm)' }}>
                      {stat.icon}
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#059669', background: '#D1FAE5', padding: '6px 10px', borderRadius: '8px', border: '1px solid #A7F3D0' }}>
                      {stat.trend}
                    </span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-light)', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{stat.label}</span>
                    <span style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-dark)', letterSpacing: '-0.5px' }}>{stat.value}</span>
                  </div>
                </div>
              </Link>
            ))}
          </section>

          {/* Table - Premium SaaS Style */}
          <div className="glass" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            <div style={{ padding: '1.75rem 2rem', borderBottom: '1px solid rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.5)' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-dark)' }}>Live Transaction Feed</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginTop: '0.2rem' }}>Real-time updates of premium purchases</p>
              </div>
              <Link to="/admin/orders" className="btn-outline" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem', borderRadius: '8px' }}>View All Activity →</Link>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.8)', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                    <th style={{ padding: '1.25rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '1px' }}>Order Ref</th>
                    <th style={{ padding: '1.25rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '1px' }}>Customer Entity</th>
                    <th style={{ padding: '1.25rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '1px' }}>Valuation</th>
                    <th style={{ padding: '1.25rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '1px' }}>Current Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan="4" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-light)' }}><span className="loader-dots">Analyzing data streams...</span></td></tr>
                  ) : filteredOrders.map((order) => (
                    <tr key={order.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.03)', transition: 'all 0.2s ease', cursor: 'pointer', background: 'white' }} onMouseOver={(e) => { e.currentTarget.style.background = 'var(--bg-light)'; e.currentTarget.style.transform = 'scale(1.002)'; }} onMouseOut={(e) => { e.currentTarget.style.background = 'white'; e.currentTarget.style.transform = 'scale(1)'; }}>
                      <td style={{ padding: '1.5rem 2rem', fontWeight: '700', color: 'var(--text-dark)', fontSize: '0.95rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                          #ORD-{order.id}
                        </div>
                      </td>
                      <td style={{ padding: '1.5rem 2rem', color: 'var(--text-dark)', fontSize: '0.95rem', fontWeight: '500' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary-soft)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '0.8rem' }}>
                            {(order.User?.name || 'G')[0].toUpperCase()}
                          </div>
                          {order.User?.name || 'Guest User'}
                        </div>
                      </td>
                      <td style={{ padding: '1.5rem 2rem', fontWeight: '700', fontSize: '0.95rem', color: 'var(--text-dark)' }}>IDR {order.totalAmount.toLocaleString('id-ID')}</td>
                      <td style={{ padding: '1.5rem 2rem' }}>
                        <span style={{ 
                          fontSize: '0.75rem', 
                          fontWeight: '700', 
                          padding: '6px 12px', 
                          borderRadius: '8px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          background: (order.status === 'selesai' || order.status === 'success') ? '#ECFDF5' : '#FEF3C7',
                          color: (order.status === 'selesai' || order.status === 'success') ? '#059669' : '#D97706',
                          border: `1px solid ${(order.status === 'selesai' || order.status === 'success') ? '#A7F3D0' : '#FDE68A'}`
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
