import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { GapDetection } from '@/types/analysis';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  gaps: GapDetection[];
}

const sigColor = { high: '#EF4444', medium: '#F59E0B', low: '#6B7280' };

const typeLabels: Record<string, string> = {
  common: 'Common Gap',
  breakaway: 'Breakaway Gap',
  runaway: 'Runaway Gap',
  exhaustion: 'Exhaustion Gap',
};

export function GapCard({ gaps }: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.list}>
      {gaps.map((gap, i) => {
        const isUp = gap.direction === 'up';
        const dirColor = isUp ? colors.bullish : colors.bearish;

        return (
          <View key={i} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.header}>
              <Ionicons name={isUp ? 'caret-up' : 'caret-down'} size={18} color={dirColor} />
              <ThemedText variant="body" style={{ fontWeight: '700', flex: 1 }}>
                {typeLabels[gap.type] ?? gap.type}
              </ThemedText>
              <View style={[styles.sigBadge, { backgroundColor: sigColor[gap.significance] + '22' }]}>
                <ThemedText variant="caption" style={{ color: sigColor[gap.significance], fontSize: 10, fontWeight: '700', textTransform: 'uppercase' }}>
                  {gap.significance}
                </ThemedText>
              </View>
            </View>
            <View style={styles.details}>
              <ThemedText variant="caption" style={{ color: colors.textSecondary }}>
                Range: <ThemedText variant="caption" style={{ fontWeight: '600', color: colors.text }}>{gap.priceRange}</ThemedText>
              </ThemedText>
              <View style={[styles.filledBadge, { backgroundColor: gap.filled ? colors.bullishLight : colors.bearishLight }]}>
                <ThemedText variant="caption" style={{ fontSize: 10, fontWeight: '700', color: gap.filled ? colors.bullish : colors.bearish }}>
                  {gap.filled ? 'FILLED' : 'UNFILLED'}
                </ThemedText>
              </View>
            </View>
            <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 18, marginTop: spacing.xs }}>
              {gap.description}
            </ThemedText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.sm,
  },
  card: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  sigBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
  details: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  filledBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
});
