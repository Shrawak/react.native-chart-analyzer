import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { IchimokuReading } from '@/types/analysis';
import { getSentimentColor, getSentimentBgColor } from '@/utils/formatters';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  ichimoku: IchimokuReading;
}

function InfoRow({ label, value, color }: { label: string; value: string; color: string }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.infoRow, { backgroundColor: colors.background }]}>
      <ThemedText variant="caption" style={{ color: colors.textSecondary, fontWeight: '600' }}>{label}</ThemedText>
      <ThemedText variant="caption" style={{ fontWeight: '700', color, textTransform: 'capitalize' }}>{value}</ThemedText>
    </View>
  );
}

export function IchimokuCard({ ichimoku }: Props) {
  const { colors } = useTheme();
  const signalColor = getSentimentColor(ichimoku.signal, colors);
  const signalBg = getSentimentBgColor(ichimoku.signal, colors);
  const cloudVisualColor = ichimoku.cloudColor === 'green' ? colors.bullish : ichimoku.cloudColor === 'red' ? colors.bearish : '#F59E0B';

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {/* Header with signal */}
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <ThemedText variant="caption" style={[styles.label, { color: colors.textSecondary }]}>Ichimoku Cloud</ThemedText>
          <ThemedText variant="subtitle" style={{ color: signalColor, fontWeight: '700', fontSize: 18 }}>
            {ichimoku.signal.charAt(0).toUpperCase() + ichimoku.signal.slice(1)} Signal
          </ThemedText>
        </View>
        <View style={[styles.signalBadge, { backgroundColor: signalBg }]}>
          <Ionicons name="cloud" size={14} color={signalColor} />
          <ThemedText variant="caption" style={{ color: signalColor, fontWeight: '700', textTransform: 'uppercase', fontSize: 11 }}>
            {ichimoku.signal}
          </ThemedText>
        </View>
      </View>

      {/* Readings */}
      <View style={styles.readings}>
        <InfoRow label="Cloud Color" value={ichimoku.cloudColor} color={cloudVisualColor} />
        <InfoRow label="Price vs Cloud" value={ichimoku.priceVsCloud.replace('_', ' ')} color={ichimoku.priceVsCloud === 'above' ? colors.bullish : ichimoku.priceVsCloud === 'below' ? colors.bearish : '#F59E0B'} />
        <InfoRow label="TK Cross" value={ichimoku.tenkanKijunCross === 'none' ? 'No cross' : ichimoku.tenkanKijunCross} color={ichimoku.tenkanKijunCross === 'bullish' ? colors.bullish : ichimoku.tenkanKijunCross === 'bearish' ? colors.bearish : colors.neutral} />
      </View>

      {/* Description */}
      <View style={[styles.descSection, { borderTopColor: colors.border }]}>
        <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 20 }}>
          {ichimoku.description}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: spacing.md,
    gap: spacing.md,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  signalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  readings: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    gap: spacing.xs,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  descSection: {
    borderTopWidth: 1,
    padding: spacing.md,
  },
});
