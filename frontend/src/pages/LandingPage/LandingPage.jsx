import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Hero = () => (
  <header id="home" className="hero" style={{ 
    paddingTop: '10rem', 
    paddingBottom: '6rem', 
    position: 'relative', 
    overflow: 'hidden', 
    background: '#FAFAFA' 
  }}>
    {/* Refined Background Aura */}
    <div style={{ 
      position: 'absolute', 
      top: '0', 
      right: '0', 
      width: '100%', 
      height: '100%', 
      background: 'radial-gradient(circle at 80% 20%, rgba(255, 92, 0, 0.04) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(15, 23, 42, 0.02) 0%, transparent 50%)',
      zIndex: 0
    }}></div>

    <div className="container" style={{ position: 'relative', zIndex: 1 }}>
      <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '6rem', alignItems: 'center' }}>
        <div className="hero-content" data-aos="fade-right">
          
          <h1 className="hero-title" style={{ fontSize: '5.2rem', fontWeight: '500', marginBottom: '2.5rem', lineHeight: '1.1', letterSpacing: '-0.04em', color: '#1a1a1a' }}>
            Tingkatkan setiap <br />
            <span style={{ color: 'var(--primary)' }}>interaksi.</span>
          </h1>
          
          <p className="hero-desc" style={{ fontSize: '1.25rem', maxWidth: '500px', lineHeight: '1.8', color: '#525252', fontWeight: '400', marginBottom: '4rem' }}>
            Kurasi esensial untuk gaya hidup modern. Di mana estetika minimalis bertemu dengan fungsionalitas tanpa batas.
          </p>
          
          <div className="hero-btns" style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/login" className="btn-primary" style={{ padding: '0.85rem 2.25rem', fontSize: '0.95rem', borderRadius: '12px', background: '#1a1a1a', border: 'none' }}>Mulai Sekarang</Link>
            <Link to="/#catalog" className="btn-outline" style={{ padding: '0.85rem 2.25rem', fontSize: '0.95rem', borderRadius: '12px', border: '1.5px solid var(--border)', background: 'white', color: 'var(--text-dark)' }}>Lihat Katalog</Link>
          </div>
        </div>

        <div className="hero-visual" data-aos="fade-left" style={{ position: 'relative' }}>
          {/* Main Product Image with Deep Shadow */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <img src="/image-hero-1.jpg" alt="Lumira Hero" style={{ 
              width: '100%', 
              height: 'auto', 
              borderRadius: '32px', 
              boxShadow: '0 50px 100px -20px rgba(0,0,0,0.15), 0 30px 60px -30px rgba(0,0,0,0.2)' 
            }} />
            
            {/* Floating Product Tag Card */}
            <div data-aos="zoom-in" data-aos-delay="600" style={{ 
              position: 'absolute', 
              top: '15%', 
              right: '-10%', 
              background: 'rgba(255, 255, 255, 0.8)', 
              backdropFilter: 'blur(20px)',
              padding: '1.25rem', 
              borderRadius: '20px', 
              boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
              border: '1px solid rgba(255,255,255,0.5)',
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#1a1a1a' }}>Edisi 2026</div>
                <div style={{ fontSize: '0.7rem', color: '#737373', fontWeight: '500' }}>STOK TERBATAS</div>
              </div>
            </div>

            {/* Experience Badge */}
            <div data-aos="fade-up" data-aos-delay="800" style={{ 
              position: 'absolute', 
              bottom: '-5%', 
              right: '10%', 
              background: '#1a1a1a', 
              color: 'white', 
              padding: '1rem 1.5rem', 
              borderRadius: '16px', 
              boxShadow: '0 15px 30px rgba(0,0,0,0.2)',
              zIndex: 3
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: '500', letterSpacing: '1px' }}>KUALITAS PREMIUM</div>
            </div>
          </div>

          {/* Decorative Back Shape */}
          <div style={{ 
            position: 'absolute', 
            top: '10%', 
            left: '10%', 
            right: '-5%', 
            bottom: '-5%', 
            background: 'rgba(255, 92, 0, 0.03)', 
            borderRadius: '40px', 
            zIndex: 1,
            transform: 'rotate(3deg)'
          }}></div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div style={{ 
        position: 'absolute', 
        bottom: '2rem', 
        left: '50%', 
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        opacity: 0.4
      }}>
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, #1a1a1a, transparent)' }}></div>
      </div>

      <div style={{ marginTop: '6rem', textAlign: 'center' }}>
        <span style={{ fontSize: '0.7rem', fontWeight: '600', letterSpacing: '4px', color: '#a3a3a3', display: 'block', marginBottom: '2rem' }}>DIPERCAYA OLEH</span>
        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
          <style>{`
            @keyframes scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
            .logo-track { display: flex; gap: 8rem; animation: scroll 60s linear infinite; opacity: 0.4; }
            .logo-item { font-weight: 700; font-size: 1.1rem; letter-spacing: 5px; color: #1a1a1a; }
          `}</style>
          <div className="logo-track">
            <span className="logo-item">AXEL</span><span className="logo-item">NOIR</span><span className="logo-item">ZEITH</span><span className="logo-item">VOGUE</span><span className="logo-item">LUMIRA</span><span className="logo-item">PRADA</span><span className="logo-item">GUCCI</span><span className="logo-item">HERMES</span>
            <span className="logo-item">AXEL</span><span className="logo-item">NOIR</span><span className="logo-item">ZEITH</span><span className="logo-item">VOGUE</span><span className="logo-item">LUMIRA</span><span className="logo-item">PRADA</span><span className="logo-item">GUCCI</span><span className="logo-item">HERMES</span>
          </div>
        </div>
      </div>
    </div>
  </header>
);

const About = () => (
  <section id="about" className="section" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr)', gap: '6rem', alignItems: 'center' }}>
        <div data-aos="fade-right">
          <span className="section-tag" style={{ letterSpacing: '0.2rem', fontWeight: '500', fontSize: '0.75rem', color: 'var(--primary)', marginBottom: '1.5rem', display: 'block' }}>WARISAN KAMI</span>
          <h2 className="section-title" style={{ fontSize: '3rem', marginBottom: '2.5rem' }}>Kurasi di titik tertinggi.</h2>
          <p style={{ color: 'var(--text-light)', fontSize: '1.15rem', lineHeight: '1.8' }}>
            Kami percaya bahwa setiap barang dalam hidup Anda harus menceritakan kisah keunggulan. 
            Lumira bukan sekadar pasar; ini adalah pernyataan selera.
          </p>
        </div>
        <div data-aos="fade-left" style={{ background: 'var(--bg-light)', padding: '4rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1.5rem' }}>🎯</div>
          <h3 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', fontWeight: '500' }}>Misi Lumira</h3>
          <p style={{ fontSize: '1.1rem', color: '#1E293B', lineHeight: '1.8' }}>
            Membangun ekosistem paling tepercaya di dunia untuk kebutuhan premium—memberdayakan individu melalui produk fidelitas tinggi dan transparansi radikal.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Features = () => (
  <section id="features" className="section" style={{ background: '#FFFFFF' }}>
    <div className="container">
      <div className="section-head" data-aos="fade-up" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{ color: 'var(--primary)', fontWeight: '600', letterSpacing: '2px', fontSize: '0.7rem', marginBottom: '1rem' }}>KEUNGGULAN</div>
        <h2 className="section-title" style={{ fontSize: '2.5rem', fontWeight: '500', color: '#1a1a1a' }}>Standar Lumira</h2>
      </div>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '3rem' 
      }}>
        {[
          { icon: '✨', title: 'Kualitas Terjamin', desc: 'Setiap produk dipilih dengan teliti untuk memastikan standar kualitas yang tak tertandingi.' },
          { icon: '🌍', title: 'Jangkauan Luas', desc: 'Layanan pengiriman ke seluruh wilayah dengan sistem yang cepat dan terpercaya.' },
          { icon: '🔒', title: 'Transaksi Aman', desc: 'Sistem pembayaran terenkripsi yang menjamin keamanan data dan dana Anda.' },
          { icon: '🌿', title: 'Produksi Etis', desc: 'Kami mendukung produk yang bertanggung jawab dan berkelanjutan untuk masa depan.' },
          { icon: '⚡', title: 'Layanan Responsif', desc: 'Tim dukungan pelanggan kami siap membantu Anda mendapatkan pengalaman belanja terbaik.' },
          { icon: '📦', title: 'Pantau Pesanan', desc: 'Lacak posisi paket Anda secara akurat mulai dari gudang hingga sampai ke rumah Anda.' }
        ].map((feat, index) => (
          <div key={index} data-aos="fade-up" data-aos-delay={index * 100} style={{ 
            padding: '2.5rem', 
            borderRadius: '20px', 
            border: '1px solid #f1f1f1', 
            transition: 'all 0.3s ease',
            cursor: 'default'
          }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{feat.icon}</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1rem', color: '#1a1a1a' }}>{feat.title}</h3>
            <p style={{ fontSize: '0.95rem', color: '#737373', lineHeight: '1.7' }}>{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const HowItWorks = () => (
  <section id="how-it-works" className="section" style={{background: 'var(--bg-light)'}}>
    <div className="container">
      <div className="section-head" data-aos="fade-up">
        <span className="section-tag">Proses</span>
        <h2 className="section-title">Cara Kerja Lumira</h2>
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', gap: '3rem', flexWrap: 'wrap', position: 'relative'}}>
        {/* Connection Line */}
        <div style={{
          position: 'absolute', 
          top: '60px', 
          left: '10%', 
          right: '10%', 
          height: '2px', 
          background: 'linear-gradient(90deg, transparent, var(--border), transparent)', 
          zIndex: 0,
          display: window.innerWidth > 768 ? 'block' : 'none'
        }}></div>
        {[
          {step: '01', title: 'Cari', desc: 'Jelajahi koleksi terkurasi kami di berbagai kategori.'},
          {step: '02', title: 'Pilih', desc: 'Pilih favorit Anda dan sesuaikan dengan keinginan Anda.'},
          {step: '03', title: 'Bayar', desc: 'Selesaikan pembelian Anda dengan aman melalui berbagai opsi pembayaran.'},
          {step: '04', title: 'Terima', desc: 'Buka paket item premium Anda yang dikirim langsung kepada Anda.'}
        ].map((item, index) => (
          <div key={index} style={{flex: '1', minWidth: '240px', textAlign: 'center', position: 'relative', zIndex: 1}}>
            <div style={{
              width: '80px',
              height: '80px',
              background: 'var(--white)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 2rem',
              boxShadow: 'var(--shadow-md)',
              fontSize: '1.25rem',
              fontWeight: '500',
              color: 'var(--primary)',
              border: '1px solid var(--border)'
            }}>
              {item.step}
            </div>
            <h3 style={{marginBottom: '1rem', fontSize: '1.5rem'}}>{item.title}</h3>
            <p style={{color: 'var(--text-light)', lineHeight: '1.7'}}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const [activeIndex, setActiveIndex] = React.useState(null);

  const faqs = [
    {q: "Produk apa saja yang ditawarkan?", a: "Kami menawarkan pilihan produk gaya hidup, teknologi, dan fashion dari merek-merek premium."},
    {q: "Berapa lama waktu pengiriman?", a: "Pengiriman standar memakan waktu 3-5 hari kerja, sementara pengiriman ekspres tiba dalam 24-48 jam."},
    {q: "Apakah ada kebijakan pengembalian?", a: "Ya, kami menawarkan jaminan uang kembali 30 hari untuk semua barang yang belum digunakan dan masih dalam kemasan asli."},
    {q: "Apakah Lumira tersedia secara global?", a: "Saat ini kami melayani pengiriman ke lebih dari 50 negara dan terus berkembang pesat."}
  ];

  return (
    <section id="faq" className="section" style={{ paddingBottom: '10rem' }}>
      <div className="container">
        <div className="section-head" data-aos="fade-up" style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span className="section-tag" style={{ letterSpacing: '0.2rem', fontWeight: '500', fontSize: '0.75rem', color: 'var(--primary)' }}>PELAYANAN</span>
          <h2 className="section-title">Pertanyaan yang Sering Diajukan</h2>
        </div>
        <div className="faq-grid" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {faqs.map((item, index) => (
            <div key={index} className="faq-item" style={{ borderBottom: '1px solid #F1F5F9', padding: '2rem 0' }}>
              <div 
                className="faq-question" 
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                style={{ fontSize: '1.15rem', fontWeight: '500', color: '#1E293B', cursor: 'pointer' }}
              >
                {item.q}
                <span style={{
                  color: 'var(--primary)', 
                  transform: activeIndex === index ? 'rotate(45deg)' : 'rotate(0deg)',
                  transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                }}>+</span>
              </div>
              <div style={{
                maxHeight: activeIndex === index ? '300px' : '0',
                overflow: 'hidden',
                transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                opacity: activeIndex === index ? '1' : '0'
              }}>
                <p className="faq-answer" style={{ paddingTop: '1.5rem', color: '#64748B', lineHeight: '1.8', fontWeight: '400' }}>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LandingPage = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Features />
      <HowItWorks />
      <FAQ />
      <Footer />
    </>
  );
};

export default LandingPage;
