// src/components/PlateVisual.jsx
import React from 'react';

/**
 * Custom inline SVG Isi Piringku / meal composition illustrations
 * so plate questions load instantaneously with zero external image dependencies.
 */
export default function PlateVisual({ plateType }) {
  if (plateType === 'balanced') {
    return (
      <svg width="92" height="92" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="#ffffff" stroke="#d5dfd7" strokeWidth="3" />
        {/* Left half: Sayur & Buah */}
        <path d="M50 8 A42 42 0 0 0 50 92 Z" fill="#3e8e55" opacity="0.9" />
        {/* Top-right quarter: Protein */}
        <path d="M50 8 A42 42 0 0 1 92 50 L50 50 Z" fill="#f0472d" opacity="0.85" />
        {/* Bottom-right quarter: Karbohidrat */}
        <path d="M50 50 L92 50 A42 42 0 0 1 50 92 Z" fill="#e9b44c" opacity="0.9" />
        <line x1="50" y1="8" x2="50" y2="92" stroke="#ffffff" strokeWidth="2.5" />
        <line x1="50" y1="50" x2="92" y2="50" stroke="#ffffff" strokeWidth="2.5" />
        <text x="29" y="53" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">
          Sayur
        </text>
        <text x="69" y="36" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700">
          Lauk
        </text>
        <text x="69" y="70" textAnchor="middle" fill="#22372b" fontSize="8.5" fontWeight="700">
          Karbo
        </text>
      </svg>
    );
  }

  if (plateType === 'light_dinner') {
    return (
      <svg width="92" height="92" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="#ffffff" stroke="#d5dfd7" strokeWidth="3" />
        <path d="M50 10 A40 40 0 0 0 50 90 Z" fill="#22a05c" opacity="0.9" />
        <path d="M50 10 A40 40 0 0 1 88 60 L50 50 Z" fill="#ef6b5d" opacity="0.88" />
        <path d="M50 50 L88 60 A40 40 0 0 1 50 90 Z" fill="#f1d382" opacity="0.9" />
        <line x1="50" y1="10" x2="50" y2="90" stroke="#ffffff" strokeWidth="2.5" />
        <line x1="50" y1="50" x2="88" y2="60" stroke="#ffffff" strokeWidth="2.5" />
        <text x="30" y="53" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">
          Sayur
        </text>
        <text x="69" y="38" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700">
          Protein
        </text>
        <text x="67" y="75" textAnchor="middle" fill="#22372b" fontSize="7.5" fontWeight="700">
          Karbo
        </text>
      </svg>
    );
  }

  if (plateType === 'carb_heavy') {
    return (
      <svg width="92" height="92" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="#ffffff" stroke="#d5dfd7" strokeWidth="3" />
        {/* Left half: Karbohidrat */}
        <path d="M50 8 A42 42 0 0 0 50 92 Z" fill="#e9b44c" opacity="0.95" />
        {/* Top-right: Protein */}
        <path d="M50 8 A42 42 0 0 1 92 50 L50 50 Z" fill="#f0472d" opacity="0.85" />
        {/* Bottom-right: Sayur */}
        <path d="M50 50 L92 50 A42 42 0 0 1 50 92 Z" fill="#3e8e55" opacity="0.88" />
        <line x1="50" y1="8" x2="50" y2="92" stroke="#ffffff" strokeWidth="2.5" />
        <line x1="50" y1="50" x2="92" y2="50" stroke="#ffffff" strokeWidth="2.5" />
        <text x="29" y="53" textAnchor="middle" fill="#22372b" fontSize="9.5" fontWeight="700">
          Karbo
        </text>
        <text x="69" y="36" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700">
          Lauk
        </text>
        <text x="69" y="70" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700">
          Sayur
        </text>
      </svg>
    );
  }

  if (plateType === 'fried_minimal_veg') {
    return (
      <svg width="92" height="92" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="#ffffff" stroke="#d5dfd7" strokeWidth="3" />
        <path d="M50 8 A42 42 0 1 0 84 74 L50 50 Z" fill="#e5a93b" opacity="0.92" />
        <path d="M50 8 A42 42 0 0 1 84 74 L50 50 Z" fill="#d9534f" opacity="0.9" />
        <line x1="50" y1="8" x2="50" y2="50" stroke="#ffffff" strokeWidth="2.5" />
        <line x1="50" y1="50" x2="84" y2="74" stroke="#ffffff" strokeWidth="2.5" />
        <text x="32" y="56" textAnchor="middle" fill="#22372b" fontSize="9" fontWeight="700">
          Nasi/Mie
        </text>
        <text x="72" y="42" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="700">
          Gorengan
        </text>
      </svg>
    );
  }

  // snack_fastfood
  return (
    <svg width="92" height="92" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#fff5f3" stroke="#f2c4bc" strokeWidth="3" />
      <rect x="24" y="34" width="52" height="12" rx="6" fill="#e8a146" />
      <rect x="22" y="48" width="56" height="9" rx="4" fill="#a8432b" />
      <rect x="24" y="59" width="52" height="10" rx="5" fill="#e8a146" />
      <text x="50" y="25" textAnchor="middle" fill="#f0472d" fontSize="8" fontWeight="700">
        Cepat Saji
      </text>
    </svg>
  );
}
