// src/screens/ProgramScreen.jsx
import React from 'react';
import { ArrowLeft, ExternalLink, RotateCcw } from 'lucide-react';
import ResultFlowNav from '../components/ResultFlowNav';
import { SCREENS, useQuiz } from '../context/QuizContext';
import { buildProgramWhatsAppUrl, rankPrograms } from '../data/programs';

export default function ProgramScreen() {
  const { profile, metrics, scoreResult, goToScreen, resetQuiz } = useQuiz();
  const { recommended, all } = rankPrograms(profile, metrics, scoreResult);

  const userContext = {
    name: profile.name,
    totalScore: scoreResult.totalScore,
    tdee: metrics.tdee,
    imt: metrics.imt
  };

  return (
    <section className="screen" aria-label="Rekomendasi Program Healthy Go">
      <ResultFlowNav active={SCREENS.PROGRAM} />

      <div className="card">
        <p className="field-hint" style={{ margin: '0 0 4px', fontWeight: 700, color: 'var(--green)' }}>
          Rekomendasi Personal · Skor {scoreResult.totalScore}/100 · TDEE {metrics.tdee} kkal
        </p>
        <h2 className="card-title">Program Healthy Go yang Cocok untukmu</h2>
        <p className="card-subtitle">
          Berdasarkan IMT ({metrics.imt}), lingkar pinggang ({metrics.waistStatus.waistCm} cm),
          dan kebutuhan kalori harianmu, kami merekomendasikan pilihan menu berikut.
        </p>
      </div>

      {all.map((program) => {
        const isRecommended = program.id === recommended.id;
        const waUrl = buildProgramWhatsAppUrl(program, userContext);

        return (
          <article
            key={program.id}
            className={`program-card ${isRecommended ? 'recommended' : ''}`}
          >
            <div>
              {isRecommended && (
                <div className="program-kicker">Paling Sesuai untuk Profilmu</div>
              )}
              <h3 className="program-name">{program.name}</h3>
              <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--ink-soft)' }}>
                {program.tagline}
              </div>
              <div className="program-cal tabular-nums" style={{ marginTop: '4px' }}>
                Estimasi Kalori: {program.calorieRange}
              </div>
            </div>

            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ink)' }}>
              <strong>Cocok untuk:</strong> {program.bestFor}
            </p>

            <ul className="program-bullets">
              {program.bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-primary ${isRecommended ? 'btn-gia' : ''}`}
            >
              <span>Konsultasi {program.name} via WhatsApp</span>
              <ExternalLink size={16} />
            </a>
          </article>
        );
      })}

      <div className="card">
        <div className="btn-row">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => goToScreen(SCREENS.ENERGY)}
          >
            <ArrowLeft size={16} />
            <span>Kembali ke Energi</span>
          </button>
          <button type="button" className="btn-primary" onClick={resetQuiz}>
            <RotateCcw size={16} />
            <span>Mulai Cek Baru</span>
          </button>
        </div>
      </div>
    </section>
  );
}
