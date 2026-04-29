import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Link } from 'react-router-dom';
import { showToast, showConfirm } from '../../utils/swal';
import axiosInstance from '../../utils/axiosInstance';
import AdminHeader from '../../components/AdminHeader';

const AdminUsers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axiosInstance.get('/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
      showToast('Gagal mengambil data user', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(u => 
    (u.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
    (u.email || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id, name) => {
    showConfirm('Hapus User?', `Apakah Anda yakin ingin menghapus user "${name}"?`).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosInstance.delete(`/users/${id}`);
          showToast(`User ${name} berhasil dihapus`, 'success');
          fetchUsers();
        } catch (error) {
          console.error('Error deleting user:', error);
          showToast('Gagal menghapus user', 'error');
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
          title="Community Directory" 
          subtitle="Monitor and manage account accessibility and global roles." 
        />

        <div className="admin-content" style={{ padding: '2.5rem 3.5rem' }}>
           <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem' }}>
               <div style={{ padding: '0.75rem 1.25rem', background: 'white', borderRadius: '12px', border: '1px solid var(--border)', fontSize: '0.85rem', fontWeight: '600' }}>
                  Total Users: <span style={{ color: 'var(--primary)' }}>{users.length} Members</span>
               </div>
               <div style={{ padding: '0.75rem 1.25rem', background: 'white', borderRadius: '12px', border: '1px solid var(--border)', fontSize: '0.85rem', fontWeight: '600' }}>
                  Admins: <span style={{ color: 'var(--primary)' }}>{users.filter(u => u.role === 'admin').length} Accounts</span>
               </div>
            </div>

          <div className="admin-table-container" style={{ border: '2px solid var(--border)', borderRadius: '24px', boxShadow: 'var(--shadow-lg)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#F8FAFC' }}>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>User Profile</th>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Contact Email</th>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Access Role</th>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Registration Date</th>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'right', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="5" style={{ padding: '4rem', textAlign: 'center', color: '#94A3B8', fontWeight: '500' }}>Syncing community engine...</td></tr>
                ) : filteredUsers.map((u) => (
                  <tr key={u.id} style={{ borderBottom: '1px solid #F1F5F9', transition: '0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = '#F8FAFC'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '1.5rem 2.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: u.role === 'admin' ? 'var(--primary-gradient)' : 'var(--secondary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '0.9rem' }}>
                          {(u.name || '??').substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div style={{ fontWeight: '700', color: 'var(--text-dark)', fontSize: '1rem' }}>{u.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', fontWeight: '600' }}>MEMBER_ID: #{u.id}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '1.5rem 2.5rem', color: 'var(--text-dark)', fontSize: '0.95rem', fontWeight: '500' }}>{u.email}</td>
                    <td style={{ padding: '1.5rem 2.5rem' }}>
                      <span style={{ 
                        fontSize: '0.65rem', 
                        fontWeight: '800', 
                        padding: '5px 12px', 
                        borderRadius: '8px', 
                        background: u.role === 'admin' ? 'var(--primary-soft)' : '#F1F5F9', 
                        color: u.role === 'admin' ? 'var(--primary)' : '#64748B', 
                        border: `1px solid ${u.role === 'admin' ? 'var(--primary-soft)' : '#E2E8F0'}`,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        {u.role}
                      </span>
                    </td>
                    <td style={{ padding: '1.5rem 2.5rem', color: 'var(--text-light)', fontSize: '0.9rem', fontWeight: '500' }}>
                      {new Date(u.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
                    </td>
                    <td style={{ padding: '1.5rem 2.5rem', textAlign: 'right' }}>
                      <button onClick={() => handleDelete(u.id, u.name)} className="btn-icon delete" style={{ marginLeft: 'auto' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminUsers;
