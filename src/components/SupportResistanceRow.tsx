import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { PriceLevel } from '@/types/analysis';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  level: PriceLevel;
}

const strengthWidth = { strong: '100%', moderate: '66%', weak: '33%' } as const;

export function SupportResistanceRow({ level }: Props) {
  const { colors } = useTheme();
  const isSupport = level.type === 'support';
  const color = isSupport ? colors.bullish : colors.bearish;
  const bgColor = isSupport ? colors.bullishLight : colors.bearishLight;

  return (
    <View style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.top}>
        <View style={[styles.typeBadge, { backgroundColor: bgColor }]}>
          <ThemedText variant="caption" style={{ color, fontWeight: '700', fontSize: 10, textTransform: 'uppercase' }}>
            {level.type}
          </ThemedText>
        </View>
        {level.price && (
          <ThemedText variant="body" style={{ fontWeight: '700', color }}>
            {level.price}
          </ThemedText>
        )}
      </View>
      <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 18 }}>
        {level.description}
      </ThemedText>
      <View style={styles.strengthContainer}>
        <ThemedText variant="caption" style={{ fontSize: 10, color: colors.textSecondary, textTransform: 'capitalize' }}>
          {level.strength}
        </ThemedText>
        <View style={[styles.strengthTrack, { backgroundColor: colors.border }]}>
          <View style={[styles.strengthFill, { width: strengthWidth[level.strength], backgroundColor: color }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    gap: spacing.xs,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  strengthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 2,
  },
  strengthTrack: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    overflow: 'hidden',
  },
  strengthFill: {
    height: '100%',
    borderRadius: 2,
  },
});
