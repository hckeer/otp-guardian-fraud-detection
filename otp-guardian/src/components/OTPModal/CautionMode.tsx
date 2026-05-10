import React, { useState } from 'react';
import { AlertTriangle, X, CheckCircle2, ChevronRight } from 'lucide-react';
import type { RiskSignal } from '../../utils/riskScoring';
import { generateOTPMessage } from '../../utils/messageGenerator';
import './OTPModal.css';

interface Props {
  otp: string;
  signals: RiskSignal[];
  onClose: () => void;
  onProceed: () => void;
}

export const CautionMode: React.FC<Props> = ({ otp, signals, onClose, onProceed }) => {
  const [confirmed, setConfirmed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const msg = generateOTPMessage('mid', signals);
  const activeSignals = signals.filter(s => s.active);

  return (
    <div className="modal-overlay">
      <div className="modal-card modal-card--caution" onClick={e => e.stopPropagation()}>
        <div className="caution-stripe" />
        <button className="modal-close modal-close--dark" onClick={onClose}><X size={16}/></button>

        <div className="caution-header">
          <div className="caution-icon-wrap">
            <AlertTriangle size={24} />
          </div>
          <div>
            <h2 className="caution-title">{msg.headline}</h2>
            <span className="badge badge-mid">Caution Mode</span>
          </div>
        </div>

        {activeSignals.length > 0 && (
          <div className="caution-signals">
            {activeSignals.map(s => (
              <div key={s.id} className="caution-signal-chip">
                <span>{s.icon}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        )}

        <p className="caution-body">{msg.body}</p>
        {msg.warning && <div className="caution-warning"><AlertTriangle size={13}/>{msg.warning}</div>}

        {!revealed ? (
          <button className="caution-btn-reveal" onClick={() => setRevealed(true)}>
            Show My OTP
          </button>
        ) : (
          <>
            <div className="otp-display otp-display--caution">{otp}</div>
            <label className="caution-checkbox">
              <input type="checkbox" checked={confirmed} onChange={e => setConfirmed(e.target.checked)} id="caution-confirm"/>
              <span>I initiated this transaction myself and was not asked by anyone to do it.</span>
            </label>
            <button
              className="caution-btn-proceed"
              disabled={!confirmed}
              onClick={onProceed}
            >
              <CheckCircle2 size={16}/>
              Proceed with Transaction
              <ChevronRight size={16}/>
            </button>
          </>
        )}
      </div>
    </div>
  );
};
