export function getSleepRecommendation(form, result) {
  const tips = [];

  // 1. Durasi tidur
  if (form.sleep_duration < 6) {
    tips.push(
      "Durasi tidur sangat kurang. Disarankan tidur 7–8 jam untuk menjaga fungsi otak dan konsentrasi."
    );
  } else if (form.sleep_duration < 7) {
    tips.push(
      "Durasi tidur masih kurang. Cobalah menambah waktu tidur secara bertahap."
    );
  } else if (form.sleep_duration > 9) {
    tips.push(
      "Tidur terlalu lama dapat menyebabkan rasa lelah. Usahakan durasi tidur tetap seimbang."
    );
  }

  // 2. Kualitas tidur
  if (form.sleep_quality_score <= 4) {
    tips.push(
      "Kualitas tidur rendah. Pastikan lingkungan tidur tenang, gelap, dan nyaman."
    );
  } else if (form.sleep_quality_score <= 6) {
    tips.push(
      "Kualitas tidur cukup. Tingkatkan dengan rutinitas tidur yang konsisten."
    );
  }

  // 3. Screen time sebelum tidur
  if (form.screen_time_before_sleep > 3) {
    tips.push(
      "Screen time sebelum tidur terlalu tinggi. Hindari penggunaan perangkat elektronik 1 jam sebelum tidur."
    );
  } else if (form.screen_time_before_sleep > 1) {
    tips.push(
      "Kurangi screen time sebelum tidur untuk membantu tubuh lebih cepat rileks."
    );
  }

  // 4. Tingkat stres
  if (form.stress_level >= 8) {
    tips.push(
      "Tingkat stres sangat tinggi. Disarankan melakukan meditasi, pernapasan dalam, atau olahraga ringan."
    );
  } else if (form.stress_level >= 6) {
    tips.push(
      "Tingkat stres cukup tinggi. Luangkan waktu untuk relaksasi sebelum tidur."
    );
  }

  // 5. Rekomendasi berdasarkan hasil AI
  if (result === "deprived") {
    tips.push(
      "Kondisi tidur Anda kurang optimal. Prioritaskan waktu istirahat dan kurangi aktivitas berat di malam hari."
    );
  }

  // 6. Jika semua kondisi sudah baik
  if (tips.length === 0 && result === "normal") {
    tips.push(
      "Pola tidur Anda sudah baik. Pertahankan kebiasaan ini untuk menjaga kesehatan jangka panjang."
    );
  }

  // 7. Rekomendasi umum (selalu relevan)
  tips.push(
    "Usahakan tidur dan bangun pada jam yang sama setiap hari untuk menjaga ritme biologis tubuh."
  );

  tips.push(
    "Hindari konsumsi kafein dan makanan berat menjelang waktu tidur."
  );

  return tips;
}
