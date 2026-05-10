import React, { useState, useCallback } from 'react';
import { Shield, Zap } from 'lucide-react';
import { TransactionForm } from './components/TransactionForm';
import { RiskPanel } from './components/RiskPanel';
import { CallDetectionBanner } from './components/CallDetectionBanner';
import { StealthMode } from './components/OTPModal/StealthMode';
import { CautionMode } from './components/OTPModal/CautionMode';
import { InterventionMode } from './components/OTPModal/InterventionMode';
import { useRiskEngine } from './hooks/useRiskEngine';
import './App.css';

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export default function App() {
  const [amount, setAmount] = useState('');
  const [payee, setPayee] = useState('');
  const [note, setNote] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [otp, setOtp] = useState('');
  const [txnSuccess, setTxnSuccess] = useState(false);

  const {
    signals, riskScore,
    activeCall, setActiveCall,
    deviceRooted, setDeviceRooted,
    onKeyPress,
  } = useRiskEngine(amount, payee);

  const handleSendOTP = useCallback(() => {
    setOtp(generateOTP());
    setShowModal(true);
    setTxnSuccess(false);
  }, []);

  const handleClose = useCallback(() => {
    setShowModal(false);
  }, []);

  const handleProceed = useCallback(() => {
    setShowModal(false);
    setTxnSuccess(true);
  }, []);

  return (
    <div className="app">
      <CallDetectionBanner active={activeCall} onDismiss={() => setActiveCall(false)} />

      {/* Header */}
      <header className="app-header">
        <div className="app-header__inner">
          <div className="app-logo">
            <div className="app-logo__icon">
              <Shield size={22} />
            </div>
            <div>
              <span className="app-logo__name">OTP Guardian</span>
              <span className="app-logo__tag">Fraud Detection System</span>
            </div>
          </div>
          <div className="header-badges">
            <span className="header-badge">
              <Zap size={11} /> Real-time Engine
            </span>
            <span className="header-badge header-badge--purple">
              v1.0 · Hackathon Demo
            </span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <h1 className="hero-title">
          Smart OTP Warnings,<br/>
          <span className="glow-text">Zero False Alarms</span>
        </h1>
        <p className="hero-sub">
          Dynamic risk scoring detects fraud signals before your OTP screen appears.
          Three response modes — from invisible to full intervention.
        </p>
      </section>

      {/* Mode legend */}
      <div className="mode-legend">
        {[
          { cls: 'mode-dot--low',  label: 'Stealth Mode',       desc: 'Score 0–29 · Zero friction' },
          { cls: 'mode-dot--mid',  label: 'Caution Mode',       desc: 'Score 30–59 · Awareness' },
          { cls: 'mode-dot--high', label: 'Intervention Mode',  desc: 'Score 60+ · Stop & Verify' },
        ].map(m => (
          <div key={m.label} className="mode-pill">
            <span className={`mode-dot ${m.cls}`}/>
            <div>
              <strong>{m.label}</strong>
              <small>{m.desc}</small>
            </div>
          </div>
        ))}
      </div>

      {/* Main layout */}
      <main className="app-main">
        <div className="app-grid">
          <div className="col-form">
            {txnSuccess && (
              <div className="success-banner">
                ✅ Transaction Completed — ₹{parseFloat(amount || '0').toLocaleString('en-IN')} sent to {payee}
              </div>
            )}
            <TransactionForm
              amount={amount} payee={payee} note={note}
              activeCall={activeCall} deviceRooted={deviceRooted}
              riskScore={riskScore}
              onAmountChange={setAmount} onPayeeChange={setPayee} onNoteChange={setNote}
              onActiveCallToggle={setActiveCall} onDeviceRootedToggle={setDeviceRooted}
              onSendOTP={handleSendOTP} onKeyPress={onKeyPress}
            />
          </div>
          <div className="col-risk">
            <RiskPanel riskScore={riskScore} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <span>Built for Anti-Fraud Hackathon · OTP Guardian © 2025</span>
        <a href="https://github.com" className="footer-link">⌥ View Source</a>
      </footer>

      {/* OTP Modals */}
      {showModal && riskScore.level === 'low' && (
        <StealthMode otp={otp} onClose={handleClose} />
      )}
      {showModal && riskScore.level === 'mid' && (
        <CautionMode otp={otp} signals={signals} onClose={handleClose} onProceed={handleProceed} />
      )}
      {showModal && riskScore.level === 'high' && (
        <InterventionMode otp={otp} signals={signals} onClose={handleClose} onProceed={handleProceed} />
      )}
    </div>
  );
}
