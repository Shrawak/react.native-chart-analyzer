import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { PriceActionAnalysis } from '@/types/analysis';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  priceAction: PriceActionAnalysis;
}

const trendConfig = {
  uptrend: { icon: 'trending-up' as const, label: 'Uptrend' },
  downtrend: { icon: 'trending-down' as const, label: 'Downtrend' },
  sideways: { icon: 'remove' as const, label: 'Sideways' },
  reversal: { icon: 'swap-vertical' as const, label: 'Reversal' },
};

const strengthColor = {
  strong: '#22C55E',
  moderate: '#F59E0B',
  weak: '#EF4444',
};

export function PriceActionCard({ priceAction }: Props) {
  const { colors } = useTheme();
  const trend = trendConfig[priceAction.trend];
  const stColor = strengthColor[priceAction.trendStrength];

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {/* Trend Header */}
      <View style={styles.trendRow}>
        <View style={styles.trendLeft}>
          <Ionicons name={trend.icon} size={22} color={colors.primary} />
          <View>
            <ThemedText variant="subtitle">{trend.label}</ThemedText>
            <View style={styles.strengthRow}>
              <View style={[styles.strengthDot, { backgroundColor: stColor }]} />
              <ThemedText variant="caption" style={{ color: stColor, fontWeight: '600', textTransform: 'capitalize' }}>
                {priceAction.trendStrength} strength
              </ThemedText>
            </View>
          </View>
        </View>
      </View>

      {/* Key Observations */}
      {priceAction.keyObservations.length > 0 && (
        <View style={[styles.section, { borderTopColor: colors.border }]}>
          <ThemedText variant="caption" style={styles.sectionLabel}>Key Observations</ThemedText>
          {priceAction.keyObservations.map((obs, i) => (
            <View key={i} style={styles.bulletRow}>
              <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
              <ThemedText variant="caption" style={{ flex: 1, lineHeight: 20, color: colors.textSecondary }}>
                {obs}
              </ThemedText>
            </View>
          ))}
        </View>
      )}

      {/* Volume & Momentum */}
      <View style={styles.metricsRow}>
        <View style={[styles.metricBox, { backgroundColor: colors.background }]}>
          <Ionicons name="bar-chart" size={14} color={colors.textSecondary} />
          <ThemedText variant="caption" style={styles.sectionLabel}>Volume</ThemedText>
          <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 18 }}>
            {priceAction.volumeAnalysis}
          </ThemedText>
        </View>
        <View style={[styles.metricBox, { backgroundColor: colors.background }]}>
          <Ionicons name="speedometer" size={14} color={colors.textSecondary} />
          <ThemedText variant="caption" style={styles.sectionLabel}>Momentum</ThemedText>
          <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 18 }}>
            {priceAction.momentum}
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  trendRow: {
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  trendLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  strengthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  strengthDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  section: {
    padding: spacing.md,
    borderTopWidth: 1,
  },
  sectionLabel: {
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontSize: 10,
    marginBottom: spacing.xs,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  bullet: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginTop: 7,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.md,
    paddingTop: 0,
  },
  metricBox: {
    flex: 1,
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    gap: 4,
  },
});
