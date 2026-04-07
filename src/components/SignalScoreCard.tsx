import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { SignalScoreDashboard } from '@/types/analysis';
import { formatScore, getScoreColor } from '@/utils/formatters';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  score: SignalScoreDashboard;
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  const { colors } = useTheme();
  const barColor = getScoreColor(value);

  return (
    <View style={styles.barRow}>
      <ThemedText variant="caption" style={styles.barLabel}>{label}</ThemedText>
      <View style={styles.barTrackContainer}>
        <View style={[styles.barTrack, { backgroundColor: colors.border }]}>
          <View style={[styles.barFill, { width: `${Math.min(value, 100)}%`, backgroundColor: barColor }]} />
        </View>
        <ThemedText variant="caption" style={[styles.barValue, { color: barColor }]}>
          {value}
        </ThemedText>
      </View>
    </View>
  );
}

export function SignalScoreCard({ score }: Props) {
  const { colors } = useTheme();
  const overallColor = getScoreColor(score.overallScore);

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {/* Big score */}
      <View style={styles.topSection}>
        <View style={styles.scoreCircle}>
          <View style={[styles.scoreRing, { borderColor: overallColor }]}>
            <ThemedText variant="title" style={{ color: overallColor, fontSize: 32, fontWeight: '800' }}>
              {score.overallScore}
            </ThemedText>
          </View>
          <ThemedText variant="caption" style={{ color: overallColor, fontWeight: '700', marginTop: spacing.xs }}>
            {formatScore(score.overallScore)}
          </ThemedText>
        </View>
        <View style={styles.summaryBlock}>
          <View style={styles.signalLabelRow}>
            <Ionicons name="radio" size={14} color={colors.primary} />
            <ThemedText variant="caption" style={[styles.sectionLabel, { color: colors.primary }]}>
              Signal Strength
            </ThemedText>
          </View>
          <ThemedText variant="body" style={{ color: colors.text, lineHeight: 22 }}>
            {score.signalSummary}
          </ThemedText>
        </View>
      </View>

      {/* Sub-scores */}
      <View style={[styles.barsSection, { borderTopColor: colors.border }]}>
        <ScoreBar label="Pattern Confluence" value={score.patternConfluence} />
        <ScoreBar label="Indicator Alignment" value={score.indicatorAlignment} />
        <ScoreBar label="Volume Confirmation" value={score.volumeConfirmation} />
        <ScoreBar label="Trend Alignment" value={score.trendAlignment} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  topSection: {
    flexDirection: 'row',
    padding: spacing.md,
    gap: spacing.md,
    alignItems: 'center',
  },
  scoreCircle: {
    alignItems: 'center',
  },
  scoreRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryBlock: {
    flex: 1,
    gap: spacing.xs,
  },
  signalLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sectionLabel: {
    fontWeight: '700',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  barsSection: {
    borderTopWidth: 1,
    padding: spacing.md,
    gap: spacing.sm,
  },
  barRow: {
    gap: 4,
  },
  barLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  barTrackContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  barTrack: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
  barValue: {
    fontWeight: '700',
    fontSize: 12,
    width: 28,
    textAlign: 'right',
  },
});
