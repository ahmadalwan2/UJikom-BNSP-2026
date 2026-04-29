import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Link } from 'react-router-dom';
import { showToast, showConfirm, showPrompt } from '../../utils/swal';
import axiosInstance from '../../utils/axiosInstance';
import AdminHeader from '../../components/AdminHeader';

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
    (c.name || '').toLowerCase().includes(searchTerm.toLowerCase())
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
        <AdminHeader 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
          title="Taxonomy Manager" 
          subtitle="Organize your product hierarchy and catalog classification structure." 
        />

        <div className="admin-content" style={{ padding: '2.5rem 3.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
             <div style={{ padding: '0.75rem 1.25rem', background: 'white', borderRadius: '12px', border: '1px solid var(--border)', fontSize: '0.85rem', fontWeight: '600' }}>
                Total Categories: <span style={{ color: 'var(--primary)' }}>{(categories || []).length} Segments</span>
             </div>
            <button className="btn-primary" onClick={handleAdd} style={{ 
              padding: '0.85rem 2rem', 
              borderRadius: '14px', 
              boxShadow: '0 10px 25px -5px rgba(255, 92, 0, 0.4)',
              background: 'var(--primary-gradient)',
              border: 'none'
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.5rem' }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              Add Segment
            </button>
          </div>

          <div className="admin-table-container" style={{ border: '2px solid var(--border)', borderRadius: '24px', boxShadow: 'var(--shadow-lg)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#F8FAFC' }}>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Category Name</th>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Global ID</th>
                  <th style={{ padding: '1.25rem 2.5rem', textAlign: 'right', fontSize: '0.75rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Operations</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="3" style={{ padding: '4rem', textAlign: 'center', color: '#94A3B8', fontWeight: '500' }}>Syncing taxonomy engine...</td></tr>
                ) : filteredCategories.map((c) => (
                  <tr key={c.id} style={{ borderBottom: '1px solid #F1F5F9', transition: '0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = '#F8FAFC'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '1.5rem 2.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--primary-soft)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>
                           <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                        </div>
                        <span style={{ fontWeight: '700', color: 'var(--text-dark)', fontSize: '1rem' }}>{c.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1.5rem 2.5rem', color: 'var(--text-light)', fontSize: '0.9rem', fontWeight: '600' }}>CAT_INDEX_{c.id}</td>
                    <td style={{ padding: '1.5rem 2.5rem', textAlign: 'right' }}>
                       <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          <button onClick={() => handleEdit(c.id, c.name)} className="btn-icon" title="Edit Taxonomy">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                          </button>
                          <button onClick={() => handleDelete(c.id, c.name)} className="btn-icon delete" title="Deactivate Category">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                          </button>
                       </div>
                    </td>
                  </tr>
                ))}
                {!loading && filteredCategories.length === 0 && (
                  <tr><td colSpan="3" style={{ padding: '4rem', textAlign: 'center', color: '#94A3B8', fontWeight: '500' }}>No category segments found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminCategories;
