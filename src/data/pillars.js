// src/data/pillars.js
export const PILLARS = [
  {
    id: 'gizi',
    name: 'Gizi & Isi Piringku',
    shortName: 'Gizi',
    maxScore: 25,
    color: '#1f5232',
    strengthSummary: 'Komposisi makan dan asupan nutrisi harianmu sudah cukup terjaga.',
    improveTips: [
      'Terapkan panduan Isi Piringku Kemenkes RI: 1/2 piring sayur & buah, 1/4 karbohidrat kompleks, 1/4 lauk berprotein.',
      'Kurangi makanan yang digoreng berulang dan ganti camilan manis dengan buah potong atau kacang panggang.',
      'Usahakan makan di jam yang teratur agar gula darah dan rasa lapar tetap stabil.'
    ]
  },
  {
    id: 'hidrasi',
    name: 'Hidrasi & Minuman',
    shortName: 'Hidrasi',
    maxScore: 15,
    color: '#22a05c',
    strengthSummary: 'Kebiasaan minum air putih dan pengendalian minuman manis sudah baik.',
    improveTips: [
      'Targetkan minimal 8 gelas (~2 liter) air putih per hari, atau sesuaikan sekitar 30–35 ml per kg berat badan.',
      'Batasi minuman berpemanis (boba, teh kemasan, kopi susu gula aren) maksimal 1–2 kali seminggu.',
      'Mulai pagi hari dengan 1 gelas air putih setelah bangun sebelum minum kopi atau teh.'
    ]
  },
  {
    id: 'aktivitas',
    name: 'Aktivitas Fisik',
    shortName: 'Aktivitas',
    maxScore: 20,
    color: '#3e8e55',
    strengthSummary: 'Tubuhmu aktif bergerak dan rutin melatih kebugaran sepanjang minggu.',
    improveTips: [
      'Kejar target Kemenkes & WHO: minimal 150 menit aktivitas aerobik sedang per minggu (misal jalan cepat 30 menit, 5x/minggu).',
      'Sisipkan 2 sesi latihan kekuatan otot ringan (squat, push-up, resistance band) tiap minggu.',
      'Bangun dan berjalan 2–3 menit setiap 1 jam duduk bekerja untuk menjaga metabolisme.'
    ]
  },
  {
    id: 'tidur',
    name: 'Tidur & Pemulihan',
    shortName: 'Tidur',
    maxScore: 20,
    color: '#d98218',
    strengthSummary: 'Kualitas dan durasi istirahatmu mendukung pemulihan hormon dan energi.',
    improveTips: [
      'Usahakan tidur 7–8 jam per malam dengan jam tidur dan bangun yang konsisten, termasuk saat akhir pekan.',
      'Kurangi paparan layar gawai minimal 45–60 menit sebelum tidur agar produksi melatonin optimal.',
      'Hindari makan berat kurang dari 2 jam sebelum waktu tidur.'
    ]
  },
  {
    id: 'stres',
    name: 'Kelola Stres & Kebiasaan',
    shortName: 'Stres',
    maxScore: 20,
    color: '#f0472d',
    strengthSummary: 'Kamu mampu mengelola stres dengan baik tanpa pelampiasan ke pola makan.',
    improveTips: [
      'Saat stres memicu keinginan ngemil (emotional eating), jeda 5 menit untuk minum air dan tarik napas dalam.',
      'Luangkan 15–20 menit per hari untuk aktivitas pelepas penat di luar layar kerja.',
      'Biasakan membaca label informasi nilai gizi (gula, garam, lemak) sebelum membeli makanan kemasan.'
    ]
  }
];

export const PILLAR_MAP = PILLARS.reduce((acc, pillar) => {
  acc[pillar.id] = pillar;
  return acc;
}, {});
