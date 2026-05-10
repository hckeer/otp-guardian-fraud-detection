// Risk scoring utility
export type RiskLevel = 'low' | 'mid' | 'high';

export interface RiskSignal {
  id: string;
  label: string;
  description: string;
  weight: number;
  active: boolean;
  icon: string;
}

export interface RiskScore {
  score: number;       // 0–100
  level: RiskLevel;
  signals: RiskSignal[];
}

export function calculateRiskScore(signals: RiskSignal[]): RiskScore {
  const activeSignals = signals.filter(s => s.active);
  const totalWeight = activeSignals.reduce((sum, s) => sum + s.weight, 0);
  const score = Math.min(100, totalWeight);

  let level: RiskLevel = 'low';
  if (score >= 60) level = 'high';
  else if (score >= 30) level = 'mid';

  return { score, level, signals };
}

export const DEFAULT_SIGNALS: RiskSignal[] = [
  { id: 'high_value',     label: 'High Value Transaction', description: 'Amount exceeds ₹10,000 threshold',    weight: 30, active: false, icon: '💸' },
  { id: 'new_payee',      label: 'New / Unknown Payee',    description: 'First-time recipient detected',        weight: 25, active: false, icon: '👤' },
  { id: 'unusual_time',   label: 'Unusual Transaction Time', description: 'Outside normal banking hours',      weight: 20, active: false, icon: '🌙' },
  { id: 'active_call',    label: 'Active Phone Call',       description: 'Call in progress during transaction', weight: 35, active: false, icon: '📞' },
  { id: 'device_rooted',  label: 'Device Integrity Low',    description: 'Device may be compromised',          weight: 40, active: false, icon: '⚠️' },
  { id: 'rapid_typing',   label: 'Rushed Input Detected',   description: 'Unusually fast form completion',     weight: 15, active: false, icon: '⚡' },
];
