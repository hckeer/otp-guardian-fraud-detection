import React from 'react';
import { ShieldCheck, X } from 'lucide-react';
import './OTPModal.css';

interface Props {
  otp: string;
  onClose: () => void;
}

export const StealthMode: React.FC<Props> = ({ otp, onClose }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal-card modal-card--stealth glass" onClick={e => e.stopPropagation()}>
      <button className="modal-close" onClick={onClose}><X size={16}/></button>
      <div className="stealth-header">
        <ShieldCheck size={20} className="stealth-icon" />
        <span>Secure OTP</span>
      </div>
      <div className="otp-display otp-display--stealth">{otp}</div>
      <p className="stealth-msg">Do not share your OTP with anyone — not even bank officials.</p>
      <div className="stealth-validity">Valid for <strong>5:00</strong> minutes</div>
    </div>
  </div>
);
