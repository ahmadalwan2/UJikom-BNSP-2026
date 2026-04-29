import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Link } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';

const AdminDashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const adminName = JSON.parse(localStorage.getItem('user') || '{}').name || 'Admin';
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

      const totalRevenue = (orderRes.data || []).reduce((acc, curr) => acc + Number(curr.totalAmount || 0), 0);
      
      setStats([
        { ...stats[0], value: `IDR ${(totalRevenue / 1000000).toFixed(1)}M` },
        { ...stats[1], value: orderRes.data.length.toString() },
        { ...stats[2], value: userRes.data.length.toString() },
        { ...stats[3], value: prodRes.data.length.toString() },
      ]);

      setRecentOrders(orderRes.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      const { showToast } = await import('../../utils/swal');
      showToast('Gagal memuat data dashboard. Pastikan backend aktif.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = recentOrders.filter(o => 
    String(o.id).toLowerCase().includes(searchTerm.toLowerCase()) || 
    (o.User?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        {/* Premium Topbar */}
        <div className="admin-topbar" style={{ 
          padding: '1.5rem 3.5rem', 
          background: 'rgba(255, 255, 255, 0.7)', 
          backdropFilter: 'blur(15px) saturate(180%)', 
          borderBottom: '1px solid rgba(226, 232, 240, 0.8)', 
          position: 'sticky', 
          top: 0, 
          zIndex: 100,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.6rem', 
              padding: '0.5rem 1.25rem', 
              background: 'rgba(16, 185, 129, 0.1)', 
              borderRadius: '50px',
              border: '1px solid rgba(16, 185, 129, 0.2)'
            }}>
              <span style={{ width: '8px', height: '8px', background: '#10B981', borderRadius: '50%', boxShadow: '0 0 10px #10B981' }}></span>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#065F46', letterSpacing: '0.05em', textTransform: 'uppercase' }}>System Operational</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div className="search-bar" style={{ 
              width: '400px', 
              background: 'rgba(241, 245, 249, 0.5)', 
              border: '1px solid #E2E8F0',
              padding: '0.6rem 1.2rem',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.8rem',
              transition: 'all 0.3s ease'
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#94A3B8' }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input 
                type="text" 
                placeholder="Search analytics, orders, or customers..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ 
                  background: 'transparent', 
                  border: 'none', 
                  outline: 'none', 
                  width: '100%', 
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  color: 'var(--text-dark)'
                }}
              />
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingLeft: '1rem', borderLeft: '1px solid #E2E8F0' }}>
               <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-dark)' }}>{adminName}</div>
                  <div style={{ fontSize: '0.7rem', fontWeight: '600', color: 'var(--text-light)' }}>Administrator</div>
               </div>
               <Link to="/admin/profile" className="admin-avatar" style={{ 
                 background: 'var(--primary-gradient)', 
                 width: '42px', 
                 height: '42px', 
                 borderRadius: '12px',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                 color: 'white',
                 fontWeight: '800',
                 fontSize: '0.9rem',
                 boxShadow: '0 4px 12px rgba(255, 107, 0, 0.3)',
                 textDecoration: 'none'
               }}>
                 {adminName.substring(0, 2).toUpperCase()}
               </Link>
            </div>
          </div>
        </div>

        <div className="admin-content" style={{ padding: '2.5rem 3.5rem' }}>
          {/* Welcome Section */}
          <header style={{ marginBottom: '3rem' }}>
            <div style={{ 
              background: 'var(--secondary)', 
              padding: '3rem', 
              borderRadius: '32px', 
              position: 'relative', 
              overflow: 'hidden',
              boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.3)',
              color: 'white'
            }}>
              <div style={{ position: 'relative', zIndex: 2 }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white' }}>
                  Welcome back, <span style={{ color: 'var(--primary)' }}>{adminName}!</span>
                </h1>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.1rem', maxWidth: '500px' }}>Your premium ecosystem is performing 12% better than last week. Ready to scale?</p>
              </div>
              
              {/* Decorative Mesh */}
              <div style={{ 
                position: 'absolute', 
                top: '-50%', 
                right: '-10%', 
                width: '400px', 
                height: '400px', 
                background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)', 
                opacity: 0.2,
                filter: 'blur(50px)'
              }}></div>
            </div>
          </header>

          {/* Stats Grid - Ultra Premium */}
          <section className="stats-grid" style={{ marginBottom: '4rem' }}>
            {stats.map((stat, i) => (
              <Link to={stat.link} key={i} className="stat-card" style={{ 
                border: '1px solid var(--border)',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ 
                    width: '48px', 
                    height: '48px', 
                    borderRadius: '14px', 
                    background: i === 0 ? 'rgba(255, 92, 0, 0.1)' : 'var(--bg-light)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: i === 0 ? 'var(--primary)' : 'var(--text-dark)'
                  }}>
                    {stat.icon}
                  </div>
                  <span style={{ 
                    fontSize: '0.7rem', 
                    fontWeight: '800', 
                    padding: '4px 10px', 
                    borderRadius: '8px', 
                    background: i === 0 ? '#DCFCE7' : '#F1F5F9',
                    color: i === 0 ? '#059669' : '#64748B',
                    textTransform: 'uppercase'
                  }}>{stat.trend}</span>
                </div>
                <div>
                  <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-light)', display: 'block', marginBottom: '0.5rem' }}>{stat.label}</span>
                  <span style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-dark)', letterSpacing: '-0.03em' }}>{stat.value}</span>
                </div>
              </Link>
            ))}
          </section>

          {/* Table Feed - Premium Minimalist */}
          <div style={{ background: 'white', borderRadius: '32px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden' }}>
            <div style={{ padding: '2rem 2.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Live Transaction Feed</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>Real-time updates from your global customers.</p>
              </div>
              <Link to="/admin/orders" className="btn-outline" style={{ fontSize: '0.85rem', padding: '0.6rem 1.25rem', borderRadius: '12px' }}>View History</Link>
            </div>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#F8FAFC' }}>
                    <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Order Identifier</th>
                    <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Client Profile</th>
                    <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Revenue Value</th>
                    <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Current State</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan="4" style={{ padding: '4rem', textAlign: 'center', color: '#94A3B8', fontWeight: '500' }}>Syncing global data engine...</td></tr>
                  ) : filteredOrders.map((order) => (
                    <tr key={order.id} style={{ borderBottom: '1px solid #F1F5F9', transition: '0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = '#F8FAFC'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ padding: '1.5rem 2.5rem', fontWeight: '700', color: 'var(--text-dark)', fontSize: '0.95rem' }}>#ORD-{order.id}</td>
                      <td style={{ padding: '1.5rem 2.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: '700' }}>{(order.User?.name || 'G').charAt(0)}</div>
                          <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>{order.User?.name || 'Guest Customer'}</span>
                        </div>
                      </td>
                      <td style={{ padding: '1.5rem 2.5rem', fontWeight: '800', fontSize: '0.95rem', color: 'var(--text-dark)' }}>IDR {(order.totalAmount || 0).toLocaleString('id-ID')}</td>
                      <td style={{ padding: '1.5rem 2.5rem' }}>
                        <span style={{ 
                          fontSize: '0.65rem', 
                          fontWeight: '800', 
                          padding: '5px 12px', 
                          borderRadius: '8px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          background: (order.status === 'selesai' || order.status === 'success' || order.status === 'settlement') ? '#DCFCE7' : '#FEF3C7',
                          color: (order.status === 'selesai' || order.status === 'success' || order.status === 'settlement') ? '#15803D' : '#92400E',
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
