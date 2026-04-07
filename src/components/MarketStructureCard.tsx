import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { MarketStructureAnalysis } from '@/types/analysis';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  structure: MarketStructureAnalysis;
}

const structureLabels: Record<string, string> = {
  trending_bullish: 'Trending Bullish',
  trending_bearish: 'Trending Bearish',
  ranging: 'Ranging',
  transitioning: 'Transitioning',
};

const structureIcons: Record<string, string> = {
  trending_bullish: 'trending-up',
  trending_bearish: 'trending-down',
  ranging: 'swap-horizontal',
  transitioning: 'sync',
};

export function MarketStructureCard({ structure }: Props) {
  const { colors } = useTheme();
  const stColor =
    structure.structureType === 'trending_bullish' ? colors.bullish
    : structure.structureType === 'trending_bearish' ? colors.bearish
    : colors.neutral;

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {/* Structure Type Header */}
      <View style={[styles.header, { backgroundColor: stColor + '15' }]}>
        <Ionicons name={(structureIcons[structure.structureType] ?? 'help') as any} size={22} color={stColor} />
        <ThemedText variant="subtitle" style={{ color: stColor, fontWeight: '800' }}>
          {structureLabels[structure.structureType] ?? structure.structureType}
        </ThemedText>
      </View>

      {/* BOS */}
      {structure.breakOfStructure?.detected && (
        <View style={[styles.alertRow, { borderLeftColor: structure.breakOfStructure.type === 'bullish' ? colors.bullish : colors.bearish }]}>
          <View style={styles.alertHeader}>
            <Ionicons name="flash" size={14} color={structure.breakOfStructure.type === 'bullish' ? colors.bullish : colors.bearish} />
            <ThemedText variant="caption" style={styles.alertTitle}>Break of Structure (BOS)</ThemedText>
            <View style={[styles.typeBadge, { backgroundColor: structure.breakOfStructure.type === 'bullish' ? colors.bullishLight : colors.bearishLight }]}>
              <ThemedText variant="caption" style={{ fontSize: 10, fontWeight: '700', color: structure.breakOfStructure.type === 'bullish' ? colors.bullish : colors.bearish, textTransform: 'uppercase' }}>
                {structure.breakOfStructure.type}
              </ThemedText>
            </View>
          </View>
          <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 18 }}>
            {structure.breakOfStructure.description}
          </ThemedText>
        </View>
      )}

      {/* CHoCH */}
      {structure.changeOfCharacter?.detected && (
        <View style={[styles.alertRow, { borderLeftColor: colors.primary }]}>
          <View style={styles.alertHeader}>
            <Ionicons name="swap-vertical" size={14} color={colors.primary} />
            <ThemedText variant="caption" style={styles.alertTitle}>Change of Character (CHoCH)</ThemedText>
          </View>
          <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 18 }}>
            {structure.changeOfCharacter.description}
          </ThemedText>
        </View>
      )}

      {/* Order Blocks */}
      {structure.orderBlocks.length > 0 && (
        <View style={styles.zoneSection}>
          <ThemedText variant="caption" style={styles.zoneLabel}>Order Blocks</ThemedText>
          {structure.orderBlocks.map((ob, i) => {
            const obColor = ob.type === 'bullish' ? colors.bullish : colors.bearish;
            return (
              <View key={i} style={[styles.zoneRow, { backgroundColor: colors.background }]}>
                <View style={styles.zoneTop}>
                  <View style={[styles.typeBadge, { backgroundColor: obColor + '22' }]}>
                    <ThemedText variant="caption" style={{ fontSize: 10, fontWeight: '700', color: obColor, textTransform: 'uppercase' }}>
                      {ob.type}
                    </ThemedText>
                  </View>
                  <ThemedText variant="caption" style={{ fontWeight: '700', color: obColor }}>{ob.priceZone}</ThemedText>
                </View>
                <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 18 }}>
                  {ob.description}
                </ThemedText>
              </View>
            );
          })}
        </View>
      )}

      {/* Supply/Demand Zones */}
      {structure.supplyDemandZones.length > 0 && (
        <View style={styles.zoneSection}>
          <ThemedText variant="caption" style={styles.zoneLabel}>Supply & Demand Zones</ThemedText>
          {structure.supplyDemandZones.map((zone, i) => {
            const zColor = zone.type === 'demand' ? colors.bullish : colors.bearish;
            return (
              <View key={i} style={[styles.zoneRow, { backgroundColor: colors.background }]}>
                <View style={styles.zoneTop}>
                  <View style={[styles.typeBadge, { backgroundColor: zColor + '22' }]}>
                    <ThemedText variant="caption" style={{ fontSize: 10, fontWeight: '700', color: zColor, textTransform: 'uppercase' }}>
                      {zone.type}
                    </ThemedText>
                  </View>
                  <ThemedText variant="caption" style={{ fontWeight: '700', color: zColor }}>{zone.priceZone}</ThemedText>
                </View>
                <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 18 }}>
                  {zone.description}
                </ThemedText>
              </View>
            );
          })}
        </View>
      )}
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
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
  },
  alertRow: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    paddingLeft: spacing.sm,
    borderLeftWidth: 3,
    gap: spacing.xs,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  alertTitle: {
    fontWeight: '700',
    fontSize: 12,
  },
  typeBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 1,
    borderRadius: borderRadius.sm,
  },
  zoneSection: {
    padding: spacing.md,
    gap: spacing.xs,
  },
  zoneLabel: {
    fontWeight: '700',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  zoneRow: {
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    gap: spacing.xs,
  },
  zoneTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
