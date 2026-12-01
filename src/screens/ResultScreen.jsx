// src/screens/ResultScreen.jsx
import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { ArrowRight, Download, Loader2, RotateCcw } from 'lucide-react';
import ResultFlowNav from '../components/ResultFlowNav';
import ScoreRing from '../components/ScoreRing';
import ShareCard from '../components/ShareCard';
import { SCREENS, useQuiz } from '../context/QuizContext';

export default function ResultScreen() {
  const { profile, metrics, scoreResult, goToScreen, resetQuiz } = useQuiz();
  const shareCardRef = useRef(null);
  const [exporting, setExporting] = useState(false);
  const [shareMessage, setShareMessage] = useState('');

  const handleDownloadStory = async () => {
    if (!shareCardRef.current || exporting) return;
    setExporting(true);
    setShareMessage('');

    try {
      const canvas = await html2canvas(shareCardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#f7f2e7',
        width: 540,
        height: 960
      });

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      const safeName = (profile.name || 'bahagia').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      link.download = `skor-bahagia-${safeName}.png`;
      link.href = dataUrl;
      link.click();
      setShareMessage('Kartu 9:16 berhasil diunduh! Siap diunggah ke Instagram Story.');
    } catch {
      setShareMessage('Gagal membuat gambar Story. Silakan coba lagi.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <section className="screen" aria-label="Hasil Skor BahaGIA">
      <ResultFlowNav active={SCREENS.RESULT} />

      {/* Score Hero Card */}
      <div className="card">
        <div className="score-hero">
          <span className="field-hint" style={{ fontWeight: 700 }}>
            Hasil Evaluasi — {profile.name || 'Sahabat Healthy Go'}
          </span>

          <ScoreRing score={scoreResult.totalScore} tone={scoreResult.tier.tone} />

          <h1 className="card-title" style={{ margin: '4px 0 0', fontSize: '1.65rem' }}>
            {scoreResult.tier.label}
          </h1>
          <p style={{ margin: 0, fontWeight: 700, color: 'var(--ink)' }}>
            {scoreResult.tier.headline}
          </p>
          <p className="card-subtitle">{scoreResult.tier.description}</p>
        </div>

        <div className="divider" />

        {/* 5 Pillars Breakdown */}
        <h3 style={{ margin: '0 0 14px', fontSize: '1.1rem', color: 'var(--green-deep)' }}>
          Rincian 5 Pilar BahaGIA
        </h3>
        <div className="pillar-list">
          {scoreResult.pillarResults.map((pillar) => (
            <div key={pillar.id} className="pillar-item">
              <div className="pillar-head">
                <span>{pillar.name}</span>
                <span className="tabular-nums" style={{ color: 'var(--ink-soft)' }}>
                  {pillar.score}/{pillar.maxScore} ({pillar.percentage}%)
                </span>
              </div>
              <div className="pillar-track">
                <div
                  className="pillar-fill"
                  style={{
                    width: `${pillar.percentage}%`,
                    backgroundColor: pillar.color
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths & To Improve */}
      <div className="card">
        <h3 style={{ margin: '0 0 12px', fontSize: '1.1rem', color: 'var(--green-deep)' }}>
          Kekuatan Utama Kamu
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
          {scoreResult.strengths.map((item) => (
            <div
              key={item.id}
              style={{
                background: 'var(--bg-tint)',
                borderRadius: '14px',
                padding: '12px 14px'
              }}
            >
              <div style={{ fontWeight: 700, color: 'var(--green-deep)', fontSize: '0.9375rem' }}>
                {item.name} · <span className="tabular-nums">{item.percentage}%</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--ink)' }}>
                {item.strengthSummary}
              </div>
            </div>
          ))}
        </div>

        <h3 style={{ margin: '0 0 12px', fontSize: '1.1rem', color: 'var(--gia)' }}>
          Prioritas Perbaikan
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {scoreResult.improvements.map((item) => (
            <div
              key={item.id}
              style={{
                background: 'var(--gia-tint)',
                borderRadius: '14px',
                padding: '12px 14px'
              }}
            >
              <div style={{ fontWeight: 700, color: 'var(--gia)', fontSize: '0.9375rem', marginBottom: '4px' }}>
                {item.name} · <span className="tabular-nums">{item.percentage}%</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.84rem', color: 'var(--ink)' }}>
                {item.improveTips.slice(0, 2).map((tip, i) => (
                  <li key={i} style={{ marginBottom: '3px' }}>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* IG Story Share + Next Step (Connects directly to EnergyScreen!) */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <button
          type="button"
          className="btn-primary"
          onClick={() => goToScreen(SCREENS.ENERGY)}
        >
          <span>Lanjut: Kebutuhan Energi &amp; Kalori (BMR/TDEE)</span>
          <ArrowRight size={18} />
        </button>

        <button
          type="button"
          className="btn-secondary"
          disabled={exporting}
          onClick={handleDownloadStory}
        >
          {exporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
          <span>{exporting ? 'Menyiapkan Kartu Story...' : 'Simpan Kartu 9:16 (IG Story)'}</span>
        </button>

        {shareMessage && (
          <p
            role="status"
            style={{
              margin: '2px 0 0',
              fontSize: '0.82rem',
              fontWeight: 600,
              color: 'var(--green-deep)',
              textAlign: 'center'
            }}
          >
            {shareMessage}
          </p>
        )}

        <button type="button" className="btn-secondary" onClick={resetQuiz}>
          <RotateCcw size={15} />
          <span>Cek Ulang dari Awal</span>
        </button>
      </div>

      {/* Offscreen 9:16 ShareCard for html2canvas */}
      <ShareCard
        ref={shareCardRef}
        profile={profile}
        metrics={metrics}
        scoreResult={scoreResult}
      />
    </section>
  );
}
