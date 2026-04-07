import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { HistoryEntry } from '@/types/analysis';
import { formatDate, getSentimentColor } from '@/utils/formatters';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  item: HistoryEntry;
  onPress: () => void;
}

export function HistoryListItem({ item, onPress }: Props) {
  const { colors } = useTheme();
  const sentimentColor = getSentimentColor(item.result.overallSentiment, colors);
  const sentimentIcon =
    item.result.overallSentiment === 'bullish'
      ? 'trending-up'
      : item.result.overallSentiment === 'bearish'
        ? 'trending-down'
        : 'remove';

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image source={{ uri: item.imageUri }} style={styles.thumbnail} />
      <View style={styles.info}>
        <View style={styles.topRow}>
          <Ionicons name={sentimentIcon as any} size={16} color={sentimentColor} />
          <ThemedText variant="body" style={{ fontWeight: '600', textTransform: 'capitalize', color: sentimentColor }}>
            {item.result.overallSentiment}
          </ThemedText>
        </View>
        <ThemedText variant="caption">
          {item.patternCount} pattern{item.patternCount !== 1 ? 's' : ''} detected
        </ThemedText>
        <ThemedText variant="caption" style={{ color: colors.textSecondary }}>
          {formatDate(item.timestamp)}
        </ThemedText>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    gap: spacing.sm,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.sm,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
});
