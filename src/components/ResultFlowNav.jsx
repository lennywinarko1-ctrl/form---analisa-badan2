// src/components/ResultFlowNav.jsx
import React from 'react';
import { SCREENS, useQuiz } from '../context/QuizContext';

export default function ResultFlowNav({ active }) {
  const { goToScreen } = useQuiz();

  const steps = [
    { id: SCREENS.RESULT, label: '1. Skor BahaGIA' },
    { id: SCREENS.ENERGY, label: '2. Energi & TDEE' },
    { id: SCREENS.PROGRAM, label: '3. Program' }
  ];

  return (
    <nav className="flow-steps" aria-label="Tahap Hasil Evaluasi">
      {steps.map((step, idx) => (
        <React.Fragment key={step.id}>
          {idx > 0 && <span aria-hidden="true">·</span>}
          <button
            type="button"
            className={`flow-step-btn ${active === step.id ? 'active' : ''}`}
            onClick={() => goToScreen(step.id)}
          >
            {step.label}
          </button>
        </React.Fragment>
      ))}
    </nav>
  );
}
