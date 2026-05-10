import React, { useState, useEffect } from 'react';
import { ShieldX, Phone, X, Clock, AlertOctagon } from 'lucide-react';
import type { RiskSignal } from '../../utils/riskScoring';
import { generateOTPMessage } from '../../utils/messageGenerator';
import './OTPModal.css';

interface Props {
  otp: string;
  signals: RiskSignal[];
  onClose: () => void;
  onProceed: () => void;
}

const COUNTDOWN = 12;

export const InterventionMode: React.FC<Props> = ({ otp, signals, onClose, onProceed }) => {
  const [timeLeft, setTimeLeft] = useState(COUNTDOWN);
  const [checks, setChecks] = useState({ self: false, noCall: false, verified: false });
  const [phase, setPhase] = useState<'warn' | 'otp'>('warn');
  const msg = generateOTPMessage('high', signals);
  const activeSignals = signals.filter(s => s.active);
  const allChecked = checks.self && checks.noCall && checks.verified;

  useEffect(() => {
    if (phase !== 'warn') return;
    if (timeLeft <= 0) return;
    const t = setTimeout(() => setTimeLeft(p => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, phase]);

  const toggleCheck = (key: keyof typeof checks) =>
    setChecks(prev => ({ ...prev, [key]: !prev[key] }));

  const hasCall = activeSignals.some(s => s.id === 'active_call');

  return (
    <div className="modal-overlay modal-overlay--intervention">
      <div className="modal-card modal-card--intervention" onClick={e => e.stopPropagation()}>
        {/* Scanline effect */}
        <div className="scanline" />

        {phase === 'warn' ? (
          <>
            <div className="intervention-header">
              <div className="intervention-icon">
                <ShieldX size={32}/>
              </div>
              <div>
                <h2 className="intervention-title">{msg.headline}</h2>
                <span className="badge badge-high">Fraud Intervention</span>
              </div>
            </div>

            {/* Active call alert */}
            {hasCall && (
              <div className="intervention-call-alert">
                <Phone size={16} fill="currentColor"/>
                <strong>You are currently on a call!</strong>
                <span>Hang up immediately before proceeding.</span>
              </div>
            )}

            {/* Active signals */}
            <div className="intervention-signals">
              {activeSignals.map(s => (
                <div key={s.id} className="intervention-signal">
                  <AlertOctagon size={12}/>
                  <span>{s.icon} {s.label}</span>
                </div>
              ))}
            </div>

            <p className="intervention-body">{msg.body}</p>
            {msg.warning && <div className="intervention-warning">{msg.warning}</div>}

            {/* Countdown */}
            <div className="intervention-countdown">
              <Clock size={14}/>
              <span>Please read carefully. Continue in <strong style={{ color: timeLeft <= 5 ? '#ef4444' : '#f59e0b' }}>{timeLeft}s</strong></span>
            </div>
            <div className="countdown-bar-track">
              <div
                className="countdown-bar-fill"
                style={{
                  width: `${(timeLeft / COUNTDOWN) * 100}%`,
                  transition: 'width 1s linear',
                  background: timeLeft <= 5
                    ? 'linear-gradient(90deg,#dc2626,#ef4444)'
                    : 'linear-gradient(90deg,#d97706,#f59e0b)'
                }}
              />
            </div>

            {/* Checkboxes */}
            <div className="intervention-checks">
              <label className={`intervention-check ${checks.self ? 'checked' : ''}`}>
                <input type="checkbox" checked={checks.self} onChange={() => toggleCheck('self')} id="int-self"/>
                <span>I initiated this transaction myself — no one forced or guided me.</span>
              </label>
              <label className={`intervention-check ${checks.noCall ? 'checked' : ''}`}>
                <input type="checkbox" checked={checks.noCall} onChange={() => toggleCheck('noCall')} id="int-call"/>
                <span>I am not currently on a call with anyone asking me to pay.</span>
              </label>
              <label className={`intervention-check ${checks.verified ? 'checked' : ''}`}>
                <input type="checkbox" checked={checks.verified} onChange={() => toggleCheck('verified')} id="int-verify"/>
                <span>I have verified the recipient's identity and the amount is correct.</span>
              </label>
            </div>

            <div className="intervention-actions">
              <button className="btn-abort" onClick={onClose}>
                <X size={15}/> Cancel Transaction
              </button>
              <button
                className="btn-proceed-intervention"
                disabled={!allChecked || timeLeft > 0}
                onClick={() => setPhase('otp')}
              >
                {timeLeft > 0 ? `Wait ${timeLeft}s…` : 'Show OTP Anyway'}
              </button>
            </div>
          </>
        ) : (
          <div className="intervention-otp-phase">
            <ShieldX size={24} className="text-high" style={{ color: 'var(--risk-high)' }}/>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13px', textAlign: 'center' }}>
              Proceeding against our recommendations. Your OTP:
            </p>
            <div className="otp-display otp-display--intervention">{otp}</div>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center' }}>
              Do NOT share this with anyone. Valid for 5 minutes.
            </p>
            <button className="btn-abort" onClick={onClose} style={{ width: '100%', marginTop: 8 }}>
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
