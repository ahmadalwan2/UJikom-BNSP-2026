import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { showToast, showSuccess } from '../../utils/swal';
import { auth, db } from '../../firebase/config';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

const Login = () => {
  const navigate = useNavigate();
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    const { email, password } = loginForm;

    try {
      // 1. Sign in with Firebase Auth
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const userAuth = userCredential.user;

      // 2. Fetch user data from Firestore to get role
      const docRef = doc(db, "users", userAuth.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const userData = docSnap.data();
        const userSession = {
          uid: userAuth.uid,
          email: userAuth.email,
          ...userData
        };

        // Simpan data ke localStorage untuk kompabilitas sisa aplikasi
        localStorage.setItem('user', JSON.stringify(userSession));
        
        showSuccess('Login Berhasil', `Selamat datang kembali, ${userData.name}!`);
        
        // Redirect berdasarkan role
        if (userData.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/home');
        }
      } else {
        // Fallback jika data di firestore tidak ada (misal user lama)
        showToast('Data user tidak ditemukan di database.', 'error');
      }
    } catch (error) {
      console.error('Login error:', error);
      let errorMessage = 'Email atau password salah';
      if (error.code === 'auth/user-not-found') errorMessage = 'Email tidak terdaftar.';
      if (error.code === 'auth/wrong-password') errorMessage = 'Password salah.';
      showToast(errorMessage, 'error');
    }
  };



  return (
    <div className="auth-page" style={{ background: 'var(--bg-light)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="auth-card" style={{ maxWidth: '420px', borderRadius: 'var(--radius-lg)', padding: '3rem', background: 'white', border: '2px solid var(--border)', boxShadow: 'var(--shadow-lg)' }}>
        <div className="auth-header" style={{ textAlign: 'center' }}>
          <Link to="/" style={{ display: 'inline-block', marginBottom: '2rem' }}>
            <h1 style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.75rem', letterSpacing: '-1px', margin: 0 }}>LUMIRA<span style={{ color: 'var(--text-dark)' }}>.</span></h1>
          </Link>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '0.5rem' }}>Selamat Datang</h2>
          <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Akses akun eksklusif Lumira Anda</p>
        </div>

        <form onSubmit={handleLogin} style={{ marginTop: '2.5rem' }}>
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label style={{ fontWeight: '700', fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.6rem', display: 'block', letterSpacing: '1px' }}>Email Address</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="name@company.com" 
              value={loginForm.email}
              onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
              required 
              style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid var(--border)', width: '100%', fontSize: '0.95rem' }}
            />
          </div>
          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label style={{ fontWeight: '700', fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.6rem', display: 'block', letterSpacing: '1px' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <input 
                type={showPassword ? "text" : "password"} 
                className="form-input" 
                placeholder="••••••••" 
                value={loginForm.password}
                onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                required 
                style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid var(--border)', width: '100%', fontSize: '0.95rem' }}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-light)', padding: '4px' }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.85rem', borderRadius: '12px' }}>Masuk Sekarang</button>
        </form>

        <div style={{ marginTop: '2.5rem', textAlign: 'center', color: 'var(--text-light)', fontSize: '0.85rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
          Belum punya akun? <Link to="/register" style={{ fontWeight: '700', color: 'var(--primary)', textDecoration: 'none' }}>Daftar Akun</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
