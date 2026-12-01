// src/components/ProgressBar.jsx
import React from 'react';

export default function ProgressBar({ current, total, pillarName }) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="progress-wrap" role="region" aria-label="Progres kuis">
      <div className="progress-meta">
        <span className="progress-pillar-name">{pillarName}</span>
        <span className="tabular-nums">
          Pertanyaan {current} dari {total}
        </span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
