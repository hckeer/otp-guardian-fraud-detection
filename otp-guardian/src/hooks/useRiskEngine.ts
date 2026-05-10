import { useState, useEffect, useCallback } from 'react';
import { DEFAULT_SIGNALS, calculateRiskScore } from '../utils/riskScoring';
import type { RiskSignal, RiskScore } from '../utils/riskScoring';

export function useRiskEngine(amount: string, payee: string) {
  const [signals, setSignals] = useState<RiskSignal[]>(DEFAULT_SIGNALS);
  const [riskScore, setRiskScore] = useState<RiskScore>({ score: 0, level: 'low', signals });
  const [activeCall, setActiveCall] = useState(false);
  const [deviceRooted, setDeviceRooted] = useState(false);
  const [rapidTyping, setRapidTyping] = useState(false);
  const [typingTimer, setTypingTimer] = useState<ReturnType<typeof setTimeout> | null>(null);

  const isUnusualTime = useCallback((): boolean => {
    const h = new Date().getHours();
    return h < 6 || h >= 22;
  }, []);

  const isHighValue = useCallback((): boolean => {
    const n = parseFloat(amount.replace(/,/g, ''));
    return !isNaN(n) && n >= 10000;
  }, [amount]);

  const isNewPayee = useCallback((): boolean => {
    const knownPayees = ['priya', 'rahul', 'ankita', 'mom', 'dad', 'salary'];
    return payee.length > 2 && !knownPayees.some(p => payee.toLowerCase().includes(p));
  }, [payee]);

  // Rapid typing detection
  const onKeyPress = useCallback(() => {
    if (typingTimer) clearTimeout(typingTimer);
    setRapidTyping(true);
    const t = setTimeout(() => setRapidTyping(false), 2000);
    setTypingTimer(t);
  }, [typingTimer]);

  useEffect(() => {
    const updated = signals.map(s => {
      switch (s.id) {
        case 'high_value':    return { ...s, active: isHighValue() };
        case 'new_payee':     return { ...s, active: isNewPayee() };
        case 'unusual_time':  return { ...s, active: isUnusualTime() };
        case 'active_call':   return { ...s, active: activeCall };
        case 'device_rooted': return { ...s, active: deviceRooted };
        case 'rapid_typing':  return { ...s, active: rapidTyping };
        default: return s;
      }
    });
    setSignals(updated);
    setRiskScore(calculateRiskScore(updated));
  }, [amount, payee, activeCall, deviceRooted, rapidTyping, isHighValue, isNewPayee, isUnusualTime]);

  return { signals, riskScore, activeCall, setActiveCall, deviceRooted, setDeviceRooted, onKeyPress };
}
