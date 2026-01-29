import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      backgroundColor: '#020617',
      color: 'white',
      position: 'relative',
      margin: 0,
      padding: 0,
      fontFamily: 'Inter, sans-serif',
      overflowX: 'hidden',
    },
    backgroundBlob: {
      position: 'fixed',
      width: 'clamp(300px, 50vw, 600px)',
      height: 'clamp(300px, 50vw, 600px)',
      filter: 'blur(100px)',
      pointerEvents: 'none',
      zIndex: 0,
    },
    navbar: {
      position: 'sticky',
      top: 0,
      width: '100%',
      zIndex: 100,
      backdropFilter: 'blur(16px)',
      backgroundColor: 'rgba(2, 6, 23, 0.8)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    },
    navContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '16px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    hero: {
      width: '100%',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: 'clamp(60px, 15vh, 100px) 24px 80px',
      textAlign: 'center',
      position: 'relative',
      zIndex: 1,
    }
  };

  return (
    <div style={styles.container}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; outline: none; }
        
        /* Menghilangkan border kuning saat fokus/diklik */
        button:focus, div:focus, span:focus { outline: none !important; }

        html, body, #root { 
          width: 100%; 
          margin: 0; 
          padding: 0; 
          overflow-x: hidden;
          background-color: #020617;
        }
        
        /* Mobile Menu Panel */
        .mobile-menu {
          display: none;
          flex-direction: column;
          background: #020617;
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          padding: 24px;
          gap: 5px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(20px);
          z-index: 1000;
        }

        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
          .mobile-menu-btn { display: block !important; }
          .mobile-menu.open { display: flex; }
          
          /* Stats tetap menyamping di mobile */
          .stats-grid { 
            grid-template-columns: repeat(3, 1fr) !important; 
            gap: 10px !important;
            margin-top: 40px !important;
          }

          .stats-grid h3 {
            font-size: 20px !important;
          }

          .stats-grid p {
            font-size: 9px !important;
          }

          .hero-buttons {
            flex-direction: column;
            width: 100%;
            padding: 0 20px;
          }
          
          .hero-buttons button {
            width: 100%;
          }
        }

        @keyframes pulse-soft {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
      `}</style>

      {/* Blobs Background */}
      <div style={{ ...styles.backgroundBlob, top: '-10%', right: '-5%', background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)', transform: `translateY(${scrollY * 0.2}px)` }}></div>
      <div style={{ ...styles.backgroundBlob, bottom: '10%', left: '-5%', background: 'radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, transparent 70%)', transform: `translateY(${-scrollY * 0.1}px)` }}></div>

      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navContent}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => navigate('/')}>
            <div style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)', borderRadius: '8px' }}></div>
            <span style={{ fontSize: '20px', fontWeight: '700' }}>NightBalance</span>
          </div>
          
          {/* Desktop Nav Links */}
          <div className="desktop-only" style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
            <button style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }} onClick={() => scrollToSection('features')}>Features</button>
            <button style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }} onClick={() => navigate('/how-it-works')}>Cara Kerja</button>
            <button style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }} onClick={() => navigate('/history')}>Riwayat</button>
          </div>

          {/* Hamburger Menu Icon */}
          <button 
            className="mobile-menu-btn" 
            style={{ display: 'none', background: 'none', border: 'none', color: 'white', fontSize: '28px', cursor: 'pointer', padding: '4px' }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Dropdown Menu (Fixed) */}
        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <button 
            style={{ background: 'none', border: 'none', color: 'white', padding: '15px 5px', textAlign: 'left', fontSize: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }} 
            onClick={() => scrollToSection('features')}
          >
            Features
          </button>
          <button 
            style={{ background: 'none', border: 'none', color: 'white', padding: '15px 5px', textAlign: 'left', fontSize: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }} 
            onClick={() => { navigate('/how-it-works'); setMobileMenuOpen(false); }}
          >
            Cara Kerja
          </button>
          <button 
            style={{ marginTop: '10px', background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)', color: 'white', border: 'none', padding: '16px', borderRadius: '12px', fontWeight: '600', fontSize: '16px' }} 
            onClick={() => { navigate('/history'); setMobileMenuOpen(false); }}
          >
            Lihat Riwayat
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', marginBottom: '24px' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#6366f1', animation: 'pulse-soft 2s infinite' }}></div>
          <span style={{ fontSize: '11px', fontWeight: '700', color: '#818cf8', letterSpacing: '1.5px' }}>AI SLEEP TRACKER</span>
        </div>

        <h1 style={{ fontSize: 'clamp(32px, 8vw, 64px)', fontWeight: '800', marginBottom: '24px', lineHeight: 1.1, padding: '0 10px' }}>
          Tidur Lebih Nyenyak, <br />
          <span style={{ background: 'linear-gradient(135deg, #818cf8 0%, #22d3ee 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Hidup Lebih Berenergi</span>
        </h1>

        <p style={{ fontSize: 'clamp(15px, 4vw, 18px)', color: '#94a3b8', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.6, padding: '0 15px' }}>
          Analisis kualitas tidurmu dengan teknologi AI. Dapatkan rekomendasi personal untuk bangun pagi yang lebih segar.
        </p>

        <div className="hero-buttons" style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button 
            style={{ padding: '18px 32px', background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)', border: 'none', borderRadius: '14px', color: 'white', fontWeight: '700', cursor: 'pointer', boxShadow: '0 10px 20px rgba(99, 102, 241, 0.3)' }}
            onClick={() => navigate('/input')}
          >
            Mulai Analisis Sekarang
          </button>
          <button
  onClick={() =>
    window.open(
      "https://www.halodoc.com/artikel/kenali-pola-tidur-yang-baik-untuk-kesehatan?srsltid=AfmBOorekAXGc26LnZBOwRIgQU21qs1OkasCvpzdLzLGGKVvcZKh_upZ",
      "_blank"
    )
  }
  style={{
    padding: '18px 32px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '14px',
    color: 'white',
    fontWeight: '700',
    cursor: 'pointer'
  }}
>
  Artikel Terkait
</button>

        </div>

        {/* Stats Grid */}
        <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', maxWidth: '600px', margin: '60px auto 0', paddingTop: '40px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div><h3 style={{ color: '#22d3ee', fontSize: '28px', fontWeight: '800' }}>98%</h3><p style={{ fontSize: '11px', color: '#64748b', fontWeight: '600' }}>AKURASI</p></div>
          <div><h3 style={{ color: '#6366f1', fontSize: '28px', fontWeight: '800' }}>50K+</h3><p style={{ fontSize: '11px', color: '#64748b', fontWeight: '600' }}>PENGGUNA</p></div>
          <div><h3 style={{ color: '#818cf8', fontSize: '28px', fontWeight: '800' }}>&lt;1s</h3><p style={{ fontSize: '11px', color: '#64748b', fontWeight: '600' }}>ANALISIS</p></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '80px 24px' }}>
        <h2 style={{ textAlign: 'center', fontSize: 'clamp(24px, 5vw, 32px)', marginBottom: '48px', fontWeight: '800' }}>Kenapa NightBalance?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {[
            { i: '🧠', t: 'AI Analysis', d: 'Model cerdas untuk skor tidur akurat berdasarkan data medis terbaru.' },
            { i: '🎯', t: 'Personalized', d: 'Saran yang disesuaikan dengan pola hidup, stres, dan kebiasaan harianmu.' },
            { i: '⚡', t: 'Fast Result', d: 'Hasil instan dalam hitungan detik untuk aksi perbaikan tidur segera.' }
          ].map((item, idx) => (
            <div key={idx} style={{ padding: '32px', borderRadius: '24px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', transition: 'transform 0.3s' }}>
              <div style={{ fontSize: '40px', marginBottom: '20px' }}>{item.i}</div>
              <h3 style={{ fontSize: '20px', marginBottom: '12px', fontWeight: '700' }}>{item.t}</h3>
              <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: 1.6 }}>{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ padding: '40px 24px', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
        <p style={{ color: '#64748b', fontSize: '14px' }}>© 2026 NightBalance AI. Dibuat dengan ❤️ untuk tidurmu.</p>
      </footer>
    </div>
  );
};

export default Landing;