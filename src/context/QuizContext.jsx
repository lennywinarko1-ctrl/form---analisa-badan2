// src/context/QuizContext.jsx
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { QUESTIONS } from '../data/questions';
import { computeAllMetrics } from '../utils/calculations';
import { calculateScore } from '../utils/scoring';

const STORAGE_KEY = 'bahagia_score_state_v1';

export const SCREENS = {
  LANDING: 'landing',
  PROFILE: 'profile',
  SNAPSHOT: 'snapshot',
  QUIZ: 'quiz',
  RESULT: 'result',
  ENERGY: 'energy',
  PROGRAM: 'program'
};

const DEFAULT_PROFILE = {
  name: '',
  gender: 'female',
  age: '',
  weightKg: '',
  heightCm: '',
  waistCm: '',
  activityLevel: 'light',
  goal: 'maintain'
};

const DEFAULT_STATE = {
  screen: SCREENS.LANDING,
  profile: DEFAULT_PROFILE,
  answers: {},
  currentQuestionIndex: 0,
  completedAt: null
};

function loadInitialState() {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    const validScreens = Object.values(SCREENS);
    const screen = validScreens.includes(parsed.screen) ? parsed.screen : SCREENS.LANDING;
    const maxIdx = Math.max(0, QUESTIONS.length - 1);
    const idx =
      typeof parsed.currentQuestionIndex === 'number'
        ? Math.min(maxIdx, Math.max(0, parsed.currentQuestionIndex))
        : 0;

    return {
      screen,
      profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) },
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      currentQuestionIndex: idx,
      completedAt: parsed.completedAt || null
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const QuizContext = createContext(null);

export function QuizProvider({ children }) {
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota / private mode storage failures
    }
  }, [state]);

  const metrics = useMemo(() => computeAllMetrics(state.profile), [state.profile]);
  const scoreResult = useMemo(() => calculateScore(state.answers), [state.answers]);

  const isProfileComplete = Boolean(
    state.profile.name.trim() &&
      Number(state.profile.age) > 0 &&
      Number(state.profile.weightKg) > 0 &&
      Number(state.profile.heightCm) > 0 &&
      Number(state.profile.waistCm) > 0
  );

  const hasSavedProgress = Boolean(
    isProfileComplete || Object.keys(state.answers).length > 0
  );

  const goToScreen = (nextScreen) => {
    setState((prev) => ({ ...prev, screen: nextScreen }));
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const updateProfile = (patch) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch }
    }));
  };

  const setAnswer = (questionId, optionIndex) => {
    setState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: optionIndex
      }
    }));
  };

  const setCurrentQuestionIndex = (index) => {
    const clamped = Math.min(QUESTIONS.length - 1, Math.max(0, index));
    setState((prev) => ({
      ...prev,
      currentQuestionIndex: clamped
    }));
  };

  const completeQuiz = () => {
    setState((prev) => ({
      ...prev,
      screen: SCREENS.RESULT,
      completedAt: new Date().toISOString()
    }));
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const resetQuiz = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setState(DEFAULT_STATE);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const value = {
    screen: state.screen,
    profile: state.profile,
    answers: state.answers,
    currentQuestionIndex: state.currentQuestionIndex,
    completedAt: state.completedAt,
    metrics,
    scoreResult,
    isProfileComplete,
    hasSavedProgress,
    goToScreen,
    updateProfile,
    setAnswer,
    setCurrentQuestionIndex,
    completeQuiz,
    resetQuiz
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) {
    throw new Error('useQuiz must be used within QuizProvider');
  }
  return ctx;
}
