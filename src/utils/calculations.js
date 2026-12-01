// src/utils/calculations.js

export const ACTIVITY_LEVELS = [
  {
    id: 'sedentary',
    label: 'Sangat Ringan (Sedentari)',
    desc: 'Kerja duduk, jarang atau tidak olahraga',
    factor: 1.2
  },
  {
    id: 'light',
    label: 'Ringan',
    desc: 'Olahraga ringan 1–3 hari/minggu',
    factor: 1.375
  },
  {
    id: 'moderate',
    label: 'Sedang',
    desc: 'Olahraga intensitas sedang 3–5 hari/minggu',
    factor: 1.55
  },
  {
    id: 'active',
    label: 'Aktif',
    desc: 'Olahraga rutin & intens 6–7 hari/minggu',
    factor: 1.725
  },
  {
    id: 'very_active',
    label: 'Sangat Aktif',
    desc: 'Latihan fisik berat harian atau pekerja lapangan',
    factor: 1.9
  }
];

export const GOALS = [
  { id: 'lose', label: 'Turun Berat Badan Sehat' },
  { id: 'maintain', label: 'Jaga Berat & Hidup Lebih Sehat' },
  { id: 'muscle', label: 'Naik Massa Otot & Bugar' },
  { id: 'habits', label: 'Perbaiki Pola Makan & Energi' }
];

/**
 * IMT berdasarkan klasifikasi Kemenkes RI.
 */
export function calculateIMT(weightKg, heightCm) {
  const w = Number(weightKg);
  const h = Number(heightCm);
  if (!w || !h || h <= 0) {
    return {
      imt: 0,
      category: '-',
      tone: 'good',
      note: 'Masukkan berat dan tinggi badan untuk melihat IMT.',
      idealMinKg: 0,
      idealMaxKg: 0
    };
  }

  const heightM = h / 100;
  const rawImt = w / (heightM * heightM);
  const imt = Math.round(rawImt * 10) / 10;

  const idealMinKg = Math.round(18.5 * heightM * heightM);
  const idealMaxKg = Math.round(25.0 * heightM * heightM);

  let category = 'Normal';
  let tone = 'good';
  let note = 'Berat badanmu berada di rentang ideal menurut Kemenkes RI.';

  if (imt < 17.0) {
    category = 'Kurus Berat';
    tone = 'risk';
    note = 'Perlu peningkatan asupan kalori & protein bernutrisi secara bertahap.';
  } else if (imt < 18.5) {
    category = 'Kurus Ringan';
    tone = 'warn';
    note = 'Sedikit di bawah rentang normal, fokus pada nutrisi padat gizi.';
  } else if (imt <= 25.0) {
    category = 'Normal (Ideal)';
    tone = 'good';
    note = 'Berat badanmu berada di rentang ideal menurut Kemenkes RI.';
  } else if (imt <= 27.0) {
    category = 'Gemuk Ringan';
    tone = 'warn';
    note = 'Sedikit berlebih. Penyesuaian porsi dan aktivitas ringan akan sangat membantu.';
  } else {
    category = 'Gemuk Berat (Obesitas)';
    tone = 'risk';
    note = 'Disarankan defisit kalori terukur dan pendampingan pola makan seimbang.';
  }

  return {
    imt,
    category,
    tone,
    note,
    idealMinKg,
    idealMaxKg
  };
}

/**
 * Evaluasi Lingkar Pinggang (Obesitas Sentral Kemenkes RI)
 * Laki-laki <= 90 cm | Perempuan <= 80 cm
 */
export function evaluateWaist(waistCm, gender, heightCm) {
  const waist = Number(waistCm);
  const height = Number(heightCm);

  if (!waist || waist <= 0) {
    return {
      waistCm: 0,
      limitCm: gender === 'male' ? 90 : 80,
      isRisk: false,
      category: '-',
      tone: 'good',
      whtr: 0,
      note: 'Masukkan lingkar pinggang untuk cek risiko lemak perut.'
    };
  }

  const limitCm = gender === 'male' ? 90 : 80;
  const isRisk = waist > limitCm;
  const whtr = height > 0 ? Math.round((waist / height) * 100) / 100 : 0;

  return {
    waistCm: waist,
    limitCm,
    isRisk,
    category: isRisk ? 'Berisiko (Obesitas Sentral)' : 'Normal',
    tone: isRisk ? 'risk' : 'good',
    whtr,
    note: isRisk
      ? `Melebihi batas aman Kemenkes RI (${limitCm} cm). Fokus kurangi gula tambahan & lemak perut.`
      : `Dalam batas aman Kemenkes RI (≤ ${limitCm} cm).`
  };
}

/**
 * BMR menggunakan rumus Mifflin-St Jeor
 */
export function calculateBMR({ weightKg, heightCm, age, gender }) {
  const w = Number(weightKg);
  const h = Number(heightCm);
  const a = Number(age);

  if (!w || !h || !a) return 0;

  const base = 10 * w + 6.25 * h - 5 * a;
  const offset = gender === 'male' ? 5 : -161;
  return Math.max(800, Math.round(base + offset));
}

/**
 * TDEE = BMR * Faktor Aktivitas
 */
export function calculateTDEE(bmr, activityLevelId) {
  const level =
    ACTIVITY_LEVELS.find((item) => item.id === activityLevelId) || ACTIVITY_LEVELS[1];
  const tdee = bmr > 0 ? Math.round(bmr * level.factor) : 0;

  return {
    tdee,
    factor: level.factor,
    activityLabel: level.label
  };
}

/**
 * Rekomendasi target kalori harian, protein, dan hidrasi.
 */
export function calculateEnergyTargets(profile, bmr, tdee) {
  const w = Number(profile?.weightKg) || 60;
  const gender = profile?.gender || 'female';
  const goal = profile?.goal || 'maintain';

  const minSafeCal = gender === 'male' ? 1500 : 1200;
  const deficitCal = tdee > 0 ? Math.max(minSafeCal, tdee - 450) : 0;
  const maintenanceCal = tdee;
  const surplusCal = tdee > 0 ? tdee + 300 : 0;

  let recommendedCal = maintenanceCal;
  let targetLabel = 'Jaga Berat Badan (Maintenance)';

  if (goal === 'lose') {
    recommendedCal = deficitCal;
    targetLabel = 'Defisit Kalori Sehat (-450 kkal)';
  } else if (goal === 'muscle') {
    recommendedCal = surplusCal;
    targetLabel = 'Surplus Ringan Massa Otot (+300 kkal)';
  } else if (goal === 'habits') {
    recommendedCal = maintenanceCal;
    targetLabel = 'Kalori Seimbang Perbaikan Pola Makan';
  }

  const proteinMinG = Math.round(w * (goal === 'muscle' ? 1.4 : 1.0));
  const proteinMaxG = Math.round(w * (goal === 'muscle' ? 1.8 : 1.4));
  const waterLiters = Math.round(((w * 33) / 1000) * 10) / 10;

  return {
    bmr,
    tdee,
    deficitCal,
    maintenanceCal,
    surplusCal,
    recommendedCal,
    targetLabel,
    proteinMinG,
    proteinMaxG,
    waterLiters
  };
}

export function computeAllMetrics(profile) {
  const imtData = calculateIMT(profile?.weightKg, profile?.heightCm);
  const waistStatus = evaluateWaist(profile?.waistCm, profile?.gender, profile?.heightCm);
  const bmr = calculateBMR(profile || {});
  const tdeeData = calculateTDEE(bmr, profile?.activityLevel);
  const energyTargets = calculateEnergyTargets(profile, bmr, tdeeData.tdee);

  return {
    ...imtData,
    waistStatus,
    bmr,
    tdee: tdeeData.tdee,
    activityFactor: tdeeData.factor,
    activityLabel: tdeeData.activityLabel,
    energyTargets
  };
}
