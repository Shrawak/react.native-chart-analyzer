import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { MovingAverageReading } from '@/types/analysis';
import { getSentimentColor } from '@/utils/formatters';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  ma: MovingAverageReading;
}

export function MovingAverageRow({ ma }: Props) {
  const { colors } = useTheme();
  const signalColor = getSentimentColor(ma.signal, colors);
  const positionIcon =
    ma.position === 'above_price'
      ? 'caret-up'
      : ma.position === 'below_price'
        ? 'caret-down'
        : 'swap-horizontal';

  return (
    <View style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.left}>
        <View style={[styles.periodBadge, { backgroundColor: colors.primaryLight }]}>
          <ThemedText variant="caption" style={{ fontWeight: '700', color: colors.primary, fontSize: 11 }}>
            {ma.type} {ma.period}
          </ThemedText>
        </View>
        <ThemedText variant="caption" style={{ color: colors.textSecondary, flex: 1 }} numberOfLines={2}>
          {ma.description}
        </ThemedText>
      </View>
      <View style={styles.right}>
        <Ionicons name={positionIcon} size={14} color={signalColor} />
        <ThemedText variant="caption" style={{ color: signalColor, fontWeight: '600', fontSize: 11 }}>
          {ma.position.replace('_', ' ')}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    gap: spacing.sm,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  periodBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
});
