import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { FibonacciAnalysis } from '@/types/analysis';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  fib: FibonacciAnalysis;
}

const roleColor = {
  support: '#22C55E',
  resistance: '#EF4444',
  target: '#3B82F6',
};

export function FibonacciCard({ fib }: Props) {
  const { colors } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {/* Swing range */}
      <View style={styles.swingRow}>
        <View style={[styles.swingBox, { backgroundColor: colors.bearishLight }]}>
          <ThemedText variant="caption" style={styles.swingLabel}>Swing High</ThemedText>
          <ThemedText variant="body" style={{ fontWeight: '700', color: colors.bearish }}>{fib.swingHigh}</ThemedText>
        </View>
        <View style={[styles.swingBox, { backgroundColor: colors.bullishLight }]}>
          <ThemedText variant="caption" style={styles.swingLabel}>Swing Low</ThemedText>
          <ThemedText variant="body" style={{ fontWeight: '700', color: colors.bullish }}>{fib.swingLow}</ThemedText>
        </View>
      </View>

      {/* Fib levels ladder */}
      <View style={styles.levelsList}>
        {fib.levels.map((level, i) => {
          const isKey = level.level === fib.keyLevel;
          const lColor = roleColor[level.role];
          return (
            <View key={i} style={[styles.levelRow, isKey && { backgroundColor: colors.primaryLight, borderColor: colors.primary, borderWidth: 1 }]}>
              <View style={styles.levelLeft}>
                <ThemedText variant="body" style={{ fontWeight: '800', color: isKey ? colors.primary : colors.text, fontSize: 15 }}>
                  {level.level}
                </ThemedText>
                <View style={[styles.roleBadge, { backgroundColor: lColor + '22' }]}>
                  <ThemedText variant="caption" style={{ color: lColor, fontSize: 10, fontWeight: '700', textTransform: 'uppercase' }}>
                    {level.role}
                  </ThemedText>
                </View>
              </View>
              <ThemedText variant="body" style={{ fontWeight: '700', color: isKey ? colors.primary : colors.text }}>
                {level.price}
              </ThemedText>
            </View>
          );
        })}
      </View>

      {/* Description */}
      <View style={[styles.descSection, { borderTopColor: colors.border }]}>
        <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 20 }}>
          {fib.description}
        </ThemedText>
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
  swingRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.md,
  },
  swingBox: {
    flex: 1,
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    gap: 2,
  },
  swingLabel: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  levelsList: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    gap: spacing.xs,
  },
  levelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  levelLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  roleBadge: {
    paddingHorizontal: spacing.xs + 2,
    paddingVertical: 1,
    borderRadius: borderRadius.sm,
  },
  descSection: {
    borderTopWidth: 1,
    padding: spacing.md,
  },
});
