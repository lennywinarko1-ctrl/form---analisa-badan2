// src/screens/SnapshotScreen.jsx
import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SCREENS, useQuiz } from '../context/QuizContext';

export default function SnapshotScreen() {
  const { profile, metrics, goToScreen } = useQuiz();

  const imtClass =
    metrics.tone === 'risk'
      ? 'status-risk'
      : metrics.tone === 'warn'
        ? 'status-warn'
        : 'status-good';

  const waistClass =
    metrics.waistStatus.tone === 'risk' ? 'status-risk' : 'status-good';

  return (
    <section className="screen" aria-label="Snapshot Kondisi Tubuh">
      <div className="card">
        <p className="field-hint" style={{ margin: '0 0 4px', fontWeight: 700, color: 'var(--green)' }}>
          Langkah 2 dari 3 · Snapshot Awal
        </p>
        <h2 className="card-title">Halo, {profile.name || 'Sahabat'}! Ini Gambaran Awal Tubuhmu</h2>
        <p className="card-subtitle" style={{ marginBottom: '18px' }}>
          Sebelum menjawab 27 pertanyaan gaya hidup, berikut perhitungan awal berdasarkan data
          tubuhmu.
        </p>

        <div className="metric-grid" style={{ marginBottom: '16px' }}>
          <div className="metric-box">
            <span className="metric-label">IMT (Kemenkes RI)</span>
            <span className="metric-value tabular-nums">{metrics.imt}</span>
            <span className={`metric-status ${imtClass}`}>{metrics.category}</span>
          </div>

          <div className="metric-box">
            <span className="metric-label">Lingkar Pinggang</span>
            <span className="metric-value tabular-nums">{metrics.waistStatus.waistCm} cm</span>
            <span className={`metric-status ${waistClass}`}>{metrics.waistStatus.category}</span>
          </div>

          <div className="metric-box">
            <span className="metric-label">BMR (Energi Dasar)</span>
            <span className="metric-value tabular-nums">{metrics.bmr} kkal</span>
            <span className="metric-status" style={{ color: 'var(--ink-soft)', fontWeight: 500 }}>
              Mifflin-St Jeor
            </span>
          </div>

          <div className="metric-box">
            <span className="metric-label">TDEE (Kebutuhan Harian)</span>
            <span className="metric-value tabular-nums">{metrics.tdee} kkal</span>
            <span className="metric-status" style={{ color: 'var(--ink-soft)', fontWeight: 500 }}>
              Faktor ×{metrics.activityFactor}
            </span>
          </div>
        </div>

        <div
          style={{
            background: 'var(--bg-tint)',
            borderRadius: '14px',
            padding: '14px 16px',
            fontSize: '0.875rem',
            color: 'var(--ink)',
            marginBottom: '20px'
          }}
        >
          <p style={{ margin: '0 0 6px' }}>
            <strong>Catatan IMT:</strong> {metrics.note} (Rentang berat idealmu:{' '}
            <strong className="tabular-nums">
              {metrics.idealMinKg}–{metrics.idealMaxKg} kg
            </strong>
            )
          </p>
          <p style={{ margin: 0 }}>
            <strong>Lingkar Pinggang:</strong> {metrics.waistStatus.note}
          </p>
        </div>

        <div className="btn-row">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => goToScreen(SCREENS.PROFILE)}
          >
            <ArrowLeft size={16} />
            <span>Ubah Data</span>
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => goToScreen(SCREENS.QUIZ)}
          >
            <span>Lanjut Cek 27 Pertanyaan</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
