import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import AOS from 'aos';
import { showConfirm, showToast } from '../../utils/swal';
import { auth } from '../../firebase/config';
import { signOut } from 'firebase/auth';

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
    showConfirm('Keluar Akun?', 'Apakah Anda yakin ingin keluar dari pengalaman premium Lumira?').then(async (result) => {
      if (result.isConfirmed) {
        try {
          await signOut(auth);
          localStorage.removeItem('user');
          localStorage.removeItem('token');
          navigate('/');
          showToast('Sampai jumpa kembali!');
        } catch (error) {
          console.error('Logout error:', error);
          showToast('Gagal keluar akun', 'error');
        }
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
      
      <div className="container" style={{ paddingTop: '10rem', paddingBottom: '8rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '5rem', alignItems: 'start' }}>
            {/* Minimalist Profile Info */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '180px', 
                height: '180px', 
                borderRadius: '40px', 
                background: 'white', 
                padding: '10px', 
                boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
                border: '1px solid var(--border)',
                margin: '0 auto 2.5rem',
                transform: 'rotate(-2deg)'
              }}>
                <img 
                  src={userData.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format'} 
                  alt="Avatar" 
                  style={{ width: '100%', height: '100%', borderRadius: '32px', objectFit: 'cover' }} 
                />
              </div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: '500', marginBottom: '0.5rem' }}>{user.name}</h2>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '2.5rem' }}>Member since {user.joinDate}</p>
              
              <button 
                onClick={handleLogout}
                style={{ 
                  background: '#FFF1F2', 
                  border: 'none', 
                  color: '#E11D48', 
                  padding: '0.75rem 1.5rem', 
                  borderRadius: '12px', 
                  fontWeight: '600', 
                  fontSize: '0.85rem', 
                  cursor: 'pointer',
                  width: '100%'
                }}
              >
                Sign Out
              </button>
            </div>

            {/* Dashboard Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
               <div onClick={() => navigate('/orders')} style={{ 
                 background: 'white', 
                 padding: '2.5rem', 
                 borderRadius: '32px', 
                 border: '1px solid var(--border)', 
                 cursor: 'pointer', 
                 transition: 'all 0.3s ease',
                 display: 'flex',
                 justifyContent: 'space-between',
                 alignItems: 'center'
               }} onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--primary)'} onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border)'}>
                 <div>
                   <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: '600' }}>Order History</h3>
                   <p style={{ color: 'var(--text-light)', margin: 0 }}>Review your previous premium acquisitions.</p>
                 </div>
                 <div style={{ color: 'var(--primary)' }}>
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                 </div>
               </div>

               <div onClick={() => navigate('/cart')} style={{ 
                 background: 'white', 
                 padding: '2.5rem', 
                 borderRadius: '32px', 
                 border: '1px solid var(--border)', 
                 cursor: 'pointer', 
                 transition: 'all 0.3s ease',
                 display: 'flex',
                 justifyContent: 'space-between',
                 alignItems: 'center'
               }} onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--primary)'} onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border)'}>
                 <div>
                   <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: '600' }}>Shopping Bag</h3>
                   <p style={{ color: 'var(--text-light)', margin: 0 }}>View items awaiting your final protocol.</p>
                 </div>
                 <div style={{ color: 'var(--primary)' }}>
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                 </div>
               </div>

               <div style={{ 
                 background: 'var(--text-dark)', 
                 color: 'white',
                 padding: '2.5rem', 
                 borderRadius: '32px', 
                 display: 'flex',
                 justifyContent: 'space-between',
                 alignItems: 'center'
               }}>
                 <div>
                   <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: '600', color: 'white' }}>Security Protocol</h3>
                   <p style={{ color: 'rgba(255,255,255,0.5)', margin: 0 }}>Manage your administrative credentials.</p>
                 </div>
                 <button className="btn-primary" style={{ background: 'white', color: 'var(--text-dark)', border: 'none', padding: '0.6rem 1.25rem', borderRadius: '100px', fontSize: '0.75rem', fontWeight: '700' }}>UPDATE</button>
               </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};


export default Profile;
