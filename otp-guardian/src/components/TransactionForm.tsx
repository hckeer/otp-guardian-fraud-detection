import React, { useState } from 'react';
import { SendHorizontal, Smartphone, User, IndianRupee, ScanLine, Phone, Shield } from 'lucide-react';
import type { RiskScore } from '../utils/riskScoring';
import './TransactionForm.css';

interface Props {
  amount: string;
  payee: string;
  note: string;
  activeCall: boolean;
  deviceRooted: boolean;
  riskScore: RiskScore;
  onAmountChange: (v: string) => void;
  onPayeeChange: (v: string) => void;
  onNoteChange: (v: string) => void;
  onActiveCallToggle: (v: boolean) => void;
  onDeviceRootedToggle: (v: boolean) => void;
  onSendOTP: () => void;
  onKeyPress: () => void;
}

const SCENARIOS = [
  { label: '✅ Safe Transfer', amount: '500', payee: 'Mom', note: 'Grocery money', call: false, rooted: false },
  { label: '⚠️ Suspicious', amount: '15000', payee: 'Stranger123', note: 'Urgent payment', call: false, rooted: false },
  { label: '🚨 High Fraud Risk', amount: '25000', payee: 'unknown_acc', note: 'Investment returns', call: true, rooted: true },
];

export const TransactionForm: React.FC<Props> = ({
  amount, payee, note, activeCall, deviceRooted, riskScore,
  onAmountChange, onPayeeChange, onNoteChange,
  onActiveCallToggle, onDeviceRootedToggle,
  onSendOTP, onKeyPress
}) => {
  const [upiId] = useState('user@okaxis');
  const [activeScenario, setActiveScenario] = useState<number | null>(null);

  const applyScenario = (i: number) => {
    const s = SCENARIOS[i];
    onAmountChange(s.amount);
    onPayeeChange(s.payee);
    onNoteChange(s.note);
    onActiveCallToggle(s.call);
    onDeviceRootedToggle(s.rooted);
    setActiveScenario(i);
  };

  const levelColor = { low: 'var(--risk-low)', mid: 'var(--risk-mid)', high: 'var(--risk-high)' }[riskScore.level];

  return (
    <div className="txn-form glass">
      {/* Header */}
      <div className="txn-form__header">
        <div className="txn-form__bank-logo">
          <Smartphone size={18}/>
        </div>
        <div>
          <div className="txn-form__bank-name">SecureBank UPI</div>
          <div className="txn-form__upi">{upiId}</div>
        </div>
        <div className="txn-form__balance">
          <span className="balance-label">Balance</span>
          <span className="balance-val">₹1,24,550</span>
        </div>
      </div>

      {/* Scenario presets */}
      <div className="scenario-section">
        <span className="scenario-label"><ScanLine size={12}/> Test Scenarios</span>
        <div className="scenario-chips">
          {SCENARIOS.map((s, i) => (
            <button
              key={i}
              className={`scenario-chip ${activeScenario === i ? 'scenario-chip--active' : ''}`}
              onClick={() => applyScenario(i)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Form */}
      <div className="form-fields">
        <div className="form-group">
          <label htmlFor="payee-input"><User size={14}/> Pay To</label>
          <input
            id="payee-input"
            type="text"
            placeholder="UPI ID or name (e.g. priya@okaxis)"
            value={payee}
            onChange={e => { onPayeeChange(e.target.value); onKeyPress(); }}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount-input"><IndianRupee size={14}/> Amount</label>
          <div className="input-with-prefix">
            <span className="input-prefix">₹</span>
            <input
              id="amount-input"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={e => { onAmountChange(e.target.value); onKeyPress(); }}
              className="form-input form-input--amount"
            />
          </div>
          {parseFloat(amount) >= 10000 && (
            <span className="input-hint input-hint--warn">⚠️ High value transaction (≥ ₹10,000)</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="note-input">Note (optional)</label>
          <input
            id="note-input"
            type="text"
            placeholder="What's this for?"
            value={note}
            onChange={e => onNoteChange(e.target.value)}
            className="form-input"
          />
        </div>

        {/* Environment toggles */}
        <div className="env-section">
          <span className="env-label"><Shield size={12}/> Environment Context</span>
          <div className="env-toggles">
            <label className={`env-toggle ${activeCall ? 'env-toggle--on' : ''}`} htmlFor="call-toggle">
              <div className="env-toggle-left">
                <Phone size={14}/>
                <div>
                  <span>Active Phone Call</span>
                  <small>Simulate ongoing call</small>
                </div>
              </div>
              <div className={`toggle-switch ${activeCall ? 'toggle-switch--on' : ''}`}>
                <input
                  id="call-toggle"
                  type="checkbox"
                  checked={activeCall}
                  onChange={e => onActiveCallToggle(e.target.checked)}
                  style={{ display: 'none' }}
                />
                <div className="toggle-thumb" />
              </div>
            </label>

            <label className={`env-toggle ${deviceRooted ? 'env-toggle--on' : ''}`} htmlFor="device-toggle">
              <div className="env-toggle-left">
                <span style={{ fontSize: 14 }}>📱</span>
                <div>
                  <span>Low Device Integrity</span>
                  <small>Rooted / compromised device</small>
                </div>
              </div>
              <div className={`toggle-switch ${deviceRooted ? 'toggle-switch--on' : ''}`}>
                <input
                  id="device-toggle"
                  type="checkbox"
                  checked={deviceRooted}
                  onChange={e => onDeviceRootedToggle(e.target.checked)}
                  style={{ display: 'none' }}
                />
                <div className="toggle-thumb" />
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* Risk indicator inline */}
      <div className="inline-risk" style={{ borderColor: `${levelColor}30` }}>
        <span style={{ color: levelColor, fontWeight: 600, fontSize: 13 }}>
          Risk Score: {riskScore.score}/100
        </span>
        <span className={`badge badge-${riskScore.level}`}>
          {riskScore.level.toUpperCase()} RISK
        </span>
      </div>

      <button
        className={`send-otp-btn send-otp-btn--${riskScore.level}`}
        onClick={onSendOTP}
        id="send-otp-btn"
      >
        <SendHorizontal size={18}/>
        Send OTP & Pay ₹{parseFloat(amount || '0').toLocaleString('en-IN')}
      </button>

      <p className="form-footer">
        🔒 256-bit encrypted · Secured by OTP Guardian Risk Engine
      </p>
    </div>
  );
};
