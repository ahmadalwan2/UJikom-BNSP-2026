import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Link } from 'react-router-dom';
import { showToast, showConfirm } from '../../utils/swal';
import axiosInstance from '../../utils/axiosInstance';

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
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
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
        <div className="admin-header">
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Community Directory</h2>
            <p style={{ color: 'var(--text-light)' }}>Monitor and manage account accessibility and roles.</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="search-bar" style={{ maxWidth: '300px' }}>
              <input 
                type="text" 
                placeholder="Search users..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Link to="/admin/profile" className="nav-icon" style={{ textDecoration: 'none' }}>AL</Link>
          </div>
        </div>

        <div className="admin-content" style={{ padding: 0 }}>
          <div style={{ background: 'white', borderRadius: 'var(--radius-md)', border: '2px solid var(--border)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--bg-light)', borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>User Info</th>
                  <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Email</th>
                  <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Role</th>
                  <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Joined</th>
                  <th style={{ padding: '1rem 2rem', textAlign: 'right', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-light)' }}>Syncing community data...</td></tr>
                ) : filteredUsers.map((u) => (
                  <tr key={u.id} style={{ borderBottom: '1px solid var(--border)', transition: '0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = 'var(--bg-light)'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary-soft)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '0.8rem' }}>
                          {u.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div style={{ fontWeight: '600', color: 'var(--text-dark)', fontSize: '0.9rem' }}>{u.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>ID: #{u.id}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 2rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>{u.email}</td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: '700', padding: '4px 10px', borderRadius: '6px', background: u.role === 'admin' ? 'var(--primary-soft)' : 'white', color: u.role === 'admin' ? 'var(--primary)' : 'var(--text-dark)', border: '1px solid var(--border)', textTransform: 'uppercase' }}>
                        {u.role}
                      </span>
                    </td>
                    <td style={{ padding: '1.25rem 2rem', color: 'var(--text-light)', fontSize: '0.85rem' }}>
                      {new Date(u.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td style={{ padding: '1.25rem 2rem', textAlign: 'right' }}>
                      <button onClick={() => handleDelete(u.id, u.name)} style={{ border: '1px solid #FEE2E2', background: '#FEF2F2', padding: '6px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', marginLeft: 'auto' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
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
