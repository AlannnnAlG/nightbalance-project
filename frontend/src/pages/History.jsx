import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { calculateSleepScore } from "../utils/sleepScore";

function History() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("sleepHistory")) || [];
    setHistory(data);
  }, []);

  const clearHistory = () => {
    if (confirm("Hapus semua riwayat tidur?")) {
      localStorage.removeItem("sleepHistory");
      setHistory([]);
    }
  };

  const getScoreColor = (score) => {
    if (score < 60) return "#f87171"; // buruk
    if (score < 80) return "#fbbf24"; // cukup
    return "#22d3ee"; // baik
  };

  return (
    <div style={{ minHeight: "100vh", background: "#020617", color: "white", padding: "60px 24px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "32px", fontWeight: "800", marginBottom: "8px" }}>
          Riwayat Analisis Tidur
        </h1>
        <p style={{ color: "#94a3b8", marginBottom: "40px" }}>
          Semua hasil analisis tidur yang pernah kamu lakukan
        </p>

        {history.length === 0 ? (
          <p style={{ color: "#64748b" }}>Belum ada riwayat analisis.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {history.map((item) => {
              const score = calculateSleepScore(item.input);
              const scoreColor = getScoreColor(score);

              return (
                <div
                  key={item.id}
                  style={{
                    padding: "24px",
                    borderRadius: "20px",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    display: "grid",
                    gridTemplateColumns: "auto 1fr",
                    gap: "20px",
                    alignItems: "center",
                  }}
                >
                  {/* SCORE */}
                  <div
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "50%",
                      border: `5px solid ${scoreColor}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: `0 0 20px ${scoreColor}55`,
                    }}
                  >
                    <span style={{ fontSize: "22px", fontWeight: "800", color: scoreColor }}>
                      {score}
                    </span>
                    <span style={{ fontSize: "10px", color: "#94a3b8" }}>/100</span>
                  </div>

                  {/* DETAIL */}
                  <div>
                    <p style={{ fontSize: "12px", color: "#94a3b8" }}>{item.date}</p>
                    <h3 style={{ margin: "6px 0 8px", fontWeight: "700" }}>
                      Kondisi AI:{" "}
                      <span style={{ color: "#22d3ee" }}>
                        {item.result.sleep_condition}
                      </span>
                    </h3>

                    <ul style={{ fontSize: "14px", color: "#cbd5e1", lineHeight: "1.6" }}>
                      <li>Durasi tidur: {item.input.sleep_duration} jam</li>
                      <li>Kualitas tidur: {item.input.sleep_quality_score}/10</li>
                      <li>Screen time: {item.input.screen_time_before_sleep} jam</li>
                      <li>Stres: {item.input.stress_level}/10</li>
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div style={{ marginTop: "50px", display: "flex", gap: "12px" }}>
          <button
            onClick={() => navigate("/")}
            style={{
              padding: "14px 24px",
              background: "rgba(255,255,255,0.08)",
              border: "none",
              borderRadius: "10px",
              color: "white",
              cursor: "pointer",
            }}
          >
            ← Kembali
          </button>

          {history.length > 0 && (
            <button
              onClick={clearHistory}
              style={{
                padding: "14px 24px",
                background: "#7f1d1d",
                border: "none",
                borderRadius: "10px",
                color: "white",
                cursor: "pointer",
              }}
            >
              Hapus Riwayat
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default History;
