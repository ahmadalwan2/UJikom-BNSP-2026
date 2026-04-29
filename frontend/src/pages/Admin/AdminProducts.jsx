import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Link } from 'react-router-dom';
import { showToast, showConfirm } from '../../utils/swal';
import axiosInstance from '../../utils/axiosInstance';
import Swal from 'sweetalert2';
import AdminHeader from '../../components/AdminHeader';

const AdminProducts = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        axiosInstance.get('/products'),
        axiosInstance.get('/categorys')
      ]);
      setProducts(prodRes.data);
      setCategories(catRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      showToast('Gagal mengambil data produk', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(p => 
    (p.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
    (p.Category?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id, name) => {
    showConfirm('Hapus Produk?', `Yakin ingin menghapus "${name}"?`).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosInstance.delete(`/products/${id}`);
          showToast('Produk berhasil dihapus');
          fetchData();
        } catch (error) {
          showToast('Gagal menghapus produk', 'error');
        }
      }
    });
  };

  const handleAddProduct = () => {
    Swal.fire({
      title: '<h2 style="font-weight: 600; color: #0F172A;">Tambah Produk Baru</h2>',
      html: `
        <div style="text-align: left; padding: 1rem 0;">
          <div style="margin-bottom: 1.5rem;">
            <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: #475569;">Nama Produk</label>
            <input id="swal-name" class="swal2-input" style="margin: 0; width: 100%; border-radius: 12px; border: 1.5px solid #E2E8F0;" placeholder="Contoh: Jam Tangan Mewah">
          </div>
          <div style="margin-bottom: 1.5rem; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
             <div>
                <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: #475569;">Kategori</label>
                <select id="swal-categoryId" class="swal2-select" style="margin: 0; width: 100%; border-radius: 12px; border: 1.5px solid #E2E8F0;">
                  ${categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
                </select>
             </div>
             <div>
                <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: #475569;">Harga (IDR)</label>
                <input id="swal-price" type="number" class="swal2-input" style="margin: 0; width: 100%; border-radius: 12px; border: 1.5px solid #E2E8F0;" placeholder="2500000">
             </div>
          </div>
          <div style="margin-bottom: 1.5rem;">
            <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: #475569;">Stok Awal</label>
            <input id="swal-stock" type="number" class="swal2-input" style="margin: 0; width: 100%; border-radius: 12px; border: 1.5px solid #E2E8F0;" placeholder="10">
          </div>
          <div style="margin-bottom: 1.5rem;">
            <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: #475569;">URL Gambar</label>
            <input id="swal-image" class="swal2-input" style="margin: 0; width: 100%; border-radius: 12px; border: 1.5px solid #E2E8F0;" placeholder="https://...">
          </div>
          <div style="margin-bottom: 1.5rem;">
            <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: #475569;">Deskripsi</label>
            <textarea id="swal-description" class="swal2-textarea" style="margin: 0; width: 100%; border-radius: 12px; border: 1.5px solid #E2E8F0;" placeholder="Deskripsi produk..."></textarea>
          </div>
        </div>
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Buat Produk',
      confirmButtonColor: 'var(--primary)',
      cancelButtonColor: '#94A3B8',
      preConfirm: async () => {
        const name = document.getElementById('swal-name').value;
        const categoryId = document.getElementById('swal-categoryId').value;
        const price = document.getElementById('swal-price').value;
        const stock = document.getElementById('swal-stock').value;
        const image = document.getElementById('swal-image').value;
        const description = document.getElementById('swal-description').value;

        if (!name || !price || !stock) {
          Swal.showValidationMessage('Mohon isi semua field yang wajib');
          return false;
        }

        try {
          await axiosInstance.post('/products', { 
            name, 
            categoryId: parseInt(categoryId), 
            price: parseInt(price), 
            stock: parseInt(stock), 
            image: image || 'https://via.placeholder.com/150',
            description
          });
          return true;
        } catch (error) {
          Swal.showValidationMessage(`Gagal: ${error.response?.data?.error || error.message}`);
          return false;
        }
      }
    }).then((result) => {
      if (result.isConfirmed) {
        showToast('Produk baru berhasil ditambahkan!');
        fetchData();
      }
    });
  };

  const handleEdit = (product) => {
    Swal.fire({
      title: '<h2 style="font-weight: 600; color: #0F172A;">Edit Produk</h2>',
      html: `
        <div style="text-align: left; padding: 1rem 0;">
          <div style="margin-bottom: 1.5rem;">
            <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: #475569;">Nama Produk</label>
            <input id="swal-name" class="swal2-input" style="margin: 0; width: 100%; border-radius: 12px; border: 1.5px solid #E2E8F0;" value="${product.name}">
          </div>
          <div style="margin-bottom: 1.5rem; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
             <div>
                <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: #475569;">Kategori</label>
                <select id="swal-categoryId" class="swal2-select" style="margin: 0; width: 100%; border-radius: 12px; border: 1.5px solid #E2E8F0;">
                  ${categories.map(c => `<option value="${c.id}" ${c.id === product.categoryId ? 'selected' : ''}>${c.name}</option>`).join('')}
                </select>
             </div>
             <div>
                <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: #475569;">Harga (IDR)</label>
                <input id="swal-price" type="number" class="swal2-input" style="margin: 0; width: 100%; border-radius: 12px; border: 1.5px solid #E2E8F0;" value="${product.price}">
             </div>
          </div>
          <div style="margin-bottom: 1.5rem;">
            <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: #475569;">Stok</label>
            <input id="swal-stock" type="number" class="swal2-input" style="margin: 0; width: 100%; border-radius: 12px; border: 1.5px solid #E2E8F0;" value="${product.stock}">
          </div>
          <div style="margin-bottom: 1.5rem;">
            <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: #475569;">URL Gambar</label>
            <input id="swal-image" class="swal2-input" style="margin: 0; width: 100%; border-radius: 12px; border: 1.5px solid #E2E8F0;" value="${product.image}">
          </div>
          <div style="margin-bottom: 1.5rem;">
            <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: #475569;">Deskripsi</label>
            <textarea id="swal-description" class="swal2-textarea" style="margin: 0; width: 100%; border-radius: 12px; border: 1.5px solid #E2E8F0;">${product.description || ''}</textarea>
          </div>
        </div>
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Simpan Perubahan',
      confirmButtonColor: 'var(--primary)',
      cancelButtonColor: '#94A3B8',
      preConfirm: async () => {
        const name = document.getElementById('swal-name').value;
        const categoryId = document.getElementById('swal-categoryId').value;
        const price = document.getElementById('swal-price').value;
        const stock = document.getElementById('swal-stock').value;
        const image = document.getElementById('swal-image').value;
        const description = document.getElementById('swal-description').value;

        try {
          await axiosInstance.put(`/products/${product.id}`, { 
            name, 
            categoryId: parseInt(categoryId), 
            price: parseInt(price), 
            stock: parseInt(stock), 
            image,
            description
          });
          return true;
        } catch (error) {
          Swal.showValidationMessage(`Gagal: ${error.response?.data?.error || error.message}`);
          return false;
        }
      }
    }).then((result) => {
      if (result.isConfirmed) {
        showToast('Produk berhasil diperbarui');
        fetchData();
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
          title="Inventory Engine" 
          subtitle="Manage your premium product catalog and stock levels with precision." 
        />

        <div className="admin-content" style={{ padding: '2.5rem 3.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
               <div style={{ padding: '0.75rem 1.25rem', background: 'white', borderRadius: '12px', border: '1px solid var(--border)', fontSize: '0.85rem', fontWeight: '600' }}>
                  Total: <span style={{ color: 'var(--primary)' }}>{products.length} Items</span>
               </div>
               <div style={{ padding: '0.75rem 1.25rem', background: 'white', borderRadius: '12px', border: '1px solid var(--border)', fontSize: '0.85rem', fontWeight: '600' }}>
                  Low Stock: <span style={{ color: '#EF4444' }}>{products.filter(p => p.stock < 10).length} Items</span>
               </div>
            </div>
            <button className="btn-primary" onClick={handleAddProduct} style={{ 
              padding: '0.85rem 2rem', 
              borderRadius: '14px', 
              boxShadow: '0 10px 25px -5px rgba(255, 92, 0, 0.4)',
              background: 'var(--primary-gradient)',
              border: 'none'
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.5rem' }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              Create Product
            </button>
          </div>

          <div className="admin-table-container" style={{ border: '2px solid var(--border)', borderRadius: '24px', boxShadow: 'var(--shadow-lg)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--bg-light)', borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Product Info</th>
                  <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Category</th>
                  <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Price</th>
                  <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Stock</th>
                  <th style={{ padding: '1rem 2rem', textAlign: 'right', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-light)' }}>Syncing inventory...</td></tr>
                ) : filteredProducts.map((p) => (
                  <tr key={p.id} style={{ borderBottom: '1px solid var(--border)', transition: '0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = 'var(--bg-light)'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img 
                          src={p.image || `https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=200&auto=format&fit=crop`} 
                          alt={p.name} 
                          style={{ width: '42px', height: '42px', borderRadius: '10px', objectFit: 'cover', border: '1px solid #E2E8F0', background: '#F8FAFC' }} 
                          onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=Product'; }}
                        />
                        <div>
                          <div style={{ fontWeight: '600', color: 'var(--text-dark)', fontSize: '0.9rem' }}>{p.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>ID: #{p.id}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: '700', padding: '4px 10px', borderRadius: '6px', background: 'white', color: 'var(--text-dark)', border: '1px solid var(--border)', textTransform: 'uppercase' }}>
                        {p.Category?.name || 'Uncategorized'}
                      </span>
                    </td>
                    <td style={{ padding: '1.25rem 2rem', fontWeight: '700', fontSize: '0.9rem' }}>IDR {p.price.toLocaleString('id-ID')}</td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <div style={{ fontWeight: '600', fontSize: '0.9rem', color: p.stock < 5 ? '#EF4444' : 'var(--text-dark)' }}>{p.stock} units</div>
                    </td>
                    <td style={{ padding: '1.25rem 2rem', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                        <button onClick={() => handleEdit(p)} style={{ border: '1px solid var(--border)', background: 'white', padding: '6px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                        <button onClick={() => handleDelete(p.id, p.name)} style={{ border: '1px solid #FEE2E2', background: '#FEF2F2', padding: '6px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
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

export default AdminProducts;
