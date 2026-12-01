// src/components/ScoreRing.jsx
import React, { useEffect, useState } from 'react';

export default function ScoreRing({ score = 0, tone = 'good', size = 176 }) {
  const [displayScore, setDisplayScore] = useState(0);
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const clamped = Math.min(100, Math.max(0, Number(score) || 0));
    const timer = setTimeout(() => setDisplayScore(clamped), 60);
    return () => clearTimeout(timer);
  }, [score]);

  const offset = circumference - (displayScore / 100) * circumference;

  const strokeColor =
    tone === 'risk'
      ? '#f0472d'
      : tone === 'warn'
        ? '#d98218'
        : '#22a05c';

  return (
    <div className="score-ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(34, 55, 43, 0.1)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{
            transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        />
      </svg>
      <div className="score-ring-center">
        <span className="score-ring-number tabular-nums">{displayScore}</span>
        <span className="score-ring-max">dari 100</span>
      </div>
    </div>
  );
}
