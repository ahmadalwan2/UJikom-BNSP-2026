import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Link } from 'react-router-dom';
import { showToast, showConfirm, showPrompt } from '../../utils/swal';
import axiosInstance from '../../utils/axiosInstance';

const AdminCategories = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axiosInstance.get('/categorys');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
      showToast('Gagal mengambil data kategori', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id, name) => {
    showConfirm('Hapus Kategori?', `Yakin ingin menghapus kategori "${name}"?`).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosInstance.delete(`/categorys/${id}`);
          showToast('Kategori berhasil dihapus');
          fetchCategories();
        } catch (error) {
          showToast('Gagal menghapus kategori', 'error');
        }
      }
    });
  };

  const handleAdd = () => {
    showPrompt('Tambah Kategori Baru', 'Masukkan nama kategori...').then(async (result) => {
      if (result.value) {
        try {
          await axiosInstance.post('/categorys', { name: result.value });
          showToast(`Kategori "${result.value}" berhasil dibuat!`);
          fetchCategories();
        } catch (error) {
          showToast('Gagal menambah kategori', 'error');
        }
      }
    });
  };

  const handleEdit = (id, currentName) => {
    showPrompt('Edit Kategori', 'Masukkan nama baru...', currentName).then(async (result) => {
      if (result.value && result.value !== currentName) {
        try {
          await axiosInstance.put(`/categorys/${id}`, { name: result.value });
          showToast('Kategori berhasil diperbarui');
          fetchCategories();
        } catch (error) {
          showToast('Gagal memperbarui kategori', 'error');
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
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Collection Groups</h2>
            <p style={{ color: 'var(--text-light)' }}>Organize your products into clean, navigable categories.</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="search-bar" style={{ maxWidth: '300px' }}>
              <input 
                type="text" 
                placeholder="Search categories..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Link to="/admin/profile" className="nav-icon" style={{ textDecoration: 'none' }}>AL</Link>
          </div>
        </div>

        <div className="admin-content" style={{ padding: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
            <button className="btn-primary" onClick={handleAdd}>+ Add Category</button>
          </div>

          <div style={{ background: 'white', borderRadius: 'var(--radius-md)', border: '2px solid var(--border)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--bg-light)', borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>ID</th>
                  <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Category Name</th>
                  <th style={{ padding: '1rem 2rem', textAlign: 'right', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="3" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-light)' }}>Syncing categories...</td></tr>
                ) : filteredCategories.map((c) => (
                  <tr key={c.id} style={{ borderBottom: '1px solid var(--border)', transition: '0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = 'var(--bg-light)'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '1.25rem 2rem', color: 'var(--text-light)', fontWeight: '600' }}>#{c.id}</td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <div style={{ fontWeight: '600', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: 'var(--primary)' }}></div>
                        {c.name}
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 2rem', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                        <button onClick={() => handleEdit(c.id, c.name)} style={{ border: '1px solid var(--border)', background: 'white', padding: '6px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                        <button onClick={() => handleDelete(c.id, c.name)} style={{ border: '1px solid #FEE2E2', background: '#FEF2F2', padding: '6px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                        </button>
                      </div>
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

export default AdminCategories;
