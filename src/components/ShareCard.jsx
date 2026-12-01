// src/components/ShareCard.jsx
import React, { forwardRef } from 'react';

/**
 * Offscreen 9:16 (540x960) Story card captured by html2canvas.
 * Uses explicit hex colors so html2canvas renders identically across browsers.
 */
const ShareCard = forwardRef(function ShareCard({ profile, metrics, scoreResult }, ref) {
  const name = profile?.name?.trim() || 'Teman Healthy Go';
  const totalScore = scoreResult?.totalScore ?? 0;
  const tierLabel = scoreResult?.tier?.label || 'Skor BahaGIA';
  const pillarResults = scoreResult?.pillarResults || [];

  return (
    <div className="share-card-offscreen" aria-hidden="true">
      <div
        ref={ref}
        style={{
          width: '540px',
          height: '960px',
          backgroundColor: '#f7f2e7',
          color: '#22372b',
          fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
          padding: '44px 36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box'
        }}
      >
        {/* Top Brand */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                backgroundColor: '#1f5232',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: '"Baloo 2", system-ui, sans-serif',
                fontWeight: 800,
                fontSize: '20px'
              }}
            >
              HG
            </div>
            <div
              style={{
                fontFamily: '"Baloo 2", system-ui, sans-serif',
                fontSize: '26px',
                fontWeight: 800,
                color: '#1f5232'
              }}
            >
              Cek Skor Baha<span style={{ color: '#f0472d' }}>GIA</span>
            </div>
          </div>
          <div style={{ fontSize: '14px', fontWeight: 700, color: '#5a6e5f' }}>
            Healthy Go
          </div>
        </div>

        {/* Main Score Card */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '26px',
            padding: '32px 28px',
            boxShadow: '0 8px 28px rgba(31, 82, 50, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '14px'
          }}
        >
          <div style={{ fontSize: '16px', fontWeight: 600, color: '#5a6e5f' }}>
            Hasil Evaluasi Gaya Hidup Sehat — {name}
          </div>

          <div
            style={{
              width: '176px',
              height: '176px',
              borderRadius: '50%',
              border: '14px solid #22a05c',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '6px 0'
            }}
          >
            <div
              style={{
                fontFamily: '"Baloo 2", system-ui, sans-serif',
                fontSize: '64px',
                fontWeight: 800,
                lineHeight: 1,
                color: '#1f5232'
              }}
            >
              {totalScore}
            </div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#5a6e5f' }}>
              dari 100
            </div>
          </div>

          <div
            style={{
              fontFamily: '"Baloo 2", system-ui, sans-serif',
              fontSize: '28px',
              fontWeight: 800,
              color: '#1f5232'
            }}
          >
            {tierLabel}
          </div>

          {/* Key Body Metrics */}
          <div
            style={{
              width: '100%',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              marginTop: '8px'
            }}
          >
            <div
              style={{
                backgroundColor: '#f7f2e7',
                borderRadius: '14px',
                padding: '12px',
                textAlign: 'left'
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: 600, color: '#5a6e5f' }}>
                IMT Kemenkes RI
              </div>
              <div
                style={{
                  fontFamily: '"Baloo 2", system-ui, sans-serif',
                  fontSize: '22px',
                  fontWeight: 800,
                  color: '#1f5232'
                }}
              >
                {metrics?.imt || '-'} ({metrics?.category || '-'})
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#f7f2e7',
                borderRadius: '14px',
                padding: '12px',
                textAlign: 'left'
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: 600, color: '#5a6e5f' }}>
                Kebutuhan Kalori (TDEE)
              </div>
              <div
                style={{
                  fontFamily: '"Baloo 2", system-ui, sans-serif',
                  fontSize: '22px',
                  fontWeight: 800,
                  color: '#1f5232'
                }}
              >
                {metrics?.tdee ? `${metrics.tdee} kkal` : '-'}
              </div>
            </div>
          </div>
        </div>

        {/* 5 Pillars Summary */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '22px',
            padding: '24px 26px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}
        >
          <div
            style={{
              fontFamily: '"Baloo 2", system-ui, sans-serif',
              fontSize: '20px',
              fontWeight: 800,
              color: '#1f5232'
            }}
          >
            Rincian 5 Pilar BahaGIA
          </div>

          {pillarResults.map((p) => (
            <div key={p.id} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '14px',
                  fontWeight: 700
                }}
              >
                <span>{p.name}</span>
                <span>
                  {p.score}/{p.maxScore}
                </span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: '10px',
                  borderRadius: '999px',
                  backgroundColor: '#ece7db',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    width: `${p.percentage}%`,
                    height: '100%',
                    borderRadius: '999px',
                    backgroundColor: p.color
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div
          style={{
            textAlign: 'center',
            fontSize: '15px',
            fontWeight: 700,
            color: '#1f5232'
          }}
        >
          Cek skormu juga di Cek Skor BahaGIA · Healthy Go
        </div>
      </div>
    </div>
  );
});

export default ShareCard;
