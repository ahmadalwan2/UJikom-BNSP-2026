import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { showSuccess, showToast } from '../../utils/swal';
import { auth, db } from '../../firebase/config';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user'
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // 1. Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      // Cek apakah emailnya admin@gmail.com
      const userRole = formData.email === 'admin@gmail.com' ? 'admin' : 'user';

      // 2. Save additional info to Firestore
      await setDoc(doc(db, "users", user.uid), {
        name: formData.name,
        email: formData.email,
        role: userRole,
        createdAt: new Date().toISOString()
      });

      showSuccess('Pendaftaran Berhasil!', `Akun ${userRole} Anda telah dibuat.`).then(() => {
        navigate('/login');
      });
    } catch (error) {
      console.error('Registration error:', error);
      let errorMessage = 'Terjadi kesalahan saat mendaftar.';
      if (error.code === 'auth/email-already-in-use') errorMessage = 'Email sudah terdaftar.';
      if (error.code === 'auth/weak-password') errorMessage = 'Password terlalu lemah.';
      showToast(errorMessage, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page" style={{ background: 'var(--bg-light)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 0' }}>
      <div className="auth-card" style={{ maxWidth: '420px', width: '90%', borderRadius: 'var(--radius-lg)', padding: '3rem', background: 'white', border: '2px solid var(--border)', boxShadow: 'var(--shadow-lg)' }}>
        <div className="auth-header" style={{ textAlign: 'center' }}>
          <Link to="/" style={{ display: 'inline-block', marginBottom: '2rem' }}>
            <h1 style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.75rem', letterSpacing: '-1px', margin: 0 }}>LUMIRA<span style={{ color: 'var(--text-dark)' }}>.</span></h1>
          </Link>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '0.5rem' }}>Buat Akun Baru</h2>
          <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Mulai perjalanan belanja eksklusif Anda bersama kami</p>
        </div>

        <form onSubmit={handleSubmit} style={{ marginTop: '2.5rem' }}>
          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label style={{ fontWeight: '700', fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.6rem', display: 'block', letterSpacing: '1px' }}>Nama Lengkap</label>
            <input 
              type="text" 
              name="name"
              className="form-input" 
              placeholder="Nama Lengkap" 
              value={formData.name}
              onChange={handleChange}
              required 
              style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid var(--border)', width: '100%', fontSize: '0.95rem' }}
            />
          </div>
          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label style={{ fontWeight: '700', fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.6rem', display: 'block', letterSpacing: '1px' }}>Email</label>
            <input 
              type="email" 
              name="email"
              className="form-input" 
              placeholder="name@example.com" 
              value={formData.email}
              onChange={handleChange}
              required 
              style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid var(--border)', width: '100%', fontSize: '0.95rem' }}
            />
          </div>
          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label style={{ fontWeight: '700', fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.6rem', display: 'block', letterSpacing: '1px' }}>Kata Sandi</label>
            <input 
              type="password" 
              name="password"
              className="form-input" 
              placeholder="••••••••" 
              value={formData.password}
              onChange={handleChange}
              required 
              style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid var(--border)', width: '100%', fontSize: '0.95rem' }}
            />
          </div>
          <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '0.85rem', borderRadius: '12px' }}>
            {loading ? 'Mendaftarkan...' : 'Daftar Akun'}
          </button>
        </form>

        <div style={{ marginTop: '2.5rem', textAlign: 'center', color: 'var(--text-light)', fontSize: '0.85rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
          Sudah punya akun? <Link to="/login" style={{ fontWeight: '700', color: 'var(--primary)', textDecoration: 'none' }}>Masuk di sini</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
