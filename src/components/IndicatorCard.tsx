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
  large?: boolean;
}

export function IndicatorCard({ indicator, large }: Props) {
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
    <View style={[styles.card, large && styles.cardLarge, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.header}>
        <ThemedText variant="caption" style={styles.label}>
          {indicator.name}
        </ThemedText>
        <View style={[styles.signalBadge, { backgroundColor: signalBg }]}>
          <Ionicons name={signalIcon} size={12} color={signalColor} />
          <ThemedText
            variant="caption"
            style={{ color: signalColor, fontSize: 11, fontWeight: '600', textTransform: 'uppercase' }}
          >
            {indicator.signal}
          </ThemedText>
        </View>
      </View>
      <ThemedText variant={large ? 'title' : 'subtitle'} style={{ color: signalColor, marginVertical: 2 }}>
        {indicator.value}
      </ThemedText>
      <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 18 }}>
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
  cardLarge: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  label: {
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontSize: 11,
  },
  signalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
});
