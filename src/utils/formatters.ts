export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatConfidence(score: number): string {
  if (score >= 80) return 'High';
  if (score >= 50) return 'Medium';
  return 'Low';
}

export function getSentimentColor(
  sentiment: 'bullish' | 'bearish' | 'neutral',
  colors: { bullish: string; bearish: string; neutral: string }
): string {
  return colors[sentiment];
}

export function getSentimentBgColor(
  sentiment: 'bullish' | 'bearish' | 'neutral',
  colors: { bullishLight: string; bearishLight: string; neutralLight: string }
): string {
  const map = {
    bullish: colors.bullishLight,
    bearish: colors.bearishLight,
    neutral: colors.neutralLight,
  };
  return map[sentiment];
}

export function formatScore(score: number): string {
  if (score >= 80) return 'Very Strong';
  if (score >= 60) return 'Strong';
  if (score >= 40) return 'Moderate';
  if (score >= 20) return 'Weak';
  return 'Very Weak';
}

export function getScoreColor(score: number): string {
  if (score >= 70) return '#22C55E';
  if (score >= 40) return '#F59E0B';
  return '#EF4444';
}

export function getDivergenceLabel(type: string): string {
  const labels: Record<string, string> = {
    bullish_regular: 'Bullish Regular',
    bearish_regular: 'Bearish Regular',
    bullish_hidden: 'Bullish Hidden',
    bearish_hidden: 'Bearish Hidden',
  };
  return labels[type] ?? type;
}

export function getDirectionColor(
  direction: 'long' | 'short' | 'neutral',
  colors: { bullish: string; bearish: string; neutral: string }
): string {
  const map = { long: colors.bullish, short: colors.bearish, neutral: colors.neutral };
  return map[direction];
}
