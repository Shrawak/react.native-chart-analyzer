import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { TradeSetup } from '@/types/analysis';
import { getDirectionColor } from '@/utils/formatters';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  setup: TradeSetup;
}

function PriceRow({ label, value, color, icon }: { label: string; value: string; color: string; icon: string }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.priceRow, { backgroundColor: colors.background }]}>
      <View style={styles.priceLeft}>
        <Ionicons name={icon as any} size={16} color={color} />
        <ThemedText variant="caption" style={{ fontWeight: '600', color: colors.textSecondary }}>{label}</ThemedText>
      </View>
      <ThemedText variant="body" style={{ fontWeight: '700', color }}>{value}</ThemedText>
    </View>
  );
}

export function TradeSetupCard({ setup }: Props) {
  const { colors } = useTheme();
  const dirColor = getDirectionColor(setup.direction, colors);
  const dirIcon = setup.direction === 'long' ? 'arrow-up' : setup.direction === 'short' ? 'arrow-down' : 'remove';

  return (
    <View style={[styles.card, { borderColor: dirColor + '66' }]}>
      {/* Direction Header */}
      <View style={[styles.header, { backgroundColor: dirColor + '18' }]}>
        <View style={styles.dirRow}>
          <View style={[styles.dirBadge, { backgroundColor: dirColor }]}>
            <Ionicons name={dirIcon} size={18} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText variant="caption" style={[styles.labelSmall, { color: colors.textSecondary }]}>
              Suggested Position
            </ThemedText>
            <ThemedText variant="subtitle" style={{ color: dirColor, textTransform: 'uppercase', fontWeight: '800' }}>
              {setup.direction}
            </ThemedText>
          </View>
          <View style={styles.rrBox}>
            <ThemedText variant="caption" style={[styles.labelSmall, { color: colors.textSecondary }]}>R:R</ThemedText>
            <ThemedText variant="subtitle" style={{ color: dirColor, fontWeight: '800' }}>
              {setup.riskRewardRatio}
            </ThemedText>
          </View>
        </View>
      </View>

      {/* Price Ladder */}
      <View style={styles.priceSection}>
        <PriceRow label="Take Profit 2" value={setup.takeProfit2 || '-'} color={colors.bullish} icon="flag" />
        <PriceRow label="Take Profit 1" value={setup.takeProfit1} color={colors.bullish} icon="flag-outline" />
        <PriceRow label="Entry Zone" value={setup.entryZone} color={colors.primary} icon="enter" />
        <PriceRow label="Stop Loss" value={setup.stopLoss} color={colors.bearish} icon="shield" />
      </View>

      {/* Rationale */}
      <View style={[styles.textSection, { borderTopColor: colors.border }]}>
        <ThemedText variant="caption" style={[styles.labelSmall, { color: colors.textSecondary }]}>Rationale</ThemedText>
        <ThemedText variant="body" style={{ color: colors.text, lineHeight: 22 }}>
          {setup.rationale}
        </ThemedText>
      </View>

      {/* Invalidation Warning */}
      <View style={[styles.invalidation, { backgroundColor: colors.bearishLight }]}>
        <Ionicons name="warning" size={14} color={colors.bearish} />
        <View style={{ flex: 1 }}>
          <ThemedText variant="caption" style={{ fontWeight: '700', color: colors.bearish, fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Invalidation
          </ThemedText>
          <ThemedText variant="caption" style={{ color: colors.bearish, lineHeight: 18 }}>
            {setup.invalidation}
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  header: {
    padding: spacing.md,
  },
  dirRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dirBadge: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rrBox: {
    alignItems: 'center',
  },
  labelSmall: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  priceSection: {
    padding: spacing.md,
    gap: spacing.xs,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
  },
  priceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  textSection: {
    padding: spacing.md,
    borderTopWidth: 1,
    gap: spacing.xs,
  },
  invalidation: {
    flexDirection: 'row',
    padding: spacing.md,
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
});
