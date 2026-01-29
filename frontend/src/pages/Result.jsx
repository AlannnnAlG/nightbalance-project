import { useNavigate } from "react-router-dom";
import { getSleepRecommendation } from "../utils/sleepRecommendation";
import { calculateSleepScore } from "../utils/sleepScore";

function ConditionDisplay({ text }) {
  const isHealthy = text.toLowerCase().includes('normal') || text.toLowerCase().includes('good');
  return (
    <span style={{ 
      color: isHealthy ? '#22d3ee' : '#f87171',
      fontWeight: '800',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    }}>
      {text}
    </span>
  );
}

function Result({ resultData, formData }) {
  const navigate = useNavigate();

  if (!resultData || !formData) {
    return (
      <div style={{ 
        height: '100vh', width: '100%', display: 'flex', flexDirection: 'column', 
        justifyContent: 'center', alignItems: 'center', backgroundColor: '#020617', color: 'white' 
      }}>
        <p style={{ marginBottom: '20px', color: '#94a3b8' }}>Data analisis belum tersedia</p>
        <button 
          onClick={() => navigate("/")}
          style={{ padding: '12px 24px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer' }}
        >
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  const condition = resultData.sleep_condition;
  const recommendations = getSleepRecommendation(formData, condition);
  const sleepScore = calculateSleepScore(formData);

  let scoreColor = "#22d3ee"; // Cyan untuk Baik
  let scoreLabel = "Kualitas Baik";
  if (sleepScore < 60) {
    scoreColor = "#f87171"; // Merah untuk Buruk
    scoreLabel = "Perlu Perhatian";
  } else if (sleepScore < 80) {
    scoreColor = "#fbbf24"; // Kuning untuk Cukup
    scoreLabel = "Kualitas Cukup";
  }

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      backgroundColor: '#020617',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '60px 24px',
      fontFamily: 'Inter, sans-serif',
      position: 'relative',
      overflowX: 'hidden'
    },
    card: {
      width: '100%',
      maxWidth: '700px',
      backgroundColor: 'rgba(255, 255, 255, 0.02)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      borderRadius: '32px',
      padding: '40px',
      zIndex: 1,
      textAlign: 'center'
    },
    scoreCircle: {
      width: '150px',
      height: '150px',
      borderRadius: '50%',
      border: `8px solid ${scoreColor}`,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      margin: '0 auto 24px',
      boxShadow: `0 0 30px ${scoreColor}44`,
    },
    recList: {
      textAlign: 'left',
      marginTop: '30px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    },
    recItem: {
      padding: '16px',
      backgroundColor: 'rgba(255,255,255,0.03)',
      borderRadius: '16px',
      borderLeft: `4px solid ${scoreColor}`,
      fontSize: '15px',
      lineHeight: '1.5',
      color: '#cbd5e1'
    }
  };

  return (
    <div style={styles.container}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body, html, #root { width: 100%; margin: 0; padding: 0; background: #020617; }
      `}</style>

      {/* Decorative Background */}
      <div style={{ position: 'fixed', top: '-10%', left: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none' }}></div>

      <div style={styles.card}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '32px' }}>Hasil Analisis AI</h2>

        <div style={styles.scoreCircle}>
          <span style={{ fontSize: '42px', fontWeight: '800', color: scoreColor }}>{sleepScore}</span>
          <span style={{ fontSize: '12px', color: '#94a3b8' }}>/ 100</span>
        </div>
        
        <p style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>{scoreLabel}</p>
        <p style={{ color: '#94a3b8', fontSize: '15px' }}>
          Kondisi AI: <ConditionDisplay text={condition} />
        </p>

        <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', margin: '40px 0' }}></div>

        <div style={{ textAlign: 'left' }}>
          <h3 style={{ fontSize: '18px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>💡</span> Rekomendasi Untukmu
          </h3>
          <div style={styles.recList}>
            {recommendations.map((rec, index) => (
              <div key={index} style={styles.recItem}>
                {rec}
              </div>
            ))}
          </div>
        </div>

        <button 
          onClick={() => navigate("/")}
          style={{
            marginTop: '40px',
            width: '100%',
            padding: '16px',
            background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
            border: 'none',
            borderRadius: '14px',
            color: 'white',
            fontWeight: '700',
            cursor: 'pointer',
            boxShadow: '0 10px 20px -5px rgba(99, 102, 241, 0.4)'
          }}
        >
          Selesai & Kembali
        </button>
      </div>
      
      <p style={{ marginTop: '30px', color: '#475569', fontSize: '13px' }}>
        Analisis ini dihasilkan secara otomatis oleh NightBalance AI
      </p>
    </div>
  );
}

export default Result;