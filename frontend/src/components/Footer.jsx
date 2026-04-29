import React from 'react';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div>
          <div className="footer-logo">LUMIRA<span>.</span></div>
          <p className="footer-desc">Mendefinisikan ulang cara Anda berbelanja produk premium. Keunggulan di setiap detail.</p>
        </div>
        <div>
          <h4 className="footer-title">Tautan Cepat</h4>
          <ul className="footer-links">
            <li><a href="#home">Beranda</a></li>
            <li><a href="#about">Tentang</a></li>
            <li><a href="#features">Fitur</a></li>
          </ul>
        </div>
        <div>
          <h4 className="footer-title">Dukungan</h4>
          <ul className="footer-links">
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#">Kebijakan Privasi</a></li>
            <li><a href="#">Syarat & Ketentuan</a></li>
          </ul>
        </div>
        <div>
          <h4 className="footer-title">Kontak</h4>
          <ul className="footer-links" style={{color: '#999'}}>
            <li>Email: support@lumira.com</li>
            <li>Telepon: +62 21 555 0123</li>
            <li>Lokasi: Jakarta, Indonesia</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Lumira Commerce. Seluruh hak cipta dilindungi undang-undang.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
