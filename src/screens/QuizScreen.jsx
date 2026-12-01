// src/screens/QuizScreen.jsx
import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import PlateVisual from '../components/PlateVisual';
import ProgressBar from '../components/ProgressBar';
import { SCREENS, useQuiz } from '../context/QuizContext';
import { PILLAR_MAP } from '../data/pillars';
import { QUESTIONS } from '../data/questions';

export default function QuizScreen() {
  const {
    answers,
    currentQuestionIndex,
    setAnswer,
    setCurrentQuestionIndex,
    completeQuiz,
    goToScreen
  } = useQuiz();

  const advanceTimerRef = useRef(null);
  const question = QUESTIONS[currentQuestionIndex] || QUESTIONS[0];
  const pillar = PILLAR_MAP[question.pillarId];
  const selectedIndex = answers[question.id];
  const isFirst = currentQuestionIndex === 0;
  const isLast = currentQuestionIndex === QUESTIONS.length - 1;
  const allAnswered = QUESTIONS.every((q) => typeof answers[q.id] === 'number');

  const handleSelect = (optionIdx) => {
    setAnswer(question.id, optionIdx);

    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
    }

    // Smooth auto-advance for non-last questions unless user wants to change
    if (!isLast) {
      advanceTimerRef.current = setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      }, 220);
    }
  };

  const handleBack = () => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
    }
    if (isFirst) {
      goToScreen(SCREENS.SNAPSHOT);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleNext = () => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
    }
    if (!isLast) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else if (allAnswered) {
      completeQuiz();
    } else {
      // Jump to first unanswered question if any
      const missingIdx = QUESTIONS.findIndex((q) => typeof answers[q.id] !== 'number');
      if (missingIdx >= 0) {
        setCurrentQuestionIndex(missingIdx);
      }
    }
  };

  const isPlateQuestion = question.type === 'plate';

  return (
    <section className="screen" aria-label="Pertanyaan Cek Skor BahaGIA">
      <div className="card">
        <ProgressBar
          current={currentQuestionIndex + 1}
          total={QUESTIONS.length}
          pillarName={pillar?.name || 'Evaluasi'}
        />

        <div style={{ marginTop: '20px' }}>
          <h2 className="quiz-question-title">{question.text}</h2>
          {question.helper && <p className="quiz-question-sub">{question.helper}</p>}

          <div
            className={isPlateQuestion ? 'options-grid-plate' : 'options-list'}
            role="radiogroup"
            aria-label={question.text}
          >
            {question.options.map((opt, idx) => {
              const isSelected = selectedIndex === idx;
              return (
                <button
                  key={`${question.id}-${idx}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`option-card ${isPlateQuestion ? 'option-plate-card' : ''} ${
                    isSelected ? 'selected' : ''
                  }`}
                  onClick={() => handleSelect(idx)}
                >
                  {isPlateQuestion && opt.plateType && (
                    <PlateVisual plateType={opt.plateType} />
                  )}
                  <span style={{ flex: 1 }}>{opt.label}</span>
                  {!isPlateQuestion && <span className="option-radio" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="btn-row" style={{ marginTop: '22px' }}>
          <button type="button" className="btn-secondary" onClick={handleBack}>
            <ArrowLeft size={16} />
            <span>{isFirst ? 'Snapshot' : 'Sebelumnya'}</span>
          </button>

          {isLast ? (
            <button
              type="button"
              className="btn-primary btn-gia"
              disabled={typeof selectedIndex !== 'number'}
              onClick={handleNext}
            >
              <Check size={18} />
              <span>
                {allAnswered ? 'Lihat Skor BahaGIA' : 'Lengkapi Pertanyaan Kosong'}
              </span>
            </button>
          ) : (
            <button
              type="button"
              className="btn-primary"
              disabled={typeof selectedIndex !== 'number'}
              onClick={handleNext}
            >
              <span>Berikutnya</span>
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
