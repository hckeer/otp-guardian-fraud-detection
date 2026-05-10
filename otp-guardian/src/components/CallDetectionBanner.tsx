import React from 'react';
import { Phone, X } from 'lucide-react';
import './CallDetectionBanner.css';

interface Props {
  active: boolean;
  onDismiss?: () => void;
}

export const CallDetectionBanner: React.FC<Props> = ({ active, onDismiss }) => {
  if (!active) return null;

  return (
    <div className="call-banner" role="alert">
      <div className="call-banner__inner">
        <div className="call-banner__icon">
          <Phone size={16} fill="currentColor" />
        </div>
        <div className="call-banner__text">
          <strong>Active Call Detected</strong>
          <span>Fraudsters often call while you transact. Never share OTP with callers.</span>
        </div>
        {onDismiss && (
          <button className="call-banner__close" onClick={onDismiss} aria-label="Dismiss">
            <X size={14} />
          </button>
        )}
      </div>
    </div>
  );
};
