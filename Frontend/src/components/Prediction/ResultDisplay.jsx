// src/components/Prediction/ResultDisplay.jsx
import React from 'react';
import {
  FlashOn,
  TrackChanges,
  FactCheck,
  Lightbulb,
  Save
} from '@mui/icons-material';

const ResultDisplay = ({ prediction }) => {
  const { predictedScore, confidence, breakdown, factors } = prediction;

  const getScoreColor = (score) => {
    if (score >= 180) return 'var(--primary)'; // Green
    if (score >= 160) return 'var(--accent)';  // Gold/Amber
    return '#f87171'; // Red
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.1rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '16px' }}>
          AI Prediction Result
        </h3>
        <div style={{
          fontSize: '4.5rem',
          fontWeight: '900',
          color: getScoreColor(predictedScore),
          lineHeight: '1',
          textShadow: `0 0 30px ${getScoreColor(predictedScore)}44`
        }}>
          {predictedScore}
        </div>
        <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Projected Total Runs</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div className="glass-card" style={{ padding: '16px', textAlign: 'center', background: 'rgba(255,255,255,0.02)' }}>
          <TrackChanges style={{ color: 'var(--secondary)', marginBottom: '8px' }} />
          <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{confidence}%</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>AI Confidence</div>
        </div>
        <div className="glass-card" style={{ padding: '16px', textAlign: 'center', background: 'rgba(255,255,255,0.02)' }}>
          <FlashOn style={{ color: 'var(--accent)', marginBottom: '8px' }} />
          <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>+{prediction.additionalRuns || 24}</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Projected Finish</div>
        </div>
      </div>

      <div>
        <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', marginBottom: '16px' }}>
          <FactCheck style={{ color: 'var(--primary)', fontSize: '1.1rem' }} />
          Score Breakdown
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { label: 'Powerplay (1-6)', val: breakdown.powerplay, color: 'var(--primary)', phase: 6 },
            { label: 'Middle (7-15)', val: breakdown.middle, color: 'var(--secondary)', phase: 15 },
            { label: 'Death (16-20)', val: breakdown.death, color: 'var(--accent)', phase: 20 }
          ].filter(item => {
            // Hide Powerplay if match is beyond 6 overs
            if (item.phase === 6) return prediction.currentOvers <= 6;
            // Hide Middle overs if match is beyond 15 overs
            if (item.phase === 15) return prediction.currentOvers <= 15;
            // Always show Death overs
            return true;
          }).map((item, idx) => (
            <div key={idx} style={{ position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>{item.label}</span>
                <span style={{ fontWeight: 'bold' }}>{item.val} runs</span>
              </div>
              <div style={{ height: '6px', width: '100%', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${(item.val / predictedScore) * 100 * 2.5}%`, // Scaled for visual
                  background: item.color,
                  boxShadow: `0 0 10px ${item.color}44`
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', marginBottom: '16px' }}>
          <Lightbulb style={{ color: 'var(--accent)', fontSize: '1.1rem' }} />
          Strategic Insights
        </h4>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <li style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', gap: '10px' }}>
            <span style={{ color: 'var(--primary)' }}>•</span>
            Historical data suggests a high-scoring trend at this venue in late innings.
          </li>
          <li style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', gap: '10px' }}>
            <span style={{ color: 'var(--primary)' }}>•</span>
            Current run rate is slightly above par; wickets in hand are the key factor.
          </li>
        </ul>
      </div>

      <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', height: '50px' }}>
        <Save />
        Save Analysis
      </button>
    </div>
  );
};

export default ResultDisplay;