import React, { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Link } from 'react-router-dom';
import { showToast } from '../../utils/swal';

const AdminNotifications = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Order Received', message: 'Order #ORD-001 has been placed by John Doe.', time: '2 mins ago', type: 'order', unread: true },
    { id: 2, title: 'Low Stock Alert', message: 'Inventory for "Premium Leather Watch" is below 5 units.', time: '1 hour ago', type: 'stock', unread: true },
    { id: 3, title: 'New User Registered', message: 'A new user "Jane Smith" has joined Lumira.', time: '3 hours ago', type: 'user', unread: false },
    { id: 4, title: 'Payment Successful', message: 'Payment for #ORD-002 has been verified.', time: '5 hours ago', type: 'payment', unread: false },
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({...n, unread: false})));
    showToast('All notifications marked as read');
  };

  const deleteNotif = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
    showToast('Notification removed', 'info');
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <div className="admin-topbar">
          <div className="admin-search">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input type="text" placeholder="Search notifications..." />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
             <Link to="/admin/profile" className="admin-avatar">AL</Link>
          </div>
        </div>

        <div className="admin-content">
          <header className="admin-header">
            <div>
              <h1>Notifications Center</h1>
              <p>Stay updated with the latest activity across Lumira.</p>
            </div>
            <button className="btn-primary" onClick={markAllRead}>Mark All as Read</button>
          </header>

          <div className="notification-list" style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
            {notifications.map((n) => (
              <div key={n.id} className={`content-card`} style={{
                padding: '1.5rem', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1.5rem',
                borderLeft: n.unread ? '4px solid var(--primary)' : '1px solid #F1F5F9',
                background: n.unread ? 'rgba(255, 107, 0, 0.02)' : '#FFFFFF'
              }}>
                <div style={{
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px', 
                  background: n.unread ? 'var(--primary-soft)' : '#F8FAFC',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: n.unread ? 'var(--primary)' : '#64748B'
                }}>
                  {n.type === 'order' && <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>}
                  {n.type === 'stock' && <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>}
                  {n.type === 'user' && <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>}
                  {n.type === 'payment' && <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>}
                </div>
                <div style={{flexGrow: 1}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem'}}>
                    <h3 style={{fontSize: '1rem', fontWeight: '600', marginBottom: '0'}}>{n.title}</h3>
                    <span style={{fontSize: '0.8rem', color: '#94A3B8', fontWeight: '500'}}>{n.time}</span>
                  </div>
                  <p style={{margin: '0', color: '#64748B', fontSize: '0.9rem'}}>{n.message}</p>
                </div>
                <button className="btn-icon" onClick={() => deleteNotif(n.id)} title="Remove Notification">
                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>
            ))}
            {notifications.length === 0 && (
              <div style={{textAlign: 'center', padding: '5rem', background: '#F8FAFC', borderRadius: '24px'}}>
                 <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📭</div>
                 <h2 style={{fontSize: '1.25rem'}}>All Caught Up!</h2>
                 <p>No new notifications at the moment.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminNotifications;
