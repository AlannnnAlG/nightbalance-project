import React from "react";
import { useNavigate } from "react-router-dom";

const HowItWorks = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: "100vh", background: "#020617", color: "white" }}>
      {/* Navbar sederhana */}
      <nav
        style={{
          padding: "20px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ fontWeight: "800", cursor: "pointer" }} onClick={() => navigate("/")}>
          NightBalance
        </h2>
        <button
          onClick={() => navigate("/")}
          style={{
            background: "rgba(255,255,255,0.1)",
            border: "none",
            color: "white",
            padding: "10px 16px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Kembali
        </button>
      </nav>

      {/* Content */}
      <section style={{ maxWidth: "900px", margin: "0 auto", padding: "80px 24px" }}>
        <h1 style={{ fontSize: "40px", fontWeight: "800", marginBottom: "24px" }}>
          Cara Kerja NightBalance
        </h1>

        <p style={{ color: "#94a3b8", fontSize: "17px", marginBottom: "48px", lineHeight: 1.6 }}>
          NightBalance menggunakan teknologi AI untuk menganalisis kualitas tidur kamu
          dan memberikan rekomendasi personal agar bangun lebih segar setiap hari.
        </p>

        <div style={{ display: "grid", gap: "32px" }}>
          <Step
            number="1"
            title="Input Data Tidur"
            desc="Masukkan jam tidur, jam bangun, durasi tidur, dan kebiasaan sebelum tidur."
          />
          <Step
            number="2"
            title="Analisis AI"
            desc="Model machine learning menganalisis pola tidur berdasarkan dataset dan model terlatih."
          />
          <Step
            number="3"
            title="Skor & Rekomendasi"
            desc="Kamu akan mendapatkan skor tidur dan saran personal untuk meningkatkan kualitas tidur."
          />
        </div>

        <div style={{ marginTop: "60px", textAlign: "center" }}>
          <button
            onClick={() => navigate("/input")}
            style={{
              padding: "18px 36px",
              background: "linear-gradient(135deg, #6366f1, #4f46e5)",
              border: "none",
              borderRadius: "14px",
              color: "white",
              fontWeight: "700",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Mulai Analisis Sekarang
          </button>
        </div>
      </section>
    </div>
  );
};

const Step = ({ number, title, desc }) => (
  <div
    style={{
      padding: "28px",
      borderRadius: "20px",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.05)",
    }}
  >
    <h3 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "10px" }}>
      {number}. {title}
    </h3>
    <p style={{ color: "#94a3b8", lineHeight: 1.6 }}>{desc}</p>
  </div>
);

export default HowItWorks;
