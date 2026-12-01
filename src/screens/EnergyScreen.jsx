// src/screens/EnergyScreen.jsx
import React from 'react';
import { ArrowLeft, ArrowRight, Droplets, Flame, Utensils } from 'lucide-react';
import ResultFlowNav from '../components/ResultFlowNav';
import { SCREENS, useQuiz } from '../context/QuizContext';
import { ACTIVITY_LEVELS } from '../utils/calculations';

export default function EnergyScreen() {
  const { profile, metrics, updateProfile, goToScreen } = useQuiz();
  const { energyTargets } = metrics;

  return (
    <section className="screen" aria-label="Rincian Kebutuhan Energi BMR dan TDEE">
      <ResultFlowNav active={SCREENS.ENERGY} />

      <div className="card">
        <p className="field-hint" style={{ margin: '0 0 4px', fontWeight: 700, color: 'var(--green)' }}>
          Analisis Energi Personal · {profile.name || 'Sahabat Healthy Go'}
        </p>
        <h2 className="card-title">Kebutuhan Kalori Harianmu (BMR &amp; TDEE)</h2>
        <p className="card-subtitle" style={{ marginBottom: '18px' }}>
          Dihitung menggunakan persamaan <strong>Mifflin-St Jeor</strong> berdasarkan usia,
          jenis kelamin, tinggi, berat badan, dan level aktivitasmu.
        </p>

        <div className="metric-grid" style={{ marginBottom: '16px' }}>
          <div className="metric-box">
            <span className="metric-label">BMR (Metabolisme Basal)</span>
            <span className="metric-value tabular-nums">{metrics.bmr} kkal</span>
            <span className="metric-status" style={{ color: 'var(--ink-soft)', fontWeight: 500 }}>
              Energi saat tubuh istirahat total
            </span>
          </div>

          <div className="metric-box" style={{ background: 'var(--bg-tint)' }}>
            <span className="metric-label">TDEE (Total Harian)</span>
            <span className="metric-value tabular-nums">{metrics.tdee} kkal</span>
            <span className="metric-status" style={{ color: 'var(--green-deep)' }}>
              {metrics.activityLabel} (×{metrics.activityFactor})
            </span>
          </div>
        </div>

        {/* Interactive activity level selector to preview TDEE */}
        <div className="field" style={{ marginBottom: '18px' }}>
          <label htmlFor="energy-activity-preview" className="field-label">
            Sesuaikan Tingkat Aktivitas
          </label>
          <select
            id="energy-activity-preview"
            className="field-select"
            value={profile.activityLevel}
            onChange={(e) => updateProfile({ activityLevel: e.target.value })}
          >
            {ACTIVITY_LEVELS.map((lvl) => (
              <option key={lvl.id} value={lvl.id}>
                {lvl.label} (×{lvl.factor}) — {lvl.desc}
              </option>
            ))}
          </select>
        </div>

        <div className="divider" />

        {/* Target Kalori Sesuai Tujuan */}
        <h3 style={{ margin: '0 0 12px', fontSize: '1.1rem', color: 'var(--green-deep)' }}>
          Target Kalori Harian yang Disarankan
        </h3>

        <div
          style={{
            background: 'linear-gradient(135deg, #1f5232 0%, #3e8e55 100%)',
            color: '#ffffff',
            borderRadius: '16px',
            padding: '16px 18px',
            marginBottom: '14px'
          }}
        >
          <div style={{ fontSize: '0.8rem', opacity: 0.9, fontWeight: 600 }}>
            Rekomendasi Sesuai Fokusmu: {energyTargets.targetLabel}
          </div>
          <div
            className="font-display tabular-nums"
            style={{ fontSize: '2.1rem', fontWeight: 800, lineHeight: 1.15, marginTop: '4px' }}
          >
            {energyTargets.recommendedCal} kkal / hari
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 14px',
              borderRadius: '12px',
              background: 'var(--bg-page)'
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Turun Berat Badan Sehat</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                Defisit aman ~450 kkal/hari (~0.4–0.5 kg/minggu)
              </div>
            </div>
            <strong className="tabular-nums" style={{ color: 'var(--gia)' }}>
              {energyTargets.deficitCal} kkal
            </strong>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 14px',
              borderRadius: '12px',
              background: 'var(--bg-page)'
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Jaga Berat Ideal</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                Kalori pemeliharaan (Maintenance = TDEE)
              </div>
            </div>
            <strong className="tabular-nums" style={{ color: 'var(--green-deep)' }}>
              {energyTargets.maintenanceCal} kkal
            </strong>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 14px',
              borderRadius: '12px',
              background: 'var(--bg-page)'
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Naik Massa Otot</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                Surplus ringan +300 kkal dengan latihan kekuatan
              </div>
            </div>
            <strong className="tabular-nums" style={{ color: 'var(--green)' }}>
              {energyTargets.surplusCal} kkal
            </strong>
          </div>
        </div>

        {/* Protein & Water quick targets */}
        <div className="metric-grid" style={{ marginBottom: '20px' }}>
          <div className="metric-box">
            <span className="metric-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Utensils size={14} /> Target Protein Harian
            </span>
            <span className="metric-value tabular-nums">
              {energyTargets.proteinMinG}–{energyTargets.proteinMaxG} g
            </span>
            <span className="metric-status" style={{ color: 'var(--ink-soft)', fontWeight: 500 }}>
              Mendukung kenyang &amp; otot
            </span>
          </div>

          <div className="metric-box">
            <span className="metric-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Droplets size={14} /> Target Air Minum
            </span>
            <span className="metric-value tabular-nums">{energyTargets.waterLiters} L</span>
            <span className="metric-status" style={{ color: 'var(--ink-soft)', fontWeight: 500 }}>
              ~33 ml × berat badan
            </span>
          </div>
        </div>

        <div className="btn-row">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => goToScreen(SCREENS.RESULT)}
          >
            <ArrowLeft size={16} />
            <span>Skor BahaGIA</span>
          </button>
          <button
            type="button"
            className="btn-primary btn-gia"
            onClick={() => goToScreen(SCREENS.PROGRAM)}
          >
            <Flame size={18} />
            <span>Lihat Rekomendasi Program</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
