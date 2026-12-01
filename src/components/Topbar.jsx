// src/components/Topbar.jsx
import React from 'react';
import { RotateCcw } from 'lucide-react';
import { SCREENS, useQuiz } from '../context/QuizContext';

export default function Topbar() {
  const { screen, hasSavedProgress, goToScreen, resetQuiz } = useQuiz();

  return (
    <header className="topbar">
      <button
        type="button"
        className="topbar-brand"
        onClick={() => goToScreen(SCREENS.LANDING)}
        aria-label="Kembali ke beranda Cek Skor BahaGIA"
      >
        <span className="topbar-logo-mark" aria-hidden="true">
          HG
        </span>
        <span>
          Skor Baha<span className="topbar-brand-accent">GIA</span>
        </span>
      </button>

      <div className="topbar-actions">
        {hasSavedProgress && screen !== SCREENS.LANDING && (
          <button
            type="button"
            className="topbar-btn"
            onClick={resetQuiz}
            title="Mulai ulang penilaian dari awal"
          >
            <RotateCcw size={15} />
            <span>Ulangi</span>
          </button>
        )}
      </div>
    </header>
  );
}
