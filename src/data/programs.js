// src/data/programs.js

export const PROGRAMS = [
  {
    id: 'slim',
    name: 'Healthy Go Slim',
    tagline: 'Defisit Kalori Terukur & Anti-Lapar',
    calorieRange: '1.200 – 1.450 kkal/hari',
    bestFor: 'Turun berat badan bertahap tanpa kehilangan energi',
    bullets: [
      'Menu tinggi serat dan protein untuk kenyang lebih lama',
      'Takaran kalori & makro sudah dihitung oleh ahli gizi',
      'Membantu memangkas lemak tubuh secara aman dan konsisten'
    ]
  },
  {
    id: 'daily',
    name: 'Healthy Go Daily Balanced',
    tagline: 'Gizi Seimbang Sesuai Isi Piringku',
    calorieRange: '1.500 – 1.850 kkal/hari',
    bestFor: 'Menjaga berat badan ideal & meningkatkan skor gizi harian',
    bullets: [
      'Variasi menu nusantara & internasional rendah minyak',
      'Kombinasi karbohidrat kompleks, sayur segar, dan protein lengkap',
      'Praktis untuk pekerja aktif yang ingin makan teratur'
    ]
  },
  {
    id: 'pro',
    name: 'Healthy Go High Protein',
    tagline: 'Dukung Massa Otot & Pemulihan Fisik',
    calorieRange: '1.800 – 2.200 kkal/hari',
    bestFor: 'Aktivitas olahraga rutin, bentuk badan, atau naik massa otot',
    bullets: [
      'Ekstra asupan protein berkualitas (30–40g per porsi)',
      'Mendukung pemulihan otot setelah latihan kekuatan atau kardio',
      'Komposisi karbohidrat bersih untuk performa optimal'
    ]
  },
  {
    id: 'care',
    name: 'Healthy Go Metabolic Care',
    tagline: 'Rendah Gula & Kontrol Lingkar Pinggang',
    calorieRange: '1.350 – 1.650 kkal/hari',
    bestFor: 'Menurunkan risiko obesitas sentral & menjaga gula darah stabil',
    bullets: [
      'Menggunakan bahan indeks glikemik rendah dan tanpa gula rafinasi',
      'Rendah lemak jenuh dan natrium terkontrol',
      'Cocok untuk memperbaiki pola makan tinggi manis & gorengan'
    ]
  },
  {
    id: 'reset',
    name: 'Healthy Go Fresh Reset',
    tagline: 'Pemulihan Pencernaan & Bangun Kebiasaan Sehat',
    calorieRange: '1.300 – 1.600 kkal/hari',
    bestFor: 'Mulai ulang kebiasaan makan bersih, kaya sayur, dan ringan',
    bullets: [
      'Fokus pada sayuran segar, serat prebiotik, dan hidrasi alami',
      'Bebas makanan ultra-proses dan penyedap berlebih',
      'Ideal sebagai langkah awal memperbaiki pola makan tidak teratur'
    ]
  }
];

/**
 * Standardized WhatsApp URL builder (no placeholder tokens or localhost URLs).
 */
export function buildProgramWhatsAppUrl(program, userContext = {}) {
  const baseWa =
    (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_WA_URL) ||
    'https://wa.me/628111000000';

  const cleanBase = baseWa.replace(/\/+$/, '');
  const separator = cleanBase.includes('?') ? '&' : '?';

  const name = userContext.name ? userContext.name.trim() : 'Saya';
  const totalScore =
    typeof userContext.totalScore === 'number' ? `${userContext.totalScore}/100` : '-';
  const tdee = userContext.tdee ? `${userContext.tdee} kkal/hari` : '-';
  const imt = userContext.imt ? `${userContext.imt}` : '-';

  const message = [
    `Halo Tim Healthy Go!`,
    `${name} baru saja menyelesaikan Cek Skor BahaGIA.`,
    `• Skor BahaGIA: ${totalScore}`,
    `• IMT: ${imt} | Kebutuhan Kalori (TDEE): ${tdee}`,
    `• Program yang diminati: ${program.name} (${program.calorieRange})`,
    `Boleh dibantu rekomendasi paket yang paling sesuai?`
  ].join('\n');

  return `${cleanBase}${separator}text=${encodeURIComponent(message)}`;
}

/**
 * Determine recommended program order based on profile, anthropometrics, and pillar scores.
 */
export function rankPrograms(profile, metrics, scoreResult) {
  const goal = profile?.goal || 'maintain';
  const imt = metrics?.imt || 22;
  const waistRisk = metrics?.waistStatus?.isRisk || false;
  const nutritionPct = scoreResult?.pillarMap?.gizi?.percentage ?? 100;

  let primaryId = 'daily';

  if (goal === 'lose' || imt >= 25.1) {
    primaryId = waistRisk ? 'care' : 'slim';
  } else if (goal === 'muscle') {
    primaryId = 'pro';
  } else if (waistRisk) {
    primaryId = 'care';
  } else if (goal === 'habits' || nutritionPct < 55) {
    primaryId = 'reset';
  } else {
    primaryId = 'daily';
  }

  const primary = PROGRAMS.find((p) => p.id === primaryId) || PROGRAMS[1];
  const others = PROGRAMS.filter((p) => p.id !== primary.id);

  return {
    recommended: primary,
    all: [primary, ...others]
  };
}
