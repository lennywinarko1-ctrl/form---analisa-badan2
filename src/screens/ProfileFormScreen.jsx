// src/screens/ProfileFormScreen.jsx
import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SCREENS, useQuiz } from '../context/QuizContext';
import { ACTIVITY_LEVELS, GOALS } from '../utils/calculations';

export default function ProfileFormScreen() {
  const { profile, updateProfile, goToScreen } = useQuiz();
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    updateProfile({ [field]: value });
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!profile.name.trim()) {
      nextErrors.name = 'Nama panggilan wajib diisi.';
    }
    const age = Number(profile.age);
    if (!age || age < 13 || age > 95) {
      nextErrors.age = 'Masukkan usia antara 13–95 tahun.';
    }
    const weight = Number(profile.weightKg);
    if (!weight || weight < 25 || weight > 250) {
      nextErrors.weightKg = 'Masukkan berat badan antara 25–250 kg.';
    }
    const height = Number(profile.heightCm);
    if (!height || height < 100 || height > 230) {
      nextErrors.heightCm = 'Masukkan tinggi badan antara 100–230 cm.';
    }
    const waist = Number(profile.waistCm);
    if (!waist || waist < 40 || waist > 180) {
      nextErrors.waistCm = 'Masukkan lingkar pinggang antara 40–180 cm.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      goToScreen(SCREENS.SNAPSHOT);
    }
  };

  return (
    <section className="screen" aria-label="Formulir Profil Kesehatan">
      <div className="card">
        <p className="field-hint" style={{ margin: '0 0 4px', fontWeight: 700, color: 'var(--green)' }}>
          Langkah 1 dari 3 · Data Tubuh
        </p>
        <h2 className="card-title">Kenalan Singkat Dulu, Yuk!</h2>
        <p className="card-subtitle" style={{ marginBottom: '20px' }}>
          Data ini digunakan untuk menghitung IMT Kemenkes RI, risiko lingkar pinggang, dan
          kebutuhan kalori BMR/TDEE pribadimu.
        </p>

        <form className="form-grid" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="profile-name" className="field-label">
              Nama Panggilan
            </label>
            <input
              id="profile-name"
              type="text"
              className={`field-input ${errors.name ? 'has-error' : ''}`}
              placeholder="Contoh: Dina"
              value={profile.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="field">
            <span className="field-label">Jenis Kelamin</span>
            <div className="segment-group" role="group" aria-label="Jenis Kelamin">
              <button
                type="button"
                className={`segment-btn ${profile.gender === 'female' ? 'active' : ''}`}
                onClick={() => handleChange('gender', 'female')}
              >
                Perempuan
              </button>
              <button
                type="button"
                className={`segment-btn ${profile.gender === 'male' ? 'active' : ''}`}
                onClick={() => handleChange('gender', 'male')}
              >
                Laki-laki
              </button>
            </div>
          </div>

          <div className="form-row-2">
            <div className="field">
              <label htmlFor="profile-age" className="field-label">
                Usia <span className="field-hint">tahun</span>
              </label>
              <input
                id="profile-age"
                type="number"
                inputMode="numeric"
                min={13}
                max={95}
                className={`field-input tabular-nums ${errors.age ? 'has-error' : ''}`}
                placeholder="28"
                value={profile.age}
                onChange={(e) => handleChange('age', e.target.value)}
              />
              {errors.age && <span className="field-error">{errors.age}</span>}
            </div>

            <div className="field">
              <label htmlFor="profile-weight" className="field-label">
                Berat Badan <span className="field-hint">kg</span>
              </label>
              <input
                id="profile-weight"
                type="number"
                inputMode="decimal"
                step="0.1"
                min={25}
                max={250}
                className={`field-input tabular-nums ${errors.weightKg ? 'has-error' : ''}`}
                placeholder="62"
                value={profile.weightKg}
                onChange={(e) => handleChange('weightKg', e.target.value)}
              />
              {errors.weightKg && <span className="field-error">{errors.weightKg}</span>}
            </div>
          </div>

          <div className="form-row-2">
            <div className="field">
              <label htmlFor="profile-height" className="field-label">
                Tinggi Badan <span className="field-hint">cm</span>
              </label>
              <input
                id="profile-height"
                type="number"
                inputMode="numeric"
                min={100}
                max={230}
                className={`field-input tabular-nums ${errors.heightCm ? 'has-error' : ''}`}
                placeholder="165"
                value={profile.heightCm}
                onChange={(e) => handleChange('heightCm', e.target.value)}
              />
              {errors.heightCm && <span className="field-error">{errors.heightCm}</span>}
            </div>

            <div className="field">
              <label htmlFor="profile-waist" className="field-label">
                Lingkar Pinggang <span className="field-hint">cm</span>
              </label>
              <input
                id="profile-waist"
                type="number"
                inputMode="numeric"
                min={40}
                max={180}
                className={`field-input tabular-nums ${errors.waistCm ? 'has-error' : ''}`}
                placeholder="78"
                value={profile.waistCm}
                onChange={(e) => handleChange('waistCm', e.target.value)}
              />
              {errors.waistCm && <span className="field-error">{errors.waistCm}</span>}
            </div>
          </div>
          <span className="field-hint" style={{ marginTop: '-10px' }}>
            Tip ukur lingkar pinggang: lingkarkan meteran sejajar pusar saat perut rileks.
          </span>

          <div className="field">
            <label htmlFor="profile-activity" className="field-label">
              Aktivitas Fisik Harian
            </label>
            <select
              id="profile-activity"
              className="field-select"
              value={profile.activityLevel}
              onChange={(e) => handleChange('activityLevel', e.target.value)}
            >
              {ACTIVITY_LEVELS.map((lvl) => (
                <option key={lvl.id} value={lvl.id}>
                  {lvl.label} — {lvl.desc}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="profile-goal" className="field-label">
              Fokus Utama Saat Ini
            </label>
            <select
              id="profile-goal"
              className="field-select"
              value={profile.goal}
              onChange={(e) => handleChange('goal', e.target.value)}
            >
              {GOALS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>

          <div className="btn-row" style={{ marginTop: '6px' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => goToScreen(SCREENS.LANDING)}
            >
              <ArrowLeft size={16} />
              <span>Kembali</span>
            </button>
            <button type="submit" className="btn-primary">
              <span>Lihat Snapshot Tubuh</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
