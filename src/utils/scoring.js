// src/utils/scoring.js
import { PILLARS } from '../data/pillars';
import { QUESTIONS } from '../data/questions';

export function getScoreTier(totalScore) {
  if (totalScore >= 85) {
    return {
      tier: 'optimal',
      label: 'BahaGIA Optimal',
      tone: 'good',
      headline: 'Gaya hidupmu sudah sangat seimbang!',
      description:
        'Mayoritas pilar kesehatanmu berada di zona kuat. Pertahankan konsistensi dan lakukan penyesuaian kecil pada detail harian.'
    };
  }
  if (totalScore >= 70) {
    return {
      tier: 'good',
      label: 'Cukup BahaGIA',
      tone: 'good',
      headline: 'Fondasi sehatmu sudah terbentuk dengan baik.',
      description:
        'Banyak kebiasaan positif yang sudah berjalan. Sedikit perbaikan pada 1–2 pilar terendah akan membawa skormu naik signifikan.'
    };
  }
  if (totalScore >= 50) {
    return {
      tier: 'moderate',
      label: 'Perlu Penyesuaian',
      tone: 'warn',
      headline: 'Masih ada ruang besar untuk merasa jauh lebih bugar.',
      description:
        'Beberapa kebiasaan harian masih menguras energimu. Mulai dari perubahan paling mudah di pilar dengan skor terendah.'
    };
  }
  return {
    tier: 'attention',
    label: 'Butuh Perhatian Khusus',
    tone: 'risk',
    headline: 'Saatnya reset ritme makan, tidur, dan gerakmu.',
    description:
      'Skor ini adalah titik awal yang bagus untuk sadar kondisi tubuh. Fokus pada satu kebiasaan kecil dulu selama 7 hari ke depan.'
  };
}

/**
 * Compute per-pillar sums, total score (0–100), strengths, and improvements.
 */
export function calculateScore(answers = {}) {
  const pillarTotals = {};
  PILLARS.forEach((p) => {
    pillarTotals[p.id] = 0;
  });

  let answeredCount = 0;

  QUESTIONS.forEach((question) => {
    const selectedIndex = answers[question.id];
    if (typeof selectedIndex === 'number' && question.options[selectedIndex]) {
      answeredCount += 1;
      pillarTotals[question.pillarId] += question.options[selectedIndex].points;
    }
  });

  const pillarResults = PILLARS.map((pillar) => {
    const rawScore = pillarTotals[pillar.id] || 0;
    const score = Math.min(pillar.maxScore, Math.max(0, rawScore));
    const percentage = Math.round((score / pillar.maxScore) * 100);
    return {
      ...pillar,
      score,
      percentage
    };
  });

  const totalScore = pillarResults.reduce((sum, p) => sum + p.score, 0);
  const pillarMap = pillarResults.reduce((acc, p) => {
    acc[p.id] = p;
    return acc;
  }, {});

  const sortedDesc = [...pillarResults].sort((a, b) => b.percentage - a.percentage);
  const sortedAsc = [...pillarResults].sort((a, b) => a.percentage - b.percentage);

  const strengths = sortedDesc.slice(0, 2);
  const improvements = sortedAsc.slice(0, 2);

  return {
    totalScore,
    answeredCount,
    totalQuestions: QUESTIONS.length,
    isComplete: answeredCount === QUESTIONS.length,
    tier: getScoreTier(totalScore),
    pillarResults,
    pillarMap,
    strengths,
    improvements
  };
}
