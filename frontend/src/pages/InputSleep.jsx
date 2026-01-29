import { useState } from "react";
import { predictSleep } from "../services/api";
import { useNavigate } from "react-router-dom";

function InputSleep({ setGlobalResult, setFormData }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    sleep_duration: "",
    sleep_quality_score: "",
    screen_time_before_sleep: "",
    stress_level: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: Number(e.target.value)
    });
  };

  // 🔥 SIMPAN KE HISTORY
  const saveToHistory = (formData, resultData) => {
    const history = JSON.parse(localStorage.getItem("sleepHistory")) || [];

    const newRecord = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      input: formData,
      result: resultData
    };

    history.unshift(newRecord);
    localStorage.setItem("sleepHistory", JSON.stringify(history));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await predictSleep(form);

      setGlobalResult(result);
      setFormData(form);

      // ✅ AUTO SAVE
      saveToHistory(form, result);

      navigate("/result");
    } catch (error) {
      console.error("Gagal mengambil data AI:", error);
      alert("Terjadi kesalahan saat analisis. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      width: "100%",
      minHeight: "100vh",
      backgroundColor: "#020617",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Inter, sans-serif",
      padding: "20px",
      position: "relative",
      overflowX: "hidden"
    },
    blob: {
      position: "fixed",
      width: "600px",
      height: "600px",
      filter: "blur(90px)",
      pointerEvents: "none"
    },
    card: {
      width: "100%",
      maxWidth: "450px",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.1)",
      backdropFilter: "blur(18px)",
      borderRadius: "24px",
      padding: "40px",
      zIndex: 1,
      boxShadow: "0 25px 50px -12px rgba(0,0,0,0.6)"
    },
    inputGroup: {
      marginBottom: "20px",
      display: "flex",
      flexDirection: "column",
      gap: "8px"
    },
    label: {
      fontSize: "14px",
      color: "#94a3b8"
    },
    input: {
      padding: "14px 18px",
      background: "rgba(2,6,23,0.6)",
      border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: "12px",
      color: "white",
      fontSize: "15px",
      outline: "none"
    },
    button: {
      width: "100%",
      padding: "16px",
      marginTop: "10px",
      background: "linear-gradient(135deg,#6366f1,#4f46e5)",
      border: "none",
      borderRadius: "14px",
      color: "white",
      fontWeight: "700",
      cursor: "pointer",
      boxShadow: "0 10px 20px rgba(99,102,241,0.4)"
    }
  };

  return (
    <div style={styles.container}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body, html, #root { background: #020617; }
        input:focus { border-color: #6366f1; }
        button:disabled { opacity: 0.7; cursor: not-allowed; }
      `}</style>

      {/* Background */}
      <div style={{ ...styles.blob, top: "-10%", right: "-10%", background: "radial-gradient(circle, rgba(99,102,241,0.12), transparent 70%)" }} />
      <div style={{ ...styles.blob, bottom: "-10%", left: "-10%", background: "radial-gradient(circle, rgba(34,211,238,0.1), transparent 70%)" }} />

      <div style={styles.card}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: "800" }}>Analisis Tidur</h2>
          <p style={{ color: "#94a3b8", fontSize: "14px", marginTop: "6px" }}>
            Masukkan data tidur harianmu
          </p>
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Durasi Tidur (Jam)</label>
          <input name="sleep_duration" type="number" onChange={handleChange} style={styles.input} placeholder="contoh: 7.5" />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Kualitas Tidur (1–10)</label>
          <input name="sleep_quality_score" type="number" onChange={handleChange} style={styles.input} />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Screen Time Sebelum Tidur (Jam)</label>
          <input name="screen_time_before_sleep" type="number" onChange={handleChange} style={styles.input} />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Tingkat Stres (1–10)</label>
          <input name="stress_level" type="number" onChange={handleChange} style={styles.input} />
        </div>

        <button onClick={handleSubmit} style={styles.button} disabled={loading}>
          {loading ? "Menganalisis..." : "Mulai Analisis AI"}
        </button>

        <button
          onClick={() => navigate("/")}
          style={{ background: "none", border: "none", color: "#64748b", marginTop: "16px", cursor: "pointer", width: "100%" }}
        >
          ← Kembali ke Beranda
        </button>
      </div>
    </div>
  );
}

export default InputSleep;
