import type { RiskSignal, RiskLevel } from './riskScoring';

export function generateOTPMessage(level: RiskLevel, activeSignals: RiskSignal[]): {
  headline: string;
  body: string;
  warning?: string;
} {
  const ids = activeSignals.filter(s => s.active).map(s => s.id);

  if (level === 'low') {
    return {
      headline: 'Your OTP has been sent',
      body: 'Do not share your OTP with anyone — not even bank officials.',
    };
  }

  if (level === 'mid') {
    const parts: string[] = [];
    if (ids.includes('high_value')) parts.push('this is a high-value transfer');
    if (ids.includes('new_payee')) parts.push('the recipient is new and unverified');
    if (ids.includes('unusual_time')) parts.push('the transaction is happening at an unusual hour');

    return {
      headline: 'Proceed with caution',
      body: `We noticed ${parts.length > 0 ? parts.join(' and ') : 'some unusual activity'}. Verify that you initiated this transaction.`,
      warning: 'Never share your OTP if someone called you and asked you to transfer money.',
    };
  }

  // high
  const parts: string[] = [];
  if (ids.includes('active_call')) parts.push('You are on an active phone call');
  if (ids.includes('device_rooted')) parts.push('Your device integrity is compromised');
  if (ids.includes('high_value')) parts.push('This is a very high-value transaction');
  if (ids.includes('new_payee')) parts.push('Recipient is unknown to you');

  return {
    headline: '🚨 Fraud Alert — Stop & Verify',
    body: parts.join('. ') + '. Fraudsters often impersonate bank officials and ask you to complete transactions urgently.',
    warning: 'If anyone asked you to do this transfer — STOP NOW. Call your bank directly on their official number.',
  };
}
