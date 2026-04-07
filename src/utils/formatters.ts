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
