export function calculateSleepScore(form) {
  let score = 100;

  // Durasi tidur
  if (form.sleep_duration < 6) score -= 30;
  else if (form.sleep_duration < 7) score -= 15;
  else if (form.sleep_duration > 9) score -= 10;

  // Kualitas tidur
  score -= (10 - form.sleep_quality_score) * 3;

  // Screen time
  if (form.screen_time_before_sleep > 3) score -= 20;
  else if (form.screen_time_before_sleep > 1) score -= 10;

  // Stres
  score -= form.stress_level * 2;

  // Batas aman
  if (score < 0) score = 0;
  if (score > 100) score = 100;

  return score;
}
