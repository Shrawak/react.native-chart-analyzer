import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { Divergence } from '@/types/analysis';
import { getDivergenceLabel } from '@/utils/formatters';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  divergences: Divergence[];
}

export function DivergenceCard({ divergences }: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.list}>
      {divergences.map((div, i) => {
        const isBullish = div.type.startsWith('bullish');
        const isHidden = div.type.includes('hidden');
        const color = isBullish ? colors.bullish : colors.bearish;
        const bgColor = isBullish ? colors.bullishLight : colors.bearishLight;
        const icon = isBullish ? 'trending-up' : 'trending-down';

        return (
          <View key={i} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.header}>
              <View style={[styles.iconBox, { backgroundColor: bgColor }]}>
                <Ionicons name={icon} size={16} color={color} />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText variant="body" style={{ fontWeight: '700', color }}>
                  {getDivergenceLabel(div.type)}
                </ThemedText>
                <ThemedText variant="caption" style={{ color: colors.textSecondary }}>
                  {div.indicator} {isHidden ? '(Hidden)' : '(Regular)'} &bull; {div.confidence}% confidence
                </ThemedText>
              </View>
            </View>
            <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 20, marginTop: spacing.sm }}>
              {div.description}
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
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
