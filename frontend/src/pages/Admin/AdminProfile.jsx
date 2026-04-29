import React, { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Link } from 'react-router-dom';
import { showToast } from '../../utils/swal';
import AdminHeader from '../../components/AdminHeader';

const AdminProfile = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const user = JSON.parse(localStorage.getItem('user')) || {
    name: "Admin Utama",
    role: "Super Admin",
    email: "admin@lumira.com",
    lastLogin: "27 April 2026, 20:15",
    avatar: "AL"
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    showToast('Admin profile updated successfully!', 'success');
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <AdminHeader 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
          title="Account Settings" 
          subtitle="Manage your administrative identity and security preferences." 
        />

        <div className="admin-content" style={{ padding: '3.5rem' }}>
          <div className="profile-grid" style={{
            display: 'grid', 
            gridTemplateColumns: '380px 1fr', 
            gap: '3rem',
            alignItems: 'start'
          }}>
            <div className="content-card" style={{ padding: '3rem', textAlign: 'center', borderRadius: '32px', border: '2px solid var(--border)' }}>
               <div style={{ 
                 width: '140px', 
                 height: '140px', 
                 fontSize: '3.5rem', 
                 margin: '0 auto 2rem',
                 background: 'var(--primary-gradient)',
                 color: 'white',
                 borderRadius: '32px',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                 fontWeight: '800',
                 boxShadow: '0 25px 50px -12px rgba(255, 92, 0, 0.5)',
                 transform: 'rotate(-3deg)'
               }}>{user.name.substring(0, 2).toUpperCase()}</div>
               
               <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '0.5rem' }}>{user.name}</h2>
               <span style={{ 
                 padding: '5px 15px', 
                 background: 'var(--secondary)', 
                 color: 'white', 
                 borderRadius: '100px', 
                 fontSize: '0.7rem', 
                 fontWeight: '700', 
                 textTransform: 'uppercase', 
                 letterSpacing: '1px' 
               }}>{user.role}</span>
               
               <div style={{
                 marginTop: '3rem', 
                 padding: '1.5rem', 
                 background: '#F8FAFC', 
                 borderRadius: '20px',
                 fontSize: '0.85rem',
                 color: '#64748B',
                 textAlign: 'left',
                 border: '1px solid #E2E8F0'
               }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.75rem' }}>
                    <span style={{ fontWeight: '600' }}>Status:</span>
                    <span style={{ color: '#10B981', fontWeight: '700' }}>● Active</span>
                 </div>
                 <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: '600' }}>Last Login:</span>
                    <span style={{ fontWeight: '500' }}>{user.lastLogin || 'Today, 14:20'}</span>
                 </div>
               </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="content-card" style={{ padding: '3rem', borderRadius: '32px', border: '2px solid var(--border)' }}>
                 <h3 style={{ marginBottom: '2.5rem', fontSize: '1.25rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                   <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--primary-soft)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                   </div>
                   Personal Intelligence
                 </h3>
                 <form style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                      <div className="info-group">
                        <label style={{ color: '#94A3B8', fontWeight: '700', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.75rem', display: 'block' }}>Display Name</label>
                        <input type="text" defaultValue={user.name} style={{ width: '100%', padding: '1rem 1.25rem', borderRadius: '14px', border: '2px solid #F1F5F9', background: '#F8FAFC', fontWeight: '600' }} />
                      </div>
                      <div className="info-group">
                        <label style={{ color: '#94A3B8', fontWeight: '700', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.75rem', display: 'block' }}>Email Protocol</label>
                        <input type="email" defaultValue={user.email} style={{ width: '100%', padding: '1rem 1.25rem', borderRadius: '14px', border: '2px solid #F1F5F9', background: '#F8FAFC', fontWeight: '600' }} />
                      </div>
                    </div>
                    <div className="info-group">
                        <label style={{ color: '#94A3B8', fontWeight: '700', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.75rem', display: 'block' }}>Security Token (Password)</label>
                        <input type="password" placeholder="••••••••••••••••" style={{ width: '100%', padding: '1rem 1.25rem', borderRadius: '14px', border: '2px solid #F1F5F9', background: '#F8FAFC', fontWeight: '600' }} />
                    </div>
                 </form>
              </div>

              <div className="content-card" style={{ padding: '2rem 3rem', borderRadius: '24px', border: '1px solid #FEE2E2', background: '#FFF1F2' }}>
                 <h4 style={{ color: '#E11D48', fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Danger Zone</h4>
                 <p style={{ color: '#9F1239', fontSize: '0.85rem' }}>Once you delete your administrative account, there is no going back. Please be certain.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminProfile;
