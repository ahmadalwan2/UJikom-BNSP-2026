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
    <div className="profile-page" style={{ background: 'var(--bg-light)', minHeight: '100vh' }}>
      <UserNavbar />
      
      <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem' }}>
        {/* Header Section */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: '2rem' }}>
            <div style={{ 
              width: '160px', 
              height: '160px', 
              borderRadius: '50%', 
              background: 'white', 
              padding: '8px', 
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--border)'
            }}>
              <img src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format'} alt="Avatar" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
            </div>
            <button style={{ position: 'absolute', bottom: '5px', right: '5px', width: '44px', height: '44px', borderRadius: '50%', background: 'var(--primary)', border: 'none', color: 'white', cursor: 'pointer', boxShadow: 'var(--shadow-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
            </button>
          </div>
          <h1 style={{ fontSize: '3rem', fontWeight: '500', color: 'var(--text-dark)', marginBottom: '0.5rem', letterSpacing: '-0.04em' }}>Welcome back, {user.name.split(' ')[0]}.</h1>
          <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>Manage your premium lifestyle and exclusive orders.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem' }}>
          {/* User Sidebar Info */}
          <div>
            <div style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '2.5rem', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ color: 'var(--primary)' }}>●</span> Personal Details
              </h3>
              
              <div style={{ marginBottom: '2.5rem' }}>
                <label style={{ display: 'block', color: 'var(--text-light)', fontSize: '0.75rem', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '0.75rem' }}>Full Name</label>
                <p style={{ fontSize: '1.15rem', color: 'var(--text-dark)', margin: 0, fontWeight: '500' }}>{user.name}</p>
              </div>

              <div style={{ marginBottom: '2.5rem' }}>
                <label style={{ display: 'block', color: 'var(--text-light)', fontSize: '0.75rem', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '0.75rem' }}>Email Address</label>
                <p style={{ fontSize: '1.15rem', color: 'var(--text-dark)', margin: 0, fontWeight: '500' }}>{user.email}</p>
              </div>

              <div style={{ marginBottom: '0rem' }}>
                <label style={{ display: 'block', color: 'var(--text-light)', fontSize: '0.75rem', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '0.75rem' }}>Member Since</label>
                <p style={{ fontSize: '1.15rem', color: 'var(--text-dark)', margin: 0, fontWeight: '500' }}>{user.joinDate || 'Januari 2024'}</p>
              </div>
            </div>
          </div>

          {/* Main Dashboard Content */}
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
              <div key="orders" onClick={() => navigate('/orders')} style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', cursor: 'pointer', transition: 'var(--transition)' }}>
                <div style={{ width: '48px', height: '48px', background: 'var(--primary-soft)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', color: 'var(--primary)' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', fontWeight: '500' }}>Your Orders</h3>
                <p style={{ color: 'var(--text-light)', lineHeight: '1.6' }}>View history, track status, and manage returns.</p>
              </div>

              <div key="cart" onClick={() => navigate('/cart')} style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', cursor: 'pointer', transition: 'var(--transition)' }}>
                <div style={{ width: '48px', height: '48px', background: 'var(--primary-soft)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', color: 'var(--primary)' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path></svg>
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', fontWeight: '500' }}>Shopping Bag</h3>
                <p style={{ color: 'var(--text-light)', lineHeight: '1.6' }}>Revise items and proceed to exclusive checkout.</p>
              </div>

              <div key="wishlist" style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', cursor: 'pointer', transition: 'var(--transition)', gridColumn: 'span 2' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', fontWeight: '500' }}>Wishlist Collections</h3>
                    <p style={{ color: 'var(--text-light)', margin: 0 }}>Save and curate the pieces you love for later.</p>
                  </div>
                  <button className="btn-outline" style={{ borderRadius: '100px', padding: '0.75rem 1.5rem' }}>Explore Wishlist</button>
                </div>
              </div>
            </div>
            
            <div style={{ marginTop: '3rem', textAlign: 'center' }}>
              <button 
                onClick={handleLogout}
                style={{ background: 'transparent', border: 'none', color: '#EF4444', fontWeight: '500', fontSize: '1rem', cursor: 'pointer', opacity: 0.7 }}
                onMouseOver={(e) => e.target.style.opacity = 1}
                onMouseOut={(e) => e.target.style.opacity = 0.7}
              >
                Sign out of Lumira
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};


export default Profile;
