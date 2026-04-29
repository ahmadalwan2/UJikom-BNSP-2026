import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">LUMIRA<span>.</span></div>
          <p className="footer-desc">
            Kurasi koleksi gaya hidup premium esensial untuk individu modern yang mengutamakan kualitas dan estetika.
          </p>
          <div className="footer-socials">
            <a href="#" className="social-icon">IG</a>
            <a href="#" className="social-icon">TW</a>
            <a href="#" className="social-icon">FB</a>
            <a href="#" className="social-icon">LI</a>
          </div>
        </div>
        
        <div className="footer-nav-group">
          <h4 className="footer-title">Navigation</h4>
          <ul className="footer-links">
            <li><Link to="/">Beranda</Link></li>
            <li><Link to="/products">Koleksi Produk</Link></li>
            <li><Link to="/orders">Riwayat Pesanan</Link></li>
            <li><Link to="/profile">Akun Saya</Link></li>
          </ul>
        </div>
        
        <div className="footer-nav-group">
          <h4 className="footer-title">Assistance</h4>
          <ul className="footer-links">
            <li><a href="#">Panduan Ukuran</a></li>
            <li><a href="#">Kebijakan Pengiriman</a></li>
            <li><a href="#">FAQ & Bantuan</a></li>
            <li><a href="#">Hubungi Kami</a></li>
          </ul>
        </div>
        
        <div className="footer-nav-group">
          <h4 className="footer-title">Legal</h4>
          <ul className="footer-links">
            <li><a href="#">Kebijakan Privasi</a></li>
            <li><a href="#">Syarat & Ketentuan</a></li>
            <li><a href="#">Keamanan Data</a></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-copy">&copy; 2026 LUMIRA PREMIER. Crafted with Excellence.</div>
        <div className="footer-extra">
          <span>IDR</span>
          <span>INDONESIA</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
