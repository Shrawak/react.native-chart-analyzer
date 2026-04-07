import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { IndicatorReading } from '@/types/analysis';
import { getSentimentColor, getSentimentBgColor } from '@/utils/formatters';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  indicator: IndicatorReading;
}

export function IndicatorCard({ indicator }: Props) {
  const { colors } = useTheme();
  const signalColor = getSentimentColor(indicator.signal, colors);
  const signalBg = getSentimentBgColor(indicator.signal, colors);
  const signalIcon =
    indicator.signal === 'bullish'
      ? 'arrow-up-circle'
      : indicator.signal === 'bearish'
        ? 'arrow-down-circle'
        : 'remove-circle';

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {/* Row 1: Signal badge on the right, value prominent on the left */}
      <View style={styles.topRow}>
        <View style={styles.valueBlock}>
          <ThemedText variant="caption" style={[styles.label, { color: colors.textSecondary }]}>
            {indicator.name}
          </ThemedText>
          <ThemedText variant="subtitle" style={{ color: signalColor, fontWeight: '700', fontSize: 20 }}>
            {indicator.value}
          </ThemedText>
        </View>
        <View style={[styles.signalBadge, { backgroundColor: signalBg }]}>
          <Ionicons name={signalIcon} size={14} color={signalColor} />
          <ThemedText
            variant="caption"
            style={{ color: signalColor, fontSize: 12, fontWeight: '700', textTransform: 'uppercase' }}
          >
            {indicator.signal}
          </ThemedText>
        </View>
      </View>

      {/* Row 2: Description */}
      <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 20, marginTop: spacing.sm }}>
        {indicator.description}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  valueBlock: {
    flex: 1,
    gap: 2,
  },
  label: {
    fontWeight: '600',
    fontSize: 12,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  signalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
    marginTop: 2,
  },
});
