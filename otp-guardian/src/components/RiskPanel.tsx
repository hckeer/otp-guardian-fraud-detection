import React from 'react';
import { Shield, ShieldCheck, ShieldAlert, ShieldX, TrendingUp } from 'lucide-react';
import type { RiskScore } from '../utils/riskScoring';
import './RiskPanel.css';

interface Props {
  riskScore: RiskScore;
}

const levelConfig = {
  low:  { label: 'Low Risk',  color: 'var(--risk-low)',  Icon: ShieldCheck, barClass: 'bar-low',  textClass: 'text-low' },
  mid:  { label: 'Med Risk',  color: 'var(--risk-mid)',  Icon: ShieldAlert, barClass: 'bar-mid',  textClass: 'text-mid' },
  high: { label: 'High Risk', color: 'var(--risk-high)', Icon: ShieldX,     barClass: 'bar-high', textClass: 'text-high' },
};

export const RiskPanel: React.FC<Props> = ({ riskScore }) => {
  const cfg = levelConfig[riskScore.level];
  const { Icon } = cfg;
  const activeCount = riskScore.signals.filter(s => s.active).length;

  return (
    <div className="risk-panel glass">
      <div className="risk-panel__header">
        <div className="risk-panel__title">
          <Shield size={15} />
          <span>Risk Engine</span>
        </div>
        <span className="risk-panel__realtime">
          <span className="dot-live" />
          LIVE
        </span>
      </div>

      {/* Score Meter */}
      <div className="score-meter">
        <div className={`score-icon score-icon--${riskScore.level}`}>
          <Icon size={28} />
        </div>
        <div className="score-info">
          <span className={`score-value ${cfg.textClass}`}>{riskScore.score}</span>
          <span className="score-label">{cfg.label}</span>
        </div>
        <div className="score-arc">
          <svg viewBox="0 0 80 80" width="80" height="80">
            <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
            <circle
              cx="40" cy="40" r="32" fill="none"
              stroke={cfg.color} strokeWidth="6"
              strokeDasharray={`${(riskScore.score / 100) * 201} 201`}
              strokeLinecap="round"
              style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dasharray 0.5s ease' }}
            />
          </svg>
          <span className="score-arc-val" style={{ color: cfg.color }}>{riskScore.score}</span>
        </div>
      </div>

      {/* Bar */}
      <div className="score-bar-wrap">
        <div className="score-bar-track">
          <div
            className={`score-bar-fill ${cfg.barClass}`}
            style={{ width: `${riskScore.score}%` }}
          />
        </div>
        <div className="score-bar-labels">
          <span>Safe</span><span>Danger</span>
        </div>
      </div>

      {/* Signals */}
      <div className="signals-header">
        <TrendingUp size={13} />
        <span>Detection Signals</span>
        {activeCount > 0 && <span className={`badge badge-${riskScore.level}`}>{activeCount} active</span>}
      </div>
      <ul className="signals-list">
        {riskScore.signals.map(sig => (
          <li key={sig.id} className={`signal-item ${sig.active ? 'signal-item--active' : ''}`}>
            <span className="signal-icon">{sig.icon}</span>
            <div className="signal-text">
              <span className="signal-label">{sig.label}</span>
              {sig.active && <span className="signal-desc">{sig.description}</span>}
            </div>
            <span className={`signal-dot ${sig.active ? 'signal-dot--on' : ''}`} />
          </li>
        ))}
      </ul>
    </div>
  );
};
