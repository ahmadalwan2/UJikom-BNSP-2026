import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { showToast, showSuccess } from '../../utils/swal';
import axiosInstance from '../../utils/axiosInstance';

const Login = () => {
  const navigate = useNavigate();
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    const { email, password } = loginForm;

    try {
      const response = await axiosInstance.post('/users/login', { email, password });
      const { user } = response.data;

      // Simpan data ke localStorage
      localStorage.setItem('user', JSON.stringify(user));
      
      showSuccess('Login Berhasil', `Selamat datang kembali, ${user.name}!`);
      
      // Redirect berdasarkan role
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/home');
      }
    } catch (error) {
      console.error('Login error:', error);
      if (!error.response) {
        showToast('Server tidak merespons. Pastikan backend sudah berjalan.', 'error');
      } else {
        showToast(error.response.data.error || 'Email atau password salah', 'error');
      }
    }
  };

  const quickFillAdmin = () => {
    setLoginForm({ email: 'admin@gmail.com', password: 'admin' });
    showToast('Kredensial Admin diisi otomatis', 'info');
  };

  const quickFillUser = () => {
    setLoginForm({ email: 'user@gmail.com', password: 'user' });
    showToast('Kredensial User diisi otomatis', 'info');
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

        <div style={{ marginTop: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
           <button 
             onClick={quickFillAdmin} 
             style={{ background: 'var(--bg-light)', border: '1px solid var(--border)', padding: '8px 16px', borderRadius: '8px', color: 'var(--text-light)', fontSize: '0.75rem', cursor: 'pointer', fontWeight: '600' }}
           >
             Akses Akun Demo Admin
           </button>
           <button 
             onClick={quickFillUser} 
             style={{ background: 'white', border: '1px solid var(--border)', padding: '8px 16px', borderRadius: '8px', color: 'var(--text-light)', fontSize: '0.75rem', cursor: 'pointer', fontWeight: '600' }}
           >
             Akses Akun Demo User
           </button>
        </div>

        <div style={{ marginTop: '2.5rem', textAlign: 'center', color: 'var(--text-light)', fontSize: '0.85rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
          Belum punya akun? <Link to="/register" style={{ fontWeight: '700', color: 'var(--primary)', textDecoration: 'none' }}>Daftar Akun</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
