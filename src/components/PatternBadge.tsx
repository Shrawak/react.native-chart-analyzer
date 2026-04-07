import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { PatternDetection } from '@/types/analysis';
import { getSentimentColor, getSentimentBgColor } from '@/utils/formatters';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  pattern: PatternDetection;
}

export function PatternBadge({ pattern }: Props) {
  const { colors } = useTheme();
  const textColor = getSentimentColor(pattern.sentiment, colors);
  const bgColor = getSentimentBgColor(pattern.sentiment, colors);

  return (
    <View style={[styles.badge, { backgroundColor: bgColor }]}>
      <ThemedText variant="caption" style={[styles.name, { color: textColor }]}>
        {pattern.name}
      </ThemedText>
      <ThemedText variant="caption" style={[styles.confidence, { color: textColor }]}>
        {pattern.confidence}%
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    gap: spacing.xs,
  },
  name: {
    fontWeight: '600',
    fontSize: 12,
  },
  confidence: {
    fontSize: 11,
    opacity: 0.8,
  },
});
