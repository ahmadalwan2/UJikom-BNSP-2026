import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import AOS from 'aos';
import { showConfirm, showToast } from '../../utils/swal';

const Profile = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = React.useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUserData(JSON.parse(storedUser));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    showConfirm('Keluar Akun?', 'Apakah Anda yakin ingin keluar dari pengalaman premium Lumira?').then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        navigate('/');
        showToast('Sampai jumpa kembali!');
      }
    });
  };

  if (!userData) return null;

  const user = {
    name: userData.name || "User Lumira",
    email: userData.email || "",
    joinDate: new Date(userData.createdAt).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
  };

  return (
    <div className="profile-page">
      <UserNavbar />
      
      <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem' }}>
        {/* Profile Header */}
        <header className="profile-header-section" data-aos="fade-up">
          <div className="profile-avatar-container">
            <div className="avatar-frame glass">
              <img src={'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format'} alt="Avatar" />
            </div>
            <button className="edit-avatar-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
            </button>
          </div>
          <h1 className="profile-welcome">Welcome back, <span className="text-gradient">{user.name.split(' ')[0]}</span>.</h1>
          <p className="profile-subtitle">Kelola gaya hidup premium dan pesanan eksklusif Anda.</p>
        </header>

        <div className="profile-layout-grid">
          {/* Personal Info Sidebar */}
          <aside className="profile-sidebar" data-aos="fade-right">
            <div className="info-card glass">
              <h3 className="info-card-title">
                <span className="dot"></span> Detail Personal
              </h3>
              
              <div className="info-group">
                <label>Nama Lengkap</label>
                <p>{user.name}</p>
              </div>

              <div className="info-group">
                <label>Alamat Email</label>
                <p>{user.email}</p>
              </div>

              <div className="info-group no-border">
                <label>Anggota Sejak</label>
                <p>{user.joinDate || 'Januari 2024'}</p>
              </div>
            </div>
          </aside>

          {/* Action Cards Dashboard */}
          <main className="profile-main" data-aos="fade-up">
            <div className="action-cards-grid">
              <div className="action-card glass" onClick={() => navigate('/orders')}>
                <div className="action-icon orders">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                </div>
                <h3>Pesanan Saya</h3>
                <p>Lihat riwayat, lacak status, dan kelola pengembalian.</p>
                <div className="action-arrow">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </div>
              </div>

              <div className="action-card glass" onClick={() => navigate('/cart')}>
                <div className="action-icon cart">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path></svg>
                </div>
                <h3>Tas Belanja</h3>
                <p>Tinjau item pilihan Anda dan lanjutkan ke checkout eksklusif.</p>
                <div className="action-arrow">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </div>
              </div>

              <div className="action-card glass wide">
                <div className="action-content">
                  <div className="action-text">
                    <h3>Wishlist Collection</h3>
                    <p>Simpan dan kurasi potongan favorit Anda untuk masa depan.</p>
                  </div>
                  <button className="btn-outline round">Eksplorasi Wishlist</button>
                </div>
              </div>
            </div>
            
            <div className="logout-section">
              <button onClick={handleLogout} className="logout-btn-premium">
                Sign out of Lumira Experience
              </button>
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;
