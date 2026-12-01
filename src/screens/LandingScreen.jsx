// src/screens/LandingScreen.jsx
import React from 'react';
import { ArrowRight, CheckCircle2, PlayCircle, RotateCcw } from 'lucide-react';
import { SCREENS, useQuiz } from '../context/QuizContext';

export default function LandingScreen() {
  const {
    hasSavedProgress,
    isProfileComplete,
    scoreResult,
    goToScreen,
    resetQuiz
  } = useQuiz();

  const handleResume = () => {
    if (scoreResult.isComplete) {
      goToScreen(SCREENS.RESULT);
    } else if (isProfileComplete) {
      goToScreen(SCREENS.QUIZ);
    } else {
      goToScreen(SCREENS.PROFILE);
    }
  };

  return (
    <section className="screen" aria-label="Halaman Pembuka">
      <div className="card card-hero">
        <p className="field-hint" style={{ margin: '0 0 6px', fontWeight: 700, color: 'var(--green)' }}>
          Healthy Go · Evaluasi Kesehatan Personal
        </p>
        <h1 className="card-title" style={{ fontSize: '2rem', lineHeight: 1.15 }}>
          Seberapa Sehat &amp; Seimbang Hidupmu Hari Ini?
        </h1>
        <p className="card-subtitle" style={{ marginBottom: '18px' }}>
          Cek <strong>Skor BahaGIA</strong> (0–100) dari 5 pilar gaya hidup sehat, lengkap
          dengan analisis IMT Kemenkes RI, lingkar pinggang, dan kebutuhan kalori harianmu.
        </p>

        <div className="metric-grid" style={{ marginBottom: '20px' }}>
          <div className="metric-box">
            <span className="metric-label">Durasi Kuis</span>
            <span className="metric-value tabular-nums">~3 Menit</span>
            <span className="metric-status" style={{ color: 'var(--ink-soft)', fontWeight: 500 }}>
              27 pertanyaan singkat
            </span>
          </div>
          <div className="metric-box">
            <span className="metric-label">Cakupan Penilaian</span>
            <span className="metric-value tabular-nums">5 Pilar</span>
            <span className="metric-status" style={{ color: 'var(--ink-soft)', fontWeight: 500 }}>
              Gizi, Air, Gerak, Tidur, Stres
            </span>
          </div>
        </div>

        <ul
          style={{
            margin: '0 0 22px',
            padding: 0,
            listStyle: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            fontSize: '0.9rem'
          }}
        >
          <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CheckCircle2 size={18} color="#22a05c" style={{ flexShrink: 0 }} />
            <span>Analisis IMT &amp; Lingkar Pinggang sesuai standar Kemenkes RI</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CheckCircle2 size={18} color="#22a05c" style={{ flexShrink: 0 }} />
            <span>Perhitungan BMR (Mifflin-St Jeor) &amp; TDEE kalori harianmu</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CheckCircle2 size={18} color="#22a05c" style={{ flexShrink: 0 }} />
            <span>Kartu hasil 9:16 siap simpan untuk dibagikan ke Instagram Story</span>
          </li>
        </ul>

        {hasSavedProgress ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button type="button" className="btn-primary" onClick={handleResume}>
              <PlayCircle size={18} />
              <span>
                {scoreResult.isComplete
                  ? 'Lihat Hasil Terakhir Kamu'
                  : `Lanjutkan Sesi (${scoreResult.answeredCount}/${scoreResult.totalQuestions})`}
              </span>
            </button>
            <button type="button" className="btn-secondary" onClick={resetQuiz}>
              <RotateCcw size={16} />
              <span>Mulai Cek Baru dari Awal</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn-primary"
            onClick={() => goToScreen(SCREENS.PROFILE)}
          >
            <span>Mulai Cek Skor BahaGIA</span>
            <ArrowRight size={18} />
          </button>
        )}
      </div>
    </section>
  );
}
