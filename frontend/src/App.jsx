import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Landing from "./pages/Landing";
import InputSleep from "./pages/InputSleep";
import Result from "./pages/Result";
import History from "./pages/History";
import HowItWorks from "./pages/HowItWorks"; // ⬅️ TAMBAHKAN

function App() {
  const [analysisResult, setAnalysisResult] = useState(null);
  const [formData, setFormData] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route
          path="/input"
          element={
            <InputSleep
              setGlobalResult={setAnalysisResult}
              setFormData={setFormData}
            />
          }
        />

        <Route
          path="/result"
          element={
            <Result
              resultData={analysisResult}
              formData={formData}
            />
          }
        />

        <Route path="/history" element={<History />} />

        {/* 🔥 ROUTE CARA KERJA */}
        <Route path="/how-it-works" element={<HowItWorks />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
