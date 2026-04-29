import React from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Link } from 'react-router-dom';
import { showToast } from '../../utils/swal';

const AdminProfile = () => {
  const admin = {
    name: "Admin Utama",
    role: "Super Admin",
    email: "admin@lumira.com",
    lastLogin: "27 April 2026, 20:15",
    avatar: "AL"
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    showToast('Profil admin berhasil diperbarui!');
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <div className="admin-topbar">
          <div className="admin-search">
             <h2 style={{margin: 0, fontSize: '1.25rem', fontWeight: '600'}}>Admin Account</h2>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
             <div className="admin-avatar">{admin.avatar}</div>
          </div>
        </div>

        <div className="admin-content">
          <header className="admin-header">
            <div>
              <h1>Profil Saya</h1>
              <p>Kelola pengaturan akun dan identitas admin Anda.</p>
            </div>
            <button className="btn-primary" onClick={handleUpdate}>Simpan Perubahan</button>
          </header>

          <div className="profile-grid" style={{
            display: 'grid', 
            gridTemplateColumns: '350px 1fr', 
            gap: '2.5rem',
            alignItems: 'start'
          }}>
            <div className="content-card" style={{padding: '2.5rem', textAlign: 'center'}}>
               <div className="admin-avatar" style={{
                 width: '120px', 
                 height: '120px', 
                 fontSize: '3rem', 
                 margin: '0 auto 1.5rem',
                 background: 'var(--primary)',
                 color: 'white',
                 boxShadow: '0 20px 40px -10px rgba(255, 107, 0, 0.4)'
               }}>{admin.avatar}</div>
               <h2 style={{marginBottom: '0.25rem'}}>{admin.name}</h2>
               <p style={{color: '#94A3B8', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px'}}>{admin.role}</p>
               <div style={{
                 marginTop: '2rem', 
                 padding: '1rem', 
                 background: '#F8FAFC', 
                 borderRadius: '16px',
                 fontSize: '0.85rem',
                 color: '#64748B'
               }}>
                 Logon terakhir: <br/><strong>{admin.lastLogin}</strong>
               </div>
            </div>

            <div className="content-card" style={{padding: '2.5rem'}}>
               <h3 style={{marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                 Detail Personal
               </h3>
               <form style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
                    <div className="info-group">
                      <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#475569'}}>Nama Lengkap</label>
                      <input type="text" defaultValue={admin.name} className="admin-input-style" style={{
                        width: '100%', padding: '0.85rem', borderRadius: '12px', border: '1px solid #E2E8F0'
                      }} />
                    </div>
                    <div className="info-group">
                      <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#475569'}}>Alamat Email</label>
                      <input type="email" defaultValue={admin.email} className="admin-input-style" style={{
                        width: '100%', padding: '0.85rem', borderRadius: '12px', border: '1px solid #E2E8F0'
                      }} />
                    </div>
                  </div>
                  <div className="info-group">
                      <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#475569'}}>Ganti Password</label>
                      <input type="password" placeholder="••••••••" className="admin-input-style" style={{
                        width: '100%', padding: '0.85rem', borderRadius: '12px', border: '1px solid #E2E8F0'
                      }} />
                  </div>
               </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminProfile;
