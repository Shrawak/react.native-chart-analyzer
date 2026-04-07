import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { formatConfidence } from '@/utils/formatters';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  score: number;
}

export function ConfidenceMeter({ score }: Props) {
  const { colors } = useTheme();

  const barColor = score >= 70 ? colors.bullish : score >= 40 ? '#F59E0B' : colors.bearish;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText variant="caption">Overall Confidence</ThemedText>
        <ThemedText variant="caption" style={{ fontWeight: '700', color: barColor }}>
          {score}% ({formatConfidence(score)})
        </ThemedText>
      </View>
      <View style={[styles.track, { backgroundColor: colors.surface }]}>
        <View
          style={[styles.fill, { width: `${Math.min(score, 100)}%`, backgroundColor: barColor }]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  track: {
    height: 8,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: borderRadius.full,
  },
});
